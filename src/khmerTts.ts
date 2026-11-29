import path from 'path';
import os from 'os';
import fs from 'fs';
import crypto from 'crypto';
import { execFile } from 'child_process';
import { promisify } from 'util';
import {
  KHMER_STUDIO_VOICES,
  isKhmerStudioVoice,
  synthesizeKhmerStudioVoice,
} from './khmerVoiceStudio.ts';

const execFileAsync = promisify(execFile);

export interface TtsSynthesisResult {
  buffer: Buffer;
  contentType: string;
}

export const KHMER_EXTRA_VOICES = [
  ...KHMER_STUDIO_VOICES,
  'km-KH-MMS-Neural',
  'km-KH-gTTS',
] as const;

const CHROME_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

/**
 * Split long text into chunks under maxLen characters on natural boundaries
 * so Google Translate TTS does not truncate or reject long sentences.
 */
function splitTextForGtts(text: string, maxLen = 180): string[] {
  const cleaned = text.replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const chunks: string[] = [];
  let remaining = cleaned;

  while (remaining.length > maxLen) {
    let splitIdx = -1;
    const slice = remaining.slice(0, maxLen);
    for (const sep of ['។', '៕', '.', '!', '?', ';', ',', '/', ' ']) {
      const idx = slice.lastIndexOf(sep);
      if (idx > Math.floor(maxLen * 0.3)) {
        splitIdx = idx + 1;
        break;
      }
    }
    if (splitIdx === -1) {
      splitIdx = maxLen;
    }
    const piece = remaining.slice(0, splitIdx).trim();
    if (piece) chunks.push(piece);
    remaining = remaining.slice(splitIdx).trim();
  }
  if (remaining) chunks.push(remaining);
  return chunks;
}

/**
 * Convert an Edge-style rate string (e.g. "-25%", "+30%", "+0%") into an
 * ffmpeg atempo filter chain preserving pitch. Returns null if tempo === 1.0.
 */
function buildAtempoFilter(rateStr: string): string | null {
  const num = parseFloat(String(rateStr).replace(/%/g, '').trim());
  if (isNaN(num) || num === 0) return null;

  // Map -100%..+100% to 0.25x..2.0x speed
  const rawTempo = 1 + num / 100;
  const tempo = Math.max(0.25, Math.min(2.0, rawTempo));
  if (Math.abs(tempo - 1.0) < 0.01) return null;

  if (tempo < 0.5) {
    const second = Math.max(0.5, tempo / 0.5);
    return `atempo=0.5,atempo=${second.toFixed(3)}`;
  }
  return `atempo=${tempo.toFixed(3)}`;
}

export function isWavBuffer(buf: Buffer): boolean {
  return (
    buf.length >= 44 &&
    buf.toString('ascii', 0, 4) === 'RIFF' &&
    buf.toString('ascii', 8, 12) === 'WAVE'
  );
}

export function isMp3Buffer(buf: Buffer): boolean {
  if (buf.length < 16) return false;
  if (buf.toString('ascii', 0, 3) === 'ID3') return true;
  return buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
}

export function isValidAudioBuffer(buf: Buffer): boolean {
  if (!buf || buf.length < 100) return false;
  if (isWavBuffer(buf) || isMp3Buffer(buf)) return true;
  if (buf.toString('ascii', 0, 4) === 'OggS') return true;
  if (buf.toString('ascii', 0, 4) === 'fLaC') return true;
  if (buf.length >= 12 && buf.toString('ascii', 4, 8) === 'ftyp') return true;
  return false;
}

function guessInputExt(buf: Buffer, contentType: string): string {
  if (isWavBuffer(buf)) return 'wav';
  if (isMp3Buffer(buf)) return 'mp3';
  if (buf.toString('ascii', 0, 4) === 'OggS') return 'ogg';
  if (buf.toString('ascii', 0, 4) === 'fLaC') return 'flac';
  if (buf.length >= 12 && buf.toString('ascii', 4, 8) === 'ftyp') return 'm4a';
  const ct = contentType.toLowerCase();
  if (ct.includes('wav')) return 'wav';
  if (ct.includes('ogg')) return 'ogg';
  if (ct.includes('flac')) return 'flac';
  return 'mp3';
}

export function isStandardPcm16Wav(buf: Buffer): boolean {
  if (!isWavBuffer(buf)) return false;
  let offset = 12;
  while (offset + 8 <= buf.length) {
    const chunkId = buf.toString('ascii', offset, offset + 4);
    const chunkSize = buf.readUInt32LE(offset + 4);
    const start = offset + 8;
    if (chunkId === 'fmt ' && start + 16 <= buf.length) {
      const audioFormat = buf.readUInt16LE(start);
      const channels = buf.readUInt16LE(start + 2);
      const sampleRate = buf.readUInt32LE(start + 4);
      const bitsPerSample = buf.readUInt16LE(start + 14);
      return (
        audioFormat === 1 &&
        (channels === 1 || channels === 2) &&
        sampleRate >= 16000 &&
        bitsPerSample === 16
      );
    }
    offset = start + chunkSize + (chunkSize % 2);
  }
  return false;
}

async function normalizeAudioForBrowser(
  buffer: Buffer,
  contentType: string,
  rateStr: string,
  forceTranscode = false
): Promise<TtsSynthesisResult> {
  if (!isValidAudioBuffer(buffer)) {
    throw new Error('Upstream TTS returned invalid or non-audio data');
  }

  const filter = buildAtempoFilter(rateStr);
  if (isMp3Buffer(buffer) && !forceTranscode && !filter) {
    return { buffer, contentType: 'audio/mpeg' };
  }
  if (isStandardPcm16Wav(buffer) && !forceTranscode && !filter) {
    return { buffer, contentType: 'audio/wav' };
  }

  const ext = guessInputExt(buffer, contentType);
  const id = crypto.randomUUID();
  const inFile = path.join(os.tmpdir(), `kh_tts_in_${id}.${ext}`);
  const outFile = path.join(os.tmpdir(), `kh_tts_out_${id}.mp3`);

  try {
    await fs.promises.writeFile(inFile, buffer);
    const args = ['-y', '-i', inFile];
    if (filter) {
      args.push('-filter:a', filter);
    }
    args.push('-vn', '-c:a', 'libmp3lame', '-ar', '24000', '-ac', '1', '-b:a', '64k', '-f', 'mp3', outFile);
    await execFileAsync('ffmpeg', args);
    const outBuf = await fs.promises.readFile(outFile);
    if (outBuf.length > 100 && isMp3Buffer(outBuf)) {
      return { buffer: outBuf, contentType: 'audio/mpeg' };
    }
    throw new Error('ffmpeg produced invalid output');
  } catch (err) {
    // Only fall back to raw buffer if it is already a clean WAV or MP3
    if (!forceTranscode && (isMp3Buffer(buffer) || isWavBuffer(buffer))) {
      return {
        buffer,
        contentType: isWavBuffer(buffer) ? 'audio/wav' : 'audio/mpeg',
      };
    }
    throw err instanceof Error ? err : new Error(String(err));
  } finally {
    fs.promises.unlink(inFile).catch(() => {});
    fs.promises.unlink(outFile).catch(() => {});
  }
}

async function fetchSingleGttsChunk(chunk: string, lang: string): Promise<Buffer> {
  // Strategy 1: client=gtx
  try {
    const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=${encodeURIComponent(
      lang
    )}&ttsspeed=1&q=${encodeURIComponent(chunk)}`;
    const resp = await fetch(url, {
      headers: {
        'User-Agent': CHROME_USER_AGENT,
        Referer: 'https://translate.google.com/',
      },
      signal: AbortSignal.timeout(4500),
    });
    if (resp.ok) {
      const arr = await resp.arrayBuffer();
      const buf = Buffer.from(arr);
      if (isValidAudioBuffer(buf)) {
        return buf;
      }
    }
  } catch {
    // try tw-ob fallback
  }

  // Strategy 2: client=tw-ob
  try {
    const url = `https://translate.googleapis.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
      lang
    )}&ttsspeed=1&q=${encodeURIComponent(chunk)}`;
    const resp = await fetch(url, {
      headers: {
        'User-Agent': CHROME_USER_AGENT,
      },
      signal: AbortSignal.timeout(4500),
    });
    if (resp.ok) {
      const arr = await resp.arrayBuffer();
      const buf = Buffer.from(arr);
      if (isValidAudioBuffer(buf)) {
        return buf;
      }
    }
  } catch {
    // fall through
  }

  throw new Error(`gTTS failed for chunk: ${chunk.slice(0, 30)}`);
}

/**
 * Synthesize speech using gTTS (Google Text-to-Speech) endpoint.
 */
export async function synthesizeGoogleTts(
  text: string,
  lang: string = 'km',
  rateStr: string = '+0%'
): Promise<TtsSynthesisResult> {
  const chunks = splitTextForGtts(text, 180);
  if (chunks.length === 0) {
    throw new Error('No speakable text provided for gTTS');
  }

  const buffers = await Promise.all(
    chunks.map((chunk) => fetchSingleGttsChunk(chunk, lang))
  );

  if (buffers.length === 1) {
    return normalizeAudioForBrowser(buffers[0], 'audio/mpeg', rateStr, false);
  }

  // Concatenated gTTS chunks contain multiple ID3 headers; re-encode cleanly via ffmpeg
  const filter = buildAtempoFilter(rateStr);
  const id = crypto.randomUUID();
  const partFiles: string[] = [];
  const listFile = path.join(os.tmpdir(), `kh_gtts_list_${id}.txt`);
  const outFile = path.join(os.tmpdir(), `kh_gtts_out_${id}.mp3`);

  try {
    for (let i = 0; i < buffers.length; i++) {
      const p = path.join(os.tmpdir(), `kh_gtts_p_${id}_${i}.mp3`);
      partFiles.push(p);
      await fs.promises.writeFile(p, buffers[i]);
    }
    const listContent = partFiles.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n');
    await fs.promises.writeFile(listFile, listContent, 'utf-8');

    const args = ['-y', '-f', 'concat', '-safe', '0', '-i', listFile];
    if (filter) {
      args.push('-filter:a', filter);
    }
    args.push('-vn', '-c:a', 'libmp3lame', '-ar', '24000', '-ac', '1', '-b:a', '64k', '-f', 'mp3', outFile);
    await execFileAsync('ffmpeg', args);
    const outBuf = await fs.promises.readFile(outFile);
    if (outBuf.length > 100 && isMp3Buffer(outBuf)) {
      return { buffer: outBuf, contentType: 'audio/mpeg' };
    }
  } catch {
    // Fallback to raw first chunk if concat fails
  } finally {
    for (const p of partFiles) fs.promises.unlink(p).catch(() => {});
    fs.promises.unlink(listFile).catch(() => {});
    fs.promises.unlink(outFile).catch(() => {});
  }

  return normalizeAudioForBrowser(Buffer.concat(buffers), 'audio/mpeg', rateStr, true);
}

/**
 * Synthesize Khmer using Meta's official facebook/mms-tts-khm model via
 * hosted Hugging Face MMS-TTS Space.
 */
export async function synthesizeMmsMetaKhmer(
  text: string,
  rateStr: string = '+0%'
): Promise<TtsSynthesisResult> {
  const cleaned = text
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s*\/\s*/g, ', ')
    .trim();
  if (!cleaned) {
    throw new Error('No text provided for Meta MMS-TTS');
  }

  const spaceBase = 'https://dpc-mmstts.hf.space';
  const predictResp = await fetch(`${spaceBase}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: [cleaned, 'Khmer (khm)'],
      fn_index: 0,
    }),
    signal: AbortSignal.timeout(4500),
  });

  if (!predictResp.ok) {
    throw new Error(`Meta MMS-TTS predict HTTP ${predictResp.status}`);
  }

  const json = (await predictResp.json()) as {
    data?: Array<{ name?: string } | string>;
  };
  const firstOut = json?.data?.[0];
  const filePath =
    typeof firstOut === 'string' ? firstOut : firstOut?.name || '';

  if (!filePath) {
    throw new Error('Meta MMS-TTS returned no audio file path');
  }

  const audioResp = await fetch(`${spaceBase}/file=${filePath}`, {
    signal: AbortSignal.timeout(4000),
  });
  if (!audioResp.ok) {
    throw new Error(`Meta MMS-TTS audio download HTTP ${audioResp.status}`);
  }

  const arr = await audioResp.arrayBuffer();
  const rawBuf = Buffer.from(arr);
  if (!isValidAudioBuffer(rawBuf)) {
    throw new Error('Meta MMS-TTS returned invalid audio data');
  }

  const contentType = audioResp.headers.get('content-type') || 'audio/wav';
  return normalizeAudioForBrowser(rawBuf, contentType, rateStr, true);
}

/**
 * Dispatcher for extra Khmer TTS engines (Khmer Voice Studio, MMS-TTS & gTTS).
 */
export async function synthesizeCustomKhmerTts(
  text: string,
  voice: string,
  rateStr: string = '+0%'
): Promise<TtsSynthesisResult | null> {
  if (isKhmerStudioVoice(voice)) {
    const res = await synthesizeKhmerStudioVoice(text, voice);
    return normalizeAudioForBrowser(res.buffer, res.contentType, rateStr, !isMp3Buffer(res.buffer));
  }
  if (voice === 'km-KH-gTTS') {
    return synthesizeGoogleTts(text, 'km', rateStr);
  }
  if (voice === 'km-KH-MMS-Neural') {
    try {
      return await synthesizeMmsMetaKhmer(text, rateStr);
    } catch {
      return synthesizeGoogleTts(text, 'km', rateStr);
    }
  }

  return null;
}
