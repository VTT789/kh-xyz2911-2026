import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const VOXPOCKET_BASE = (
  process.env.VOXPOCKET_SPACE || 'https://muyleanging-voxpocket-tts-demo.hf.space'
).replace(/\/+$/, '');

const FAST_CPU_BASE = (
  process.env.KHMER_FAST_CPU_SPACE || 'https://openbmb-voxcpm-demo.hf.space'
).replace(/\/+$/, '');

const UA = 'KhmerVoiceStudio/1.5 (+VocabMaster)';
const GPU_TIMEOUT_MS = 12_000;
const CPU_TIMEOUT_MS = 15_000;
const UPLOAD_CACHE_TTL_MS = 20 * 60 * 1000;
const GPU_COOLDOWN_MS = 10 * 60 * 1000;

export const KHMER_STUDIO_CLONE_VOICES: Record<
  string,
  { file: string; gender: 'female' | 'male'; label: string }
> = {
  'km-KH-Sokha-Studio': {
    file: 'woman-1',
    gender: 'female',
    label: 'Sokha · សុខា',
  },
  'km-KH-Dara-Studio': {
    file: 'woman-2',
    gender: 'female',
    label: 'Dara · តារា',
  },
  'km-KH-Vireak-Studio': {
    file: 'man-1',
    gender: 'male',
    label: 'Vireak · វីរៈ',
  },
};

export const KHMER_STUDIO_VOICES = Object.keys(KHMER_STUDIO_CLONE_VOICES);

export function isKhmerStudioVoice(voice: string): boolean {
  return voice in KHMER_STUDIO_CLONE_VOICES;
}

export function getStudioVoiceGender(voice: string): 'female' | 'male' {
  return KHMER_STUDIO_CLONE_VOICES[voice]?.gender || 'female';
}

let gpuBlockedUntil = 0;

function isQuotaError(err: unknown): boolean {
  const msg = String(err instanceof Error ? err.message : err).toLowerCase();
  return ['quota', 'runs limit', 'zero gpu', 'zerogpu', 'gpu limit', 'exceed'].some(
    (token) => msg.includes(token)
  );
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const headers = new Headers(init.headers);
    if (!headers.has('User-Agent')) {
      headers.set('User-Agent', UA);
    }
    return await fetch(url, { ...init, headers, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

const uploadCache = new Map<string, { remote: string; expiresAt: number }>();

async function uploadReferenceWav(
  base: string,
  filePath: string,
  forceRefresh = false,
  timeoutMs = GPU_TIMEOUT_MS
): Promise<{ remote: string; cached: boolean }> {
  const stat = fs.statSync(filePath);
  const cacheKey = `${base}|${filePath}|${Math.trunc(stat.mtimeMs)}:${stat.size}`;
  if (!forceRefresh) {
    const hit = uploadCache.get(cacheKey);
    if (hit && hit.expiresAt > Date.now()) {
      return { remote: hit.remote, cached: true };
    }
  }

  const fileBytes = fs.readFileSync(filePath);
  const filename = path.basename(filePath);
  const boundary = '----KhmerVoiceStudio' + crypto.randomBytes(12).toString('hex');
  const head = Buffer.from(
    `--${boundary}\r\nContent-Disposition: form-data; name="files"; filename="${filename}"\r\nContent-Type: audio/wav\r\n\r\n`,
    'utf-8'
  );
  const tail = Buffer.from(`\r\n--${boundary}--\r\n`, 'utf-8');
  const body = Buffer.concat([head, fileBytes, tail]);

  const res = await fetchWithTimeout(
    `${base}/gradio_api/upload`,
    {
      method: 'POST',
      headers: { 'Content-Type': `multipart/form-data; boundary=${boundary}` },
      body,
    },
    timeoutMs
  );

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Upload HTTP ${res.status}: ${detail.slice(0, 200)}`);
  }

  const data = (await res.json()) as unknown;
  if (!Array.isArray(data) || typeof data[0] !== 'string' || !data[0]) {
    throw new Error('Unexpected Gradio upload response');
  }

  uploadCache.set(cacheKey, {
    remote: data[0],
    expiresAt: Date.now() + UPLOAD_CACHE_TTL_MS,
  });
  return { remote: data[0], cached: false };
}

async function streamGradioCall(
  base: string,
  endpoint: string,
  dataPayload: unknown[],
  timeoutMs: number
): Promise<unknown[]> {
  const submitRes = await fetchWithTimeout(
    `${base}/gradio_api/call/${endpoint}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: dataPayload }),
    },
    timeoutMs
  );

  if (!submitRes.ok) {
    const detail = await submitRes.text().catch(() => '');
    throw new Error(`Gradio ${endpoint} HTTP ${submitRes.status}: ${detail.slice(0, 200)}`);
  }

  const submitJson = (await submitRes.json()) as { event_id?: string };
  const eventId = submitJson.event_id;
  if (!eventId) {
    throw new Error(`Gradio ${endpoint} returned no event_id`);
  }

  const sseRes = await fetchWithTimeout(
    `${base}/gradio_api/call/${endpoint}/${eventId}`,
    { method: 'GET' },
    timeoutMs
  );

  if (!sseRes.ok || !sseRes.body) {
    throw new Error(`Gradio SSE HTTP ${sseRes.status}`);
  }

  const reader = sseRes.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let eventName: string | null = null;
  let dataLines: string[] = [];

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let nlIdx = buffer.indexOf('\n');
    while (nlIdx !== -1) {
      const line = buffer.slice(0, nlIdx).replace(/\r$/, '');
      buffer = buffer.slice(nlIdx + 1);

      if (line === '') {
        if (eventName && dataLines.length > 0) {
          const rawData = dataLines.join('\n');
          if (eventName === 'complete') {
            const parsed = JSON.parse(rawData) as unknown;
            return Array.isArray(parsed) ? parsed : [];
          }
          if (eventName === 'error') {
            let errMsg = rawData;
            try {
              const parsedErr = JSON.parse(rawData) as { error?: string; message?: string };
              errMsg = parsedErr.error || parsedErr.message || rawData;
            } catch {
              // keep raw
            }
            throw new Error(errMsg || 'Gradio stream error');
          }
        }
        eventName = null;
        dataLines = [];
      } else if (line.startsWith('event:')) {
        eventName = line.slice(6).trim();
      } else if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trimStart());
      }

      nlIdx = buffer.indexOf('\n');
    }
  }

  throw new Error(`Gradio ${endpoint} stream ended without result`);
}

async function downloadAudioFromResult(
  result: unknown[],
  timeoutMs: number
): Promise<{ buffer: Buffer; contentType: string }> {
  const first = result[0] as { url?: string } | null;
  const url = first && typeof first === 'object' ? first.url : undefined;
  if (!url) {
    throw new Error('Studio engine returned no audio URL');
  }

  const audioRes = await fetchWithTimeout(url, { method: 'GET' }, timeoutMs);
  if (!audioRes.ok) {
    throw new Error(`Studio audio download HTTP ${audioRes.status}`);
  }

  const buffer = Buffer.from(await audioRes.arrayBuffer());
  if (buffer.length < 200) {
    throw new Error('Studio engine returned empty audio');
  }

  const isWav =
    buffer.length >= 44 &&
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WAVE';
  const isMp3 =
    buffer.toString('ascii', 0, 3) === 'ID3' ||
    (buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0);
  const isOgg = buffer.toString('ascii', 0, 4) === 'OggS';
  const isFlac = buffer.toString('ascii', 0, 4) === 'fLaC';
  const isM4a = buffer.length >= 12 && buffer.toString('ascii', 4, 8) === 'ftyp';

  if (!isWav && !isMp3 && !isOgg && !isFlac && !isM4a) {
    throw new Error('Studio engine returned non-audio payload');
  }

  return {
    buffer,
    contentType: isWav
      ? 'audio/wav'
      : isMp3
        ? 'audio/mpeg'
        : audioRes.headers.get('content-type') || 'audio/mpeg',
  };
}

async function synthesizeWithVoxPocketClone(
  text: string,
  refWavPath: string,
  refText: string
): Promise<{ buffer: Buffer; contentType: string }> {
  let { remote, cached } = await uploadReferenceWav(VOXPOCKET_BASE, refWavPath, false, GPU_TIMEOUT_MS);

  const runClone = (remotePath: string) =>
    streamGradioCall(
      VOXPOCKET_BASE,
      'clone',
      [
        text,
        'None (plain)',
        { path: remotePath, meta: { _type: 'gradio.FileData' } },
        refText,
        2.0,
        5,
        0,
      ],
      GPU_TIMEOUT_MS
    );

  let result: unknown[];
  try {
    result = await runClone(remote);
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : '';
    if (cached && (msg.includes('file') || msg.includes('not found') || msg.includes('invalid'))) {
      ({ remote } = await uploadReferenceWav(VOXPOCKET_BASE, refWavPath, true, GPU_TIMEOUT_MS));
      result = await runClone(remote);
    } else {
      throw err;
    }
  }

  return downloadAudioFromResult(result, GPU_TIMEOUT_MS);
}

async function synthesizeWithFastCpuClone(
  text: string,
  refWavPath: string,
  refText: string
): Promise<{ buffer: Buffer; contentType: string }> {
  let { remote, cached } = await uploadReferenceWav(FAST_CPU_BASE, refWavPath, false, CPU_TIMEOUT_MS);

  const runGenerate = (remotePath: string) =>
    streamGradioCall(
      FAST_CPU_BASE,
      'generate',
      [
        text,
        'A natural, clear Cambodian voice',
        { path: remotePath, meta: { _type: 'gradio.FileData' } },
        false,
        refText,
        2.0,
        true,
        false,
      ],
      CPU_TIMEOUT_MS
    );

  let result: unknown[];
  try {
    result = await runGenerate(remote);
  } catch (err) {
    const msg = err instanceof Error ? err.message.toLowerCase() : '';
    if (cached && (msg.includes('file') || msg.includes('not found') || msg.includes('invalid'))) {
      ({ remote } = await uploadReferenceWav(FAST_CPU_BASE, refWavPath, true, CPU_TIMEOUT_MS));
      result = await runGenerate(remote);
    } else {
      throw err;
    }
  }

  return downloadAudioFromResult(result, CPU_TIMEOUT_MS);
}

export async function synthesizeKhmerStudioVoice(
  text: string,
  voice: string
): Promise<{ buffer: Buffer; contentType: string }> {
  const cleaned = text.replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  if (!cleaned) {
    throw new Error('No text provided for Khmer Voice Studio');
  }

  const cloneSpec = KHMER_STUDIO_CLONE_VOICES[voice];
  if (!cloneSpec) {
    throw new Error(`Unknown Khmer Voice Studio voice: ${voice}`);
  }

  const voicesDir = path.join(process.cwd(), 'assets', 'voices');
  const refWavPath = path.join(voicesDir, `${cloneSpec.file}.wav`);
  const refTxtPath = path.join(voicesDir, `${cloneSpec.file}.txt`);

  if (!fs.existsSync(refWavPath) || !fs.existsSync(refTxtPath)) {
    throw new Error(`Reference files missing for ${voice}`);
  }

  const refText = fs.readFileSync(refTxtPath, 'utf-8').trim();

  if (Date.now() >= gpuBlockedUntil) {
    try {
      return await synthesizeWithVoxPocketClone(cleaned, refWavPath, refText);
    } catch (err) {
      if (isQuotaError(err)) {
        gpuBlockedUntil = Date.now() + GPU_COOLDOWN_MS;
      } else {
        throw err;
      }
    }
  }

  return await synthesizeWithFastCpuClone(cleaned, refWavPath, refText);
}
