(function () {
  var proto = window.location && window.location.protocol;
  if (proto !== "http:" && proto !== "https:") {
    var badRoot = document.getElementById("app");
    if (badRoot) badRoot.innerHTML = "";
    throw new Error("Authorized web runtime required");
  }

  // Capture-phase Save / Print / View Source / DevTools interception
  window.addEventListener("keydown", function (e) {
    var key = (e.key || "").toLowerCase();
    var code = e.code || "";
    var ctrlOrMeta = !!(e.ctrlKey || e.metaKey);

    // Save Page: Ctrl+S / Cmd+S
    if (ctrlOrMeta && !e.altKey && (key === "s" || code === "KeyS")) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Print / PDF Export: Ctrl+P / Cmd+P
    if (ctrlOrMeta && !e.altKey && (key === "p" || code === "KeyP")) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // View Source: Ctrl+U / Cmd+Option+U
    if (
      (e.ctrlKey && !e.metaKey && !e.altKey && (key === "u" || code === "KeyU")) ||
      (e.metaKey && e.altKey && (key === "u" || code === "KeyU"))
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // DevTools: F12, Ctrl+Shift+I/J/C, Cmd+Option+I/J/C
    var isDevKey =
      key === "i" || key === "j" || key === "c" ||
      code === "KeyI" || code === "KeyJ" || code === "KeyC";
    if (
      key === "f12" || code === "F12" || e.keyCode === 123 ||
      (e.ctrlKey && e.shiftKey && isDevKey) ||
      (e.metaKey && e.altKey && isDevKey)
    ) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  }, true);

  // Suppress native context menu while preserving input/textarea text editing
  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  }, true);

  // Inject application stylesheet dynamically and wait for readiness before revealing #app
  var mountNode = document.getElementById("app");
  if (mountNode) {
    mountNode.style.visibility = "hidden";
    mountNode.innerHTML = "\t\t\t<div class=main-layout>\n\t\t\t\t<div class=content-area id=bgClickArea>\n\t\t\t\t\t<div id=minimizedTrigger><span class=gear-icon>⚙️</span></div>\n\t\t\t\t\t<div id=floatingMenu onclick=event.stopPropagation()>\n\t\t\t\t\t\t<div class=drag-handle id=dragHandle>\n\t\t\t\t\t\t\t<div class=drag-title-wrapper>\n\t\t\t<img src=/static/ABAicon.png id=abaIconInline class=aba-icon-inline alt=ABA decoding=\"async\" title=\"Show QR Code & Load Vocabulary\">\n\t\t\t<span class=\"drag-prefix\">⠿</span>\n\t\t\t<span class=\"drag-title-clip\"><span class=\"drag-title-text\" id=\"studioTitleSpan\">វាក្យស័ព្ទទាំងអស់ នៅមិនទាន់ត្រឹមត្រូវឡើយ( សម្រាប់ ការសាកល្បងទាញយក តារាងវាក្យស័ព្ទ ប៉ុណ្ណោះ )</span></span>\n\t\t</div>\n\t\t\t\t\t\t\t<button id=dragDarkModeBtn class=drag-dark-toggle>🌙</button>\n\t\t\t\t\t\t\t<button id=closeFloatingMenuBtn style=\"background:0 0;border:none;color:inherit;font-size:18px;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent\">✕</button>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t\t<div id=panelContent>\n\t\t\t\t\t\t\t<button id=insertDataBtn class=\"btn-main btn-accent\" style=background:linear-gradient(135deg,#2563eb,#1e40af);margin-bottom:12px;width:100%;font-size:.85rem;padding:10px;cursor:pointer>➕ INSERT VOCAB</button>\n\t\t\t\t\t\t\t<div class=nav-row>\n\t\t\t\t\t\t\t\t<button id=modeToggleBtn class=\"btn-main mode-random-active\" onclick=toggleAppMode()>RANDOM</button>\n\t\t\t\t\t\t\t\t<button id=autoBtn class=\"btn-main off\" onclick=toggleAuto()>AUTO: OFF</button>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div class=tab-row style=margin-top:10px>\n\t\t\t\t\t\t\t\t<button class=\"tab-btn active\" id=tabMain onclick='switchTab(\"main\")'>MAIN</button>\n\t\t\t\t\t\t\t\t<button class=tab-btn id=tabVoice onclick='switchTab(\"voice\")'>VOICE</button>\n\t\t\t\t\t\t\t\t<button class=tab-btn id=tabSide onclick='switchTab(\"side\")'>SIDEBAR</button>\n\t\t\t\t\t\t\t\t<button class=tab-btn id=tabPinyin onclick='switchTab(\"pinyin\")'>LAYERS</button>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div id=mainControls class=\"control-group active\">\n\t\t\t\t\t\t\t\t<div class=size-row><label>Next Word Delay (s)</label><input type=range id=autoDelay class=size-slider min=0 max=15 step=1 value=0><span id=delayVal style=font-size:.7rem;width:20px>0s</span></div>\n\t\t\t\t\t\t\t\t<div id=zhMainControls>\n\t\t\t\t\t\t\t\t\t<div class=style-grid><label>ZH Font</label><select id=mZhFont class=font-select>\n\t\t\t\t<option value=\"'Baguette Simplified'\">Baguette Simplified</option>\n\t\t\t\t<option value=\"'Founder Bold Round'\">Founder Bold Round</option>\n\t\t\t\t<option value=\"'Hanyi Amber'\">Hanyi Amber</option>\n\t\t\t\t<option value=\"'HanZhen Wide Standard'\">HanZhen Wide Standard</option>\n\t\t\t\t<option value=\"'Founder Shaoer'\">Founder Shaoer</option>\n\t\t\t\t<option value=\"'Hanyi Changyi'\">Hanyi Changyi</option>\n\t\t\t\t<option value=\"'Hanyi Extra Bold'\">Hanyi Extra Bold Round</option>\n\t\t\t\t<option value=\"inherit\">Nomal</option>\n\t\t\t</select><input type=color id=mZhColor value=#000000><button id=mZhBold class=bold-icon-btn onclick='toggleBold(\"mZhBold\",applyChineseMainStyle)'><span>BOLD</span></button></div>\n\t\t\t\t\t\t\t\t\t<div class=size-row><label>Main Char Size (vh)</label><input type=range id=mZhSize class=size-slider min=2 max=150 value=42><span id=mZhSizeVal>42vh</span></div>\n\t\t\t\t\t\t\t\t\t<div class=shadow-style-grid>\n\t\t\t\t\t\t\t\t\t\t<label>Shadow</label>\n\t\t\t\t\t\t\t\t\t\t<input type=range id=shadowSlider class=size-slider min=0 max=20 step=0.5 value=3>\n\t\t\t\t\t\t\t\t\t\t<span id=shadowVal>3%</span>\n\t\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<div class=style-grid><label>KM Font</label><select id=mKmFont class=font-select>\n\t\t\t\t\t\t\t\t\t\t<option value=\"'KHLazySmooth'\">LazySmooth</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"'KHDangrek'\">Dangrek</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"'KHROSAPSRA'\">Rosapsra</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"'KHMithSalaPali'\">MithSalaPali</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"'KHSAMADY'\">Samady KS</option>\n\t\t\t\t\t\t\t\t\t</select><input type=color id=mKmColor value=#000000><button id=mKmBold class=bold-icon-btn onclick='toggleBold(\"mKmBold\",applyStyles)'><span>BOLD</span></button></div>\n\t\t\t\t\t\t\t\t<div class=size-row><label>KM Size (vh)</label><input type=range id=mKmSize class=size-slider min=2 max=150 value=42><span id=mKmSizeVal>42vh</span></div>\n\t\t\t\t\t\t\t\t<!-- Recycle Bin button added here -->\n\t\t\t\t\t\t\t\t<div style=\"display:flex; gap:8px; margin-top:8px;\">\n\t\t\t\t\t\t\t\t\t<button id=\"recycleBinBtn\" class=\"btn-main btn-accent\" style=\"flex:1; background:linear-gradient(135deg,#dc2626,#b91c1c);\">🗑️ Recycle Bin <span id=\"rbCountBadge\" class=\"recycle-bin-count\">0</span></button>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div id=voiceControls class=control-group>\n\t\t\t\t\t\t\t\t<div class=voice-row><label style=font-weight:700>🎙️ Khmer Voice</label><select id=kmVoiceSelect class=voice-select><optgroup label=\"Edge TTS (Instant)\"><option value=\"km-KH-SreymomNeural\">Sreymom (Female · Edge TTS)</option><option value=\"km-KH-PisethNeural\">Piseth (Male · Edge TTS)</option></optgroup><optgroup label=\"Khmer Voice Studio (Cloned)\"><option value=\"km-KH-Sokha-Studio\">Sokha · សុខា (Female · Clear)</option><option value=\"km-KH-Dara-Studio\">Dara · តារា (Female · Warm)</option><option value=\"km-KH-Vireak-Studio\">Vireak · វីរៈ (Male · Deep)</option></optgroup><optgroup label=\"Other Engines\"><option value=\"km-KH-MMS-Neural\">MMS-TTS (Meta Khmer)</option><option value=\"km-KH-gTTS\">gTTS (Google)</option></optgroup></select></div>\n\t\t\t\t\t\t\t\t<div class=size-row><label>🎙️ Khmer Speech Rate</label><input type=range id=kmRateSlider class=size-slider min=-100 max=100 value=0 step=5><span id=kmRateVal>0%</span></div>\n\t\t\t\t\t\t\t\t<div class=voice-row><label style=font-weight:700>🇨🇳 Chinese Voice</label>\n\t\t\t\t\t\t\t\t\t<select id=zhVoiceSelect class=voice-select>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-CN-XiaoxiaoNeural\">Xiaoxiao ♀</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-CN-XiaoyiNeural\">Xiaoyi ♀</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-CN-liaoning-XiaobeiNeural\">Xiaobei - Liaoning ♀</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-CN-shaanxi-XiaoniNeural\">Xiaoni - Shaanxi ♀</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-CN-YunjianNeural\">Yunjian ♂</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-CN-YunxiNeural\" selected>Yunxi ♂</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-CN-YunxiaNeural\">Yunxia ♂</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-CN-YunyangNeural\">Yunyang ♂</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-HK-HiuGaaiNeural\">HiuGaai - Hong Kong ♀</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-HK-HiuMaanNeural\">HiuMaan - Hong Kong ♀</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-HK-WanLungNeural\">WanLung - Hong Kong ♂</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-TW-HsiaoChenNeural\">HsiaoChen - Taiwan ♀</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-TW-HsiaoYuNeural\">HsiaoYu - Taiwan ♀</option>\n\t\t\t\t\t\t\t\t\t\t<option value=\"zh-TW-YunJheNeural\">YunJhe - Taiwan ♂</option>\n\t\t\t\t\t\t\t\t\t</select>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<div class=size-row><label>🇨🇳 Speech Rate</label><input type=range id=zhRateSlider class=size-slider min=-100 max=100 value=-15 step=5><span id=zhRateVal>-15%</span></div>\n\t\t\t\t\t\t\t\t<div class=size-row><label>ZH Repetitions</label><input type=range id=zhReps class=size-slider min=0 max=10 value=1><span id=repVal>1</span></div>\n\t\t\t\t\t\t\t\t<div class=size-row><label>KM Repetitions</label><input type=range id=kmReps class=size-slider min=0 max=10 value=1><span id=kmRepVal>1</span></div>\n\t\t\t\t\t\t\t\t<div class=size-row>\n\t\t\t\t\t\t\t\t\t<label>Speech Order</label>\n\t\t\t\t\t\t\t\t\t<button id=\"speechOrderToggle\" class=\"btn-main\" style=\"flex:1; text-align:center;\">ZH → KM</button>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div id=sideControls class=control-group>\n\t\t\t\t\t\t\t\t<button id=sidebarToggleBtn class=\"btn-main btn-accent\" style=margin-bottom:10px;width:100% onclick=toggleSidebar()>SHOW SIDEBAR</button>\n\t\t\t\t\t\t\t\t<div id=sidebarControlsContainer>\n\t\t\t\t\t\t\t\t   <div class=side-style-grid><label>ZH Font</label><select id=sZhFont class=font-select><option value=\"'BaguettePinyin'\">Baguette (Pinyin)</option><option value=\"'XHeiPinyin'\">X Hei Pinyin</option><option value=\"'Cream Pudding Pinyin'\">Cream Pudding Pinyin</option><option value=\"'Yezi Kaiti Pinyin'\">Yezi Kaiti Pinyin</option><option value=\"'Hanyi Changyi'\">Hanyi Changyi</option><option value=\"'Pinyin'\">FZPY01</option><option value=\"inherit\">Nomal</option></select><input type=color id=sZhColor value=#000000></div>\n\t\t\t\t\t\t\t\t\t<div class=side-style-grid><label>KM Font</label><select id=sKmFont class=font-select><option value=\"'KHLazySmooth'\">LazySmooth</option><option value=\"'KHDangrek'\">Dangrek</option><option value=\"'KHROSAPSRA'\">Rosapsra</option><option value=\"'KHMithSalaPali'\">MithSalaPali</option></select><input type=color id=sKmColor value=#000000></div>\n\t\t\t\t\t\t\t\t\t<div class=size-row><label>ZH Side Size</label><input type=range id=sZhSize min=0.5 max=4 step=0.1 value=1.1></div>\n\t\t\t\t\t\t\t\t\t<div class=size-row><label>KM Side Size</label><input type=range id=sKmSize min=0.5 max=4 step=0.1 value=0.9></div>\n\t\t\t\t\t\t\t\t\t<div class=size-row><label>📋 Vocab Spacing</label><input type=range id=sVocabSpacing min=0 max=30 step=1 value=8><span id=vocabSpacingVal>8px</span></div>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t<div id=\"cacheWarning\" class=\"cache-warning\" onclick=\"if(typeof clearAllCache==='function'){clearAllCache();}else{localStorage.clear();location.reload();}\" style=\"cursor:pointer;\" title=\"Tap to clear cache\">\n\t\t\t⚠️ Storage full — tap to clear cache\n\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t<div id=pinyinControls class=control-group>\n\t\t\t\t\t\t\t\t<div id=pinyinControlsWrapper>\n\t\t\t\t\t\t\t\t\t<div class=section-header>\n\t\t\t\t\t\t\t\t\t\t<span class=section-title>🔶 Top Pinyin</span>\n\t\t\t\t\t\t\t\t\t\t<button id=toggleTopPinyinSectionBtn class=toggle-section-btn>😱</button>\n\t\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t\t<div id=topPinyinSection class=section-content>\n\t\t\t\t\t\t\t\t\t\t<div class=pinyin-style-grid>\n\t\t\t\t\t\t\t\t\t\t\t<label>Font</label>\n\t\t\t\t\t\t\t\t\t\t\t<select id=pinyinFont class=font-select>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'Baguette Simplified'\">Baguette Simplified</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'BaguettePinyin'\">Baguette (Pinyin)</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'XHeiPinyin'\">X Hei Pinyin</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'Cream Pudding Pinyin'\">Cream Pudding Pinyin</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'Founder Bold Round'\">Founder Bold Round</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'Hanyi Amber'\">Hanyi Amber</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'HanZhen Wide Standard'\">HanZhen Wide Standard</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'Founder Shaoer'\">Founder Shaoer</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'Hanyi Changyi'\">Hanyi Changyi</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'Yezi Kaiti Pinyin'\">Yezi Kaiti Pinyin</option>\n\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'Hanyi Extra Bold'\">Hanyi Extra Bold Round</option>\n\t\t\t\t\t\t\t\t\t\t\t</select>\n\t\t\t\t\t\t\t\t\t\t\t<input type=color id=pinyinColor value=#000000>\n\t\t\t\t\t\t\t\t\t\t\t<button id=pinyinBold class=\"bold-icon-btn active\" onclick='toggleBold(\"pinyinBold\",applyPinyinStyles)'><span>BOLD</span></button>\n\t\t\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t\t\t<div class=size-row><label>Size (px)</label><input type=range id=pinyinSizePx class=size-slider min=20 max=120 value=49><span id=pinyinSizeVal>49px</span></div>\n\t\t\t\t\t\t\t\t\t\t<div class=size-row><label>Spacing (px)</label><input type=range id=pinyinSpacing class=size-slider min=0 max=51 value=9><span id=pinyinSpacingVal>9px</span></div>\n\t\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t\t<div style=\"border-top:1px solid var(--border);margin:12px 0 8px 0;padding-top:8px\">\n\t\t\t\t\t\t\t\t\t\t<div class=section-header>\n\t\t\t\t\t\t\t\t\t\t\t<span class=section-title>🔷 Bottom Small Character</span>\n\t\t\t\t\t\t\t\t\t\t\t<button id=toggleBottomSectionBtn class=toggle-section-btn>😱</button>\n\t\t\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t\t\t<div id=bottomSection class=section-content>\n\t\t\t\t\t\t\t\t\t\t\t<div class=pinyin-style-grid>\n\t\t\t\t\t\t\t\t\t\t\t\t<label>Font</label>\n\t\t\t\t\t\t\t\t\t\t\t\t<select id=bottomFont class=font-select>\n\t\t\t\t\t\t\t\t\t\t\t\t\t<option value=\"'SingKhmer'\">SingKhmerForChinese</option>\n\t\t\t\t\t\t\t\t\t\t\t\t</select>\n\t\t\t\t\t\t\t\t\t\t\t\t<input type=color id=bottomCharColor value=#000000>\n\t\t\t\t\t\t\t\t\t\t\t\t<button id=bottomBold class=bold-icon-btn onclick='toggleBold(\"bottomBold\",applyBottomStyles)'><span>BOLD</span></button>\n\t\t\t\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t\t\t\t<div class=size-row><label>Size (px)</label><input type=range id=bottomSizePx class=size-slider min=20 max=120 value=55><span id=bottomSizeVal>55px</span></div>\n\t\t\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t\t</div>\n\t\t\t\t\t\t</div>\n\t\t\t\t\t</div>\n\t\t\t\t\t<div class=display-area id=displayArea>\n\t\t\t\t\t\t<div class=chinese-word id=chineseWord></div>\n\t\t\t\t\t\t<div class=khmer-text id=khmerWord>រួចរាល់</div>\n\t\t\t\t\t\t<div class=\"emoji-container hidden\" id=emojiContainer></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t\t<div class=\"resizer hidden\" id=dragResizer>\n\t\t\t\t\t<button class=resizer-btn id=sidebarCloseBtn>☰</button>\n\t\t\t\t</div>\n\t\t\t\t<div class=\"sidebar hidden\" id=rightSide>\n\t\t\t\t\t<div class=vocab-list id=sidebarList></div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t\t<div id=copyPopup class=copy-popup><span id=popupMessage>📋 Ready to copy</span><button id=copyActionBtn>Copy</button></div>\n\t\t   <div id=qrPopupOverlay class=qr-overlay>\n\t\t\t<div style=\"display:flex; flex-direction:column; align-items:center; justify-content:center; gap:16px;\">\n\t\t\t\t<div class=qr-card>\n\t\t\t\t\t<button class=qr-close-btn id=qrCloseBtn>✕</button>\n\t\t\t\t\t<img src=/static/QR.png alt=\"QR Code\" loading=\"lazy\" decoding=\"async\">\n\t\t\t\t</div>\n\t\t\t\t<!-- TikTok Link - BELOW the QR card -->\n\t\t\t\t<div class=\"tiktok-link\" style=\"display:flex; align-items:center; justify-content:center; gap:12px; cursor:pointer; padding:12px 28px; background:rgba(255,255,255,0.95); border-radius:60px; box-shadow:0 4px 20px rgba(0,0,0,0.15); backdrop-filter:blur(8px); transition:all 0.2s ease; border:1px solid rgba(255,255,255,0.2);\" onclick=\"window.open('https://www.tiktok.com/@kunthea_xiaoyazi', '_blank')\" onmouseover=\"this.style.transform='scale(1.05)'; this.style.boxShadow='0 8px 30px rgba(0,0,0,0.25)';\" onmouseout=\"this.style.transform='scale(1)'; this.style.boxShadow='0 4px 20px rgba(0,0,0,0.15)';\">\n\t\t\t\t\t<img src=\"/static/ABAicon.png\" alt=\"ABA\" loading=\"lazy\" decoding=\"async\" style=\"width:32px; height:32px; border-radius:10px; flex-shrink:0;\">\n\t\t\t\t\t<span style=\"font-weight:700; color:#1a1a2e; font-size:1rem; letter-spacing:0.3px;\">Kunthea_xiaoyazi</span>\n\t\t\t\t\t<span style=\"color:#3b82f6; font-size:0.85rem; font-weight:500;\">@ TikTok</span>\n\t\t\t\t\t<span style=\"font-size:1.3rem; color:#3b82f6; margin-left:4px;\">↗</span>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\t\t<div id=\"bottomRightCounter\" style=\"\n\t\t\tposition: fixed;\n\t\t\tbottom: 12px;\n\t\t\tright: 12px;\n\t\t\tz-index: 99999;\n\t\t\tbackground: rgba(0,0,0,0.55);\n\t\t\tcolor: #9ca3af;\n\t\t\tpadding: 8px 16px;\n\t\t\tborder-radius: 20px;\n\t\t\tfont: 700 13px Inter, system-ui, sans-serif;\n\t\t\tbackdrop-filter: blur(6px);\n\t\t\tborder: 1px solid rgba(255,255,255,0.12);\n\t\t\tpointer-events: auto;\n\t\t\tcursor: pointer;\n\t\t\tuser-select: none;\n\t\t\t-webkit-user-select: none;\n\t\t\t-webkit-touch-callout: none;\n\t\t\ttransition: all 0.2s ease;\n\t\t\tletter-spacing: 0.5px;\n\t\t\">\n\t\t\t<span id=\"mmsCounter\">— / —</span>\n\t\t</div>";
  }
  window.__vocabCssReady = new Promise(function (resolve) {
    var existing = document.querySelector("link[data-vocab-css]");
    if (existing) {
      if (mountNode) mountNode.style.visibility = "";
      return resolve();
    }
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      if (mountNode) mountNode.style.visibility = "";
      resolve();
    };
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/static/app.css";
    link.setAttribute("data-vocab-css", "1");
    link.onload = finish;
    link.onerror = finish;
    document.head.appendChild(link);
    setTimeout(finish, 400);
  });
})();

			  // ======================== SAFE LOCALSTORAGE WRAPPER =========================
		let storageQuotaExceeded = false;
		let _quotaToastShown = false;
		let _lastQuotaCheck = 0;
		let _quotaErrorCount = 0;

		function safeSetItem(key, value) {
			// If quota is already exceeded, skip localStorage entirely
			if (storageQuotaExceeded) {
				// Only try IndexedDB for critical data (vocab list)
				if (key === 'vocabMaster_List_Compressed' || key === 'vocabMaster_List_StoredInIndexedDB') {
					// Let the caller handle IndexedDB fallback
					return false;
				}
				// For all other keys, just return false without showing toast
				return false;
			}
			
			try {
				localStorage.setItem(key, value);
				// If we successfully wrote, reset the quota state
				storageQuotaExceeded = false;
				_quotaToastShown = false;
				_quotaErrorCount = 0;
				const warn = document.getElementById('cacheWarning');
				if (warn) warn.style.display = 'none';
				return true;
			} catch (e) {
				// Check if this is a quota error
				if (e.name === 'QuotaExceededError' || e.code === 22 || 
					e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || 
					(e.name === 'SecurityError' && e.message && e.message.includes('quota'))) {
					
					storageQuotaExceeded = true;
					_quotaErrorCount++;
					console.warn('localStorage quota exceeded for key:', key);
					
							  // ⚡ iOS has tiny localStorage quota — don't spam warnings
					// IndexedDB fallback will handle storage silently
					const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
						(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
					
					if (!isIOSDevice) {
						// Show the warning in the UI (only on non-iOS)
						const warn = document.getElementById('cacheWarning');
						if (warn) warn.style.display = 'block';
						
						// Show toast (throttled)
						const now = Date.now();
						if (!_quotaToastShown || (now - _lastQuotaCheck) > 10000) {
							_quotaToastShown = true;
							_lastQuotaCheck = now;
							showToast('⚠️ Storage full! Tap "Clear Cache" in Load Vocabulary modal.');
						}
					 } else {
						// ⚡ iOS: make sure the warning is never visible
						const warn = document.getElementById('cacheWarning');
						if (warn) warn.style.display = 'none';
						console.log('📦 iOS: localStorage quota hit, using IndexedDB silently');
					}
					return false;
				}
				console.warn('localStorage error:', e);
				return false;
			}
		}

		function safeGetItem(key, fallback) {
			// If quota is exceeded, still try to read (reads don't throw quota errors)
			try {
				const val = localStorage.getItem(key);
				return val !== null ? val : fallback;
			} catch (e) {
				return fallback;
			}
		}

		function safeRemoveItem(key) {
			try { localStorage.removeItem(key); } catch (e) {}
		}

		// Function to reset quota state (call this after clearing cache)
		function resetQuotaState() {
			storageQuotaExceeded = false;
			_quotaToastShown = false;
			_lastQuotaCheck = 0;
			_quotaErrorCount = 0;
			const warn = document.getElementById('cacheWarning');
			if (warn) warn.style.display = 'none';
		}



				function compressVocabList(list) {
			return list.map(item => [
				item.khmer || '',
				item.chinese || '',
				item.sheetRow || 2,
				// Store '' instead of 'Uncategorized' to save space
				(item.group === 'Uncategorized' ? '' : (item.group || ''))
			]);
		}

		function decompressVocabList(compressed) {
			if (!Array.isArray(compressed)) return [];
			return compressed.map(arr => ({
				khmer: arr[0] || '',
				chinese: arr[1] || '',
				sheetRow: arr[2] || 2,
				// '' will be treated as 'Uncategorized' by buildGroupMap()
				group: arr[3] || ''
			}));
		}

				// ======================== INDEXEDDB STORAGE =========================
				// --- NEW: IndexedDB helper functions for large vocab lists ---
				const IDB_NAME = 'VocabMasterDB';
				const IDB_STORE = 'vocabData';
				const IDB_KEY = 'vocabList';

				function openIDB() {
					return new Promise((resolve, reject) => {
						const req = indexedDB.open(IDB_NAME, 1);
						req.onupgradeneeded = (ev) => {
							const db = ev.target.result;
							if (!db.objectStoreNames.contains(IDB_STORE)) {
								db.createObjectStore(IDB_STORE);
							}
						};
						req.onsuccess = () => resolve(req.result);
						req.onerror = () => reject(req.error);
					});
				}

				async function storeVocabListInIndexedDB(compressedList) {
					try {
						const db = await openIDB();
						return new Promise((resolve, reject) => {
							const tx = db.transaction(IDB_STORE, 'readwrite');
							const store = tx.objectStore(IDB_STORE);
							const req = store.put(compressedList || [], IDB_KEY);
							req.onsuccess = () => { db.close();
								resolve(true); };
							req.onerror = () => { db.close();
								reject(req.error); };
						});
					} catch (e) {
						console.warn('IndexedDB store error:', e);
						return false;
					}
				}

				async function loadVocabListFromIndexedDB() {
					try {
						const db = await openIDB();
						return new Promise((resolve, reject) => {
							const tx = db.transaction(IDB_STORE, 'readonly');
							const store = tx.objectStore(IDB_STORE);
							const req = store.get(IDB_KEY);
							req.onsuccess = () => { db.close();
								resolve(req.result || null); };
							req.onerror = () => { db.close();
								reject(req.error); };
						});
					} catch (e) {
						console.warn('IndexedDB load error:', e);
						return null;
					}
				}

				async function clearVocabListFromIndexedDB() {
					try {
						const db = await openIDB();
						return new Promise((resolve, reject) => {
							const tx = db.transaction(IDB_STORE, 'readwrite');
							const store = tx.objectStore(IDB_STORE);
							const req = store.delete(IDB_KEY);
							req.onsuccess = () => { db.close();
								resolve(true); };
							req.onerror = () => { db.close();
								reject(req.error); };
						});
					} catch (e) {
						console.warn('IndexedDB clear error:', e);
						return false;
					}
				}

				// --- NEW: Check if we have data in IndexedDB ---
				async function hasVocabInIndexedDB() {
					try {
						const data = await loadVocabListFromIndexedDB();
						return data && Array.isArray(data) && data.length > 0;
					} catch (e) { return false; }
				}

			   // ---- Override clearAllCache to also clear IndexedDB and reset quota state ----
		const origClearAllCache = window.clearAllCache || function() {};

		window.clearAllCache = async function() {
			if (!confirm('⚠️ Clear all cached data? This will reset your vocabulary list, settings, and positions. Your sheet data will be reloaded.'))
				return;
			const sheetId = currentSheetId || safeGetItem('vocabMaster_SheetId', '');
			const password = dynamicPassword || safeGetItem('vocabMaster_Password', '012891556');
			try {
				const keys = Object.keys(localStorage);
				let removedCount = 0;
				for (const k of keys) {
					if (k.startsWith('vocabMaster_') || k.startsWith('drag_') || k.startsWith('gear') ||
						k.startsWith('menu') || k.startsWith('emoji') || k.startsWith('sidebar') ||
						k === 'floatingMenuLeft' || k === 'floatingMenuTop' || k === 'speechOrder' ||
						k === 'topPinyinSectionHidden' || k === 'bottomSectionHidden' || k === 'sheetHistory' ||
						k === 'groupFilter' || k === 'groupMapData' || k === 'vocabMaster_List_StoredInIndexedDB') {
						try { localStorage.removeItem(k); removedCount++; } catch (e) {}
					}
				}
				// Clear IndexedDB too
				try {
					await clearVocabListFromIndexedDB();
				} catch (e) {}
				
				// Reset all quota flags
				resetQuotaState();
				
				// Save sheet ID and password back so they persist
				if (sheetId) {
					try { localStorage.setItem('vocabMaster_SheetId', sheetId); } catch (e) {}
				}
				if (password) {
					try { localStorage.setItem('vocabMaster_Password', password); } catch (e) {}
				}
				showToast(`✅ Cache cleared! (${removedCount} items removed) Reloading...`);
				setTimeout(() => location.reload(), 500);
			} catch (e) {
				showToast('❌ Clear failed: ' + e.message);
			}
		};

				// ======================== PASSWORD PROTECTION =========================
				let passwordVerified = false;
				let dynamicPassword = "012891556";
				// --- password verification persists across reloads within same session ---
				// We store a session flag in sessionStorage so sheet reload doesn't ask again.
				function checkPasswordVerifiedSession() {
					try {
						const v = sessionStorage.getItem('vocabMaster_passwordVerified');
						if (v === 'true') {
							passwordVerified = true;
							return true;
						}
					} catch (e) {}
					return false;
				}

				function setPasswordVerifiedSession() {
					try {
						sessionStorage.setItem('vocabMaster_passwordVerified', 'true');
						passwordVerified = true;
					} catch (e) {}
				}

				// call this on successful password entry
				function markPasswordVerified() {
					setPasswordVerifiedSession();
				}

				// Override the password verification to check session storage first
				const origShowPasswordProtectionModal = window.showPasswordProtectionModal;

				function closeAllModals() {
					document.querySelectorAll('.modal-overlay').forEach(modal => modal.remove());
				}

				function showPasswordProtectionModal(callback, actionName = "this action") {
					// If already verified in this session, skip password
					if (passwordVerified) {
						if (callback) callback();
						return;
					}
					// check session storage
					if (checkPasswordVerifiedSession()) {
						if (callback) callback();
						return;
					}
					const overlay = document.createElement("div");
					overlay.className = "modal-overlay";
					overlay.innerHTML = `
							<div class="choice-modal" style="max-width:380px;">
								<h3>🔐 Password Required</h3>
								<div style="margin:20px 0;">
									<input type="password" id="pwInputField" placeholder="Enter password" style="width:100%; padding:14px; border-radius:60px; border:1px solid rgba(255,255,255,0.3); background:rgba(0,0,0,0.7); color:white; font-size:1rem; text-align:center;">
								</div>
								<div class="edit-group-buttons" style="gap:12px;">
									<button id="pwConfirmBtn" style="background:#10b981;">✔ Confirm</button>
									<button id="pwCancelBtn" style="background:#475569;">Cancel</button>
								</div>
							</div>
						`;
					document.body.appendChild(overlay);
					const inputField = overlay.querySelector("#pwInputField");
					const confirmBtn = overlay.querySelector("#pwConfirmBtn");
					const cancelBtn = overlay.querySelector("#pwCancelBtn");
					const cleanup = () => overlay.remove();

					// ---- AUTO-CONFIRM when password matches ----
					inputField.addEventListener("input", function() {
						const entered = this.value.trim();
						if (entered === dynamicPassword) {
							// Auto-confirm
							confirmBtn.click();
						}
					});

					inputField.addEventListener("keypress", (e) => { if (e.key === "Enter") { confirmBtn.click(); } });
					confirmBtn.onclick = () => {
						const entered = inputField.value.trim();
						if (entered === dynamicPassword) {
							passwordVerified = true;
							markPasswordVerified();
							cleanup();
							if (callback) callback();
							showToast("✅ Password correct. Action authorized.");
						} else {
							showToast("❌ Wrong password. Action denied.");
							cleanup();
							closeAllModals();
						}
					};
					cancelBtn.onclick = () => {
						cleanup();
						closeAllModals();
					};
					overlay.onclick = (e) => { if (e.target === overlay) { cleanup();
							closeAllModals(); } };
					inputField.focus();
				}

				function requestEditModal(idx, row, khmer, chinese) {
					showPasswordProtectionModal(() => showEditModal(idx, row, khmer, chinese), "edit vocabulary");
				}

				function requestOpenSheetRow(rowNum) {
					showPasswordProtectionModal(() => openSheetToKhmerColumn(rowNum), "open sheet row");
				}

				function requestAddNewVocab() {
					showPasswordProtectionModal(() => showAddNewModal(), "add new vocabulary");
				}

				// ---- ORIGINAL delete request (now uses soft delete) ----
				function requestDeleteRow(rowNum, vocabIndex, callbackAfterDelete) {
					// Soft-delete instead of hard delete
					softDeleteVocab(vocabIndex, rowNum);
				}

				// ======================== ORIGINAL GLOBALS =========================
			   // ⚡ Bulletproof iOS detection (works for Safari, Chrome, Firefox, Edge on iOS)
		const isIOS = (() => {
			const ua = navigator.userAgent || '';
			const platform = navigator.platform || '';
			const maxTouch = navigator.maxTouchPoints || 0;

			// Standard iOS devices
			if (/iPad|iPhone|iPod/.test(ua)) return true;

			// iPadOS 13+ reports as "MacIntel" but has touch support
			if (platform === 'MacIntel' && maxTouch > 1) return true;

			// Catch-all for WebKit on touch devices (covers edge cases)
			if (/AppleWebKit/.test(ua) && /Mobile/.test(ua) && maxTouch > 0) return true;

			return false;
		})();

		console.log('📱 Platform detection:', {
			isIOS: isIOS,
			ua: navigator.userAgent.substring(0, 80),
			platform: navigator.platform,
			maxTouchPoints: navigator.maxTouchPoints
		});
				let editUnlocked = !0,
					activePasswordModal = null,
					searchTerm = "",
					currentEmojiText = "",
					emojiFontSize = 32,
					emojiContainer = null,
					isPinchingEmoji = !1,
					initialEmojiDistance = 0,
					initialEmojiFontSize = 32,
					emojiDragActive = !1,
					emojiStartMouseX = 0,
					emojiStartMouseY = 0,
					emojiStartLeft = 0,
					emojiStartTop = 0,
					emojiX = 50,
					emojiY = 70,
					emojiLeftPx = null,
					emojiTopPx = null,
					copyLocked = !1,
					pendingCopyText = "",
					copyPopup = null,
					copyBtn = null,
					popupMessageSpan = null,
					copyTimer = null;
				const GOOGLE_SHEET_URL = "";
				let sheetHistory = [];

				function loadSheetHistory() {
					const stored = safeGetItem('sheetHistory', '[]');
					try { sheetHistory = JSON.parse(stored); if (!Array.isArray(sheetHistory)) sheetHistory = []; } catch (e) { sheetHistory =
							[]; }
					const seen = new Set();
					sheetHistory = sheetHistory.filter(id => {
						if (seen.has(id)) return false;
						seen.add(id);
						return true;
					});
					if (sheetHistory.length > 10) sheetHistory = sheetHistory.slice(0, 10);
				}

				function addSheetToHistory(id) {
					if (!id) return;
					loadSheetHistory();
					sheetHistory = sheetHistory.filter(s => s !== id);
					sheetHistory.unshift(id);
					if (sheetHistory.length > 10) sheetHistory = sheetHistory.slice(0, 10);
					safeSetItem('sheetHistory', JSON.stringify(sheetHistory));
				}

				function getDistance(e) { const t = e[0].clientX - e[1].clientX,
						n = e[0].clientY - e[1].clientY; return Math.hypot(t, n) }

				function handleEmojiPinchStart(e) {
					2 === e.touches.length && emojiContainer && emojiContainer.classList.contains("visible") && (e.preventDefault(),
						isPinchingEmoji = !0, initialEmojiDistance = getDistance(e.touches), initialEmojiFontSize =
						emojiFontSize)
				}

				function handleEmojiPinchMove(e) {
					if (isPinchingEmoji && 2 === e.touches.length && emojiContainer && emojiContainer.classList.contains(
						"visible")) { e.preventDefault(); const t = getDistance(e.touches); if (initialEmojiDistance > 0) { let e =
								initialEmojiFontSize * (t / initialEmojiDistance);
							e = Math.max(16, Math.min(120, e)), emojiFontSize = Math.round(e), document.documentElement.style
								.setProperty("--emoji-font-size", emojiFontSize + "px"), saveEmojiSize() } } }

				function handleEmojiPinchEnd() { isPinchingEmoji = !1, initialEmojiDistance = 0 }

				function handleEmojiWheel(e) {
					if (e.ctrlKey && emojiContainer && emojiContainer.classList.contains("visible")) { e.preventDefault(); const t =
							e.deltaY > 0 ? -2 : 2; let n = emojiFontSize + t;
						n = Math.max(16, Math.min(120, n)), emojiFontSize = n, document.documentElement.style.setProperty(
							"--emoji-font-size", emojiFontSize + "px"), saveEmojiSize() } }

				function saveEmojiPosition() {
					if (emojiContainer) { const e = emojiContainer.offsetLeft,
							t = emojiContainer.offsetTop;
						isNaN(e) || isNaN(t) || (safeSetItem("emojiPosLeft", e), safeSetItem("emojiPosTop", t)) }
					safeSetItem("emojiFontSize", emojiFontSize)
				}

				function saveEmojiSize() { safeSetItem("emojiFontSize", emojiFontSize) }

				function loadEmojiPosition() {
					const e = safeGetItem("emojiPosLeft", null),
						t = safeGetItem("emojiPosTop", null),
						n = safeGetItem("emojiFontSize", null);
					n && (emojiFontSize = parseInt(n), document.documentElement.style.setProperty("--emoji-font-size",
						emojiFontSize + "px")), null !== e && null !== t && emojiContainer && (emojiContainer.style.left = e +
						"px", emojiContainer.style.top = t + "px", emojiContainer.style.transform = "none", emojiContainer.style
						.bottom = "auto", emojiContainer.style.right = "auto")
				}

				function initEmojiDrag() {
					if (!emojiContainer) return;
					const e = e => {
							e.preventDefault(), e.stopPropagation(), !emojiContainer.classList.contains("visible") || (
								emojiDragActive = !0, emojiStartMouseX = e.clientX ?? (e.touches ? e.touches[0].clientX :
									0), emojiStartMouseY = e.clientY ?? (e.touches ? e.touches[0].clientY : 0),
								emojiStartLeft = emojiContainer.offsetLeft, emojiStartTop = emojiContainer.offsetTop,
								emojiContainer.style.cursor = "grabbing", emojiContainer.style.transition = "none")
						},
						t = e => {
							if (emojiDragActive) { e.preventDefault(), e.stopPropagation(); const t = e.clientX ?? (e.touches ?
									e.touches[0].clientX : 0),
									n = e.clientY ?? (e.touches ? e.touches[0].clientY : 0); let o = emojiStartLeft + (t -
										emojiStartMouseX),
									i = emojiStartTop + (n - emojiStartMouseY);
								o = Math.max(0, Math.min(window.innerWidth - emojiContainer.offsetWidth, o)), i = Math.max(0,
									Math.min(window.innerHeight - emojiContainer.offsetHeight, i)), emojiContainer.style
									.left = o + "px", emojiContainer.style.top = i + "px", emojiContainer.style.transform =
									"none", emojiContainer.style.bottom = "auto", emojiContainer.style.right = "auto" }
						},
						n = () => { emojiDragActive && (emojiDragActive = !1, emojiContainer.style.cursor = "grab",
								emojiContainer.style.transition = "", saveEmojiPosition()) };
					emojiContainer.addEventListener("mousedown", e), emojiContainer.addEventListener("touchstart", e, { passive: !1 }),
						window.addEventListener("mousemove", t), window.addEventListener("mouseup", n), window.addEventListener(
							"touchmove", t, { passive: !1 }), window.addEventListener("touchend", n)
				}

				async function fetchEmojiForChinese(e) {
					if (!emojiContainer) return;
					if (!e || !String(e).trim()) {
						emojiContainer.classList.add("hidden");
						emojiContainer.classList.remove("visible");
						return;
					}
					try {
						const resp = await fetch(`/api/emoji?q=${encodeURIComponent(String(e).trim())}`);
						if (!resp.ok) {
							emojiContainer.classList.add("hidden");
							emojiContainer.classList.remove("visible");
							return;
						}
						const data = await resp.json();
						const list = Array.isArray(data?.emojis) ? data.emojis.filter(Boolean) : [];
						if (list.length > 0) {
							currentEmojiText = list.join(" ");
							emojiContainer.innerHTML = currentEmojiText;
							emojiContainer.classList.remove("hidden");
							emojiContainer.classList.add("visible");
							return;
						}
						emojiContainer.classList.add("hidden");
						emojiContainer.classList.remove("visible");
					} catch (_) {
						emojiContainer.classList.add("hidden");
						emojiContainer.classList.remove("visible");
					}
				}

				function indexToLetter(e) { let t = "",
						n = e; for (; n >= 0;) t = String.fromCharCode(n % 26 + 65) + t, n = Math.floor(n / 26) - 1; return t }

				function getDisplayNumberFromArrayIndex(e) { return e + 2 }

				async function findHeaderAndRows(sheetId, headerName, rowNumbers) {
			const API_URL = detectedApiUrl || "https://script.google.com/macros/s/AKfycbxBRklaEG7Pkv7okVoC-HZzcuIXW9jBXaO99EIVZZOjExIeTg-0nNmEEZiCC0eeIh3v/exec";
			try {
				const res = await fetch(API_URL, {
					method: 'POST',
					headers: { 'Content-Type': 'text/plain' },
					body: JSON.stringify({
						action: 'getAll',
						sheetId: sheetId,
						sheetName: 'Sheet1'
					})
				});
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				const data = await res.json();
				if (!data || data.result !== 'success' || !Array.isArray(data.data)) {
					throw new Error("API returned no data");
				}
				const raw = data.data;
				if (raw.length === 0) throw new Error("No data found");

				const headerRow = raw[0] || {};
				const headers = Object.keys(headerRow);
				const wanted = headerName.toLowerCase();

				let colIndex = -1, actualHeader = "";
				for (let i = 0; i < headers.length; i++) {
					const h = headers[i].toLowerCase();
					if (h === wanted || h.includes(wanted)) {
						colIndex = i;
						actualHeader = headers[i];
						break;
					}
				}
				if (colIndex === -1) {
					return { success: false, error: `Header "${headerName}" not found`, availableHeaders: headers };
				}

				const rows = Array.isArray(rowNumbers) ? rowNumbers : [rowNumbers];
				const result = {};
				for (const r of rows) {
					if (r > 0 && r <= raw.length) {
						const rowData = raw[r - 1];
						result[`row${r}`] = {
							value: rowData[actualHeader] || "",
							cell: `${indexToLetter(colIndex)}${r}`
						};
					}
				}
				return {
					success: true,
					headerName: actualHeader,
					columnLetter: indexToLetter(colIndex),
					columnIndex: colIndex,
					totalRows: raw.length,
					rows: result,
					sheetId: sheetId
				};
			} catch (e) {
				return { success: false, error: e.message };
			}
		}

				async function loadApiAndPasswordFromSheet(prefetchedRaw = null) {
			const sheetId = currentSheetId || DEFAULT_SHEET_ID;
			if (!sheetId) return false;
			if (!detectedApiUrl || !detectedApiUrl.startsWith("http")) {
				console.warn('⚠️ No API URL available');
				return false;
			}

			try {
				let raw = prefetchedRaw;
				if (!Array.isArray(raw) || raw.length === 0) {
					const res = await fetch(detectedApiUrl, {
						method: 'POST',
						headers: { 'Content-Type': 'text/plain' },
						body: JSON.stringify({
							action: 'getAll',
							sheetId: sheetId,
							sheetName: 'Sheet1'
						})
					});
					if (!res.ok) throw new Error(`HTTP ${res.status}`);
					const data = await res.json();
					if (!data || data.result !== 'success' || !Array.isArray(data.data)) {
						throw new Error("API returned no data");
					}
					raw = data.data;
				}
				const headerRow = raw[0] || {};
				const headers = Object.keys(headerRow);

				// ── Find the "API" column (for the URL) ──
				let apiColKey = null;
				for (const h of headers) {
					const lh = h.toLowerCase().trim();
					if (lh === 'api' || lh.includes('api')) {
						apiColKey = h;
						break;
					}
				}

				// ── Find the "password" column ──
				let pwColKey = null;
				for (const h of headers) {
					const lh = h.toLowerCase().trim();
					if (lh === 'password' || lh.includes('password') || lh.includes('pass') || lh.includes('pw')) {
						pwColKey = h;
						break;
					}
				}

				// ── Read API URL from row 2 of the API column ──
				if (apiColKey) {
					const apiUrlValue = String((raw[1] || {})[apiColKey] || '').trim();
					if (apiUrlValue.startsWith('http')) {
						detectedApiUrl = apiUrlValue;
						safeSetItem("vocabMaster_ApiUrl", detectedApiUrl);
					}
				}

				// ── Read password from row 3 of the password column ──
				let newPassword = "";
				if (pwColKey) {
					// Try row 3 first (raw[2])
					newPassword = String((raw[2] || {})[pwColKey] || '').trim();
					// Fallback: row 2 (raw[1]) if row 3 empty
					if (!newPassword) {
						newPassword = String((raw[1] || {})[pwColKey] || '').trim();
					}
				}

				// Fallback: default password if nothing found
				if (!newPassword) {
					newPassword = "012891556";
				}

				dynamicPassword = newPassword;
				safeSetItem("vocabMaster_Password", dynamicPassword);

				console.log('🔑 Loaded from sheet:', {
					apiColumn: apiColKey,
					passwordColumn: pwColKey,
					apiUrl: detectedApiUrl.substring(0, 50) + '...',
					password: dynamicPassword
				});

				return true;
			} catch (e) {
				console.error('❌ loadApiAndPasswordFromSheet failed:', e);
				return false;
			}
		}

				// ---- RETRY TOAST (kept for other operations like add/update) ----
				let retryToastElement = null;
				let retryResolve = null;
				let __isRetry = false; // still used for add/update operations

				function showRetryToast(message, retryFn) {
					// Remove any existing retry toast
					if (retryToastElement) {
						retryToastElement.remove();
						retryToastElement = null;
					}
					if (retryResolve) {
						retryResolve = null;
					}

					const toast = document.createElement("div");
					toast.className = "copy-toast clickable";
					toast.style.display = "block";
					// Short message: "retry Tap ⟳" (removed "/Update" and long error text)
					toast.innerHTML = `
							<span>${message}</span>
							<span class="retry-icon" title="Retry">⟳</span>
						`;
					document.body.appendChild(toast);
					retryToastElement = toast;

					const retryIcon = toast.querySelector(".retry-icon");
					retryIcon.addEventListener("click", async function(e) {
						e.stopPropagation();
						toast.style.opacity = "0.6";
						toast.style.pointerEvents = "none";
						toast.querySelector("span").innerHTML = "⏳ Retrying...";

						// Set flag to suppress pickRandom during retry
						__isRetry = true;

						try {
							const result = await retryFn();
							// Success
							toast.remove();
							retryToastElement = null;
							showToast("✅ Retry successful!");
							if (retryResolve) {
								retryResolve(result);
								retryResolve = null;
							}
						} catch (err) {
							// Failed again
							toast.style.opacity = "1";
							toast.style.pointerEvents = "auto";
							toast.querySelector("span").innerHTML = `⚠️ retry failed. Tap ⟳ to retry`;
						} finally {
							__isRetry = false;
						}
					});

					// Also allow clicking on the toast background to retry
					toast.addEventListener("click", function(e) {
						if (e.target === toast || e.target === toast.querySelector("span")) {
							retryIcon.click();
						}
					});

					// Return a promise that resolves on success
					return new Promise((resolve, reject) => {
						retryResolve = resolve;
						// If the user manually closes? Not needed – keep until success.
					});
				}
		function setMarqueeTitle(el, text) {
			if (!el) return;
			const wrapper = el.closest('.drag-title-wrapper') || el.closest('.drag-handle');
			if (!wrapper) return;
			const label = (text || '').trim();
			if (!label) return;

			el._marqueeText = label;
			el.title = label;

			const updateMarquee = () => {
				if (el._marqueeText !== label) return;
				const clip = el.closest('.drag-title-clip');
				const clipW = clip && clip.clientWidth > 0 ? clip.clientWidth : (wrapper.clientWidth > 50 ? wrapper.clientWidth - 50 : 0);
				if (clipW === 0) {
					setTimeout(updateMarquee, 150);
					return;
				}

				el.innerHTML = `<span>${label}</span>`;
				el.style.animation = 'none';
				const textWidth = el.scrollWidth;
				const needsScroll = textWidth > (clipW - 4);

				if (!needsScroll) {
					el.innerHTML = `<span>${label}</span>`;
					el.style.animation = 'none';
					return;
				}

				const full = label + '\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0📌\u00A0';
				el.innerHTML = `<span style="display:inline-block">${full}</span><span style="display:inline-block">${full}</span>`;
				el.style.animation = 'none';
				void el.offsetWidth;

				const partW = el.firstElementChild ? el.firstElementChild.offsetWidth : (el.scrollWidth / 2);
				const duration = Math.max(10, Math.round(partW / 28));
				el.style.animation = `marquee-scroll ${duration}s linear infinite`;
			};

			requestAnimationFrame(updateMarquee);

			if (document.fonts && document.fonts.ready) {
				document.fonts.ready.then(() => {
					if (el._marqueeText === label) {
						requestAnimationFrame(updateMarquee);
					}
				}).catch(() => {});
			}
		}

		if (!window._marqueeResizeBound) {
			window._marqueeResizeBound = true;
			window.addEventListener('resize', () => {
				const span = document.getElementById('studioTitleSpan');
				if (span && span._marqueeText) {
					setMarqueeTitle(span, span._marqueeText);
				}
			});
		}
				function showToast(e) {
					let t = document.querySelector(".copy-toast:not(.clickable)");
					if (!t) {
						t = document.createElement("div");
						t.className = "copy-toast";
						document.body.appendChild(t);
					}
					t.innerText = e;
					t.style.display = "block";
					t.style.opacity = "1";
					t.style.pointerEvents = "none";
					clearTimeout(t._timer);
					t._timer = setTimeout(() => { t.style.display = "none"; }, 3000);
				}

				async function copyTextDirectly(e, t) {
					try { return await navigator.clipboard.writeText(e), showToast(
							`📋 Copied ${t}: ${e.substring(0,30)}${e.length>30?"...":""}`), !0 } catch (n) { const o =
							document.createElement("textarea");
						return o.value = e, document.body.appendChild(o), o.select(),
							document.execCommand("copy"), document.body.removeChild(o), showToast(
								`📋 Copied ${t}: ${e.substring(0,30)}${e.length>30?"...":""}`), !0 }
				}

				function initCopyPopup() {
		copyPopup = document.getElementById("copyPopup"), copyBtn = document.getElementById("copyActionBtn"),
			popupMessageSpan = document.getElementById("popupMessage"), copyBtn.addEventListener("click", (function(e) {
				e.stopPropagation(), pendingCopyText && navigator.clipboard.writeText(pendingCopyText).then((() => { showToast(
							"Copied ✔"), copyPopup.style.display = "none", copyLocked = !1,
						pendingCopyText = "", popupMessageSpan.innerText = "📋 Ready to copy",
						copyBtn.innerText = "Copy" })).catch((() => { const e = document
						.createElement("textarea");
					e.value = pendingCopyText, document.body.appendChild(e), e.select(), document
						.execCommand("copy"), document.body.removeChild(e), showToast("Copied ✔"),
						copyPopup.style.display = "none", copyLocked = !1, pendingCopyText = "",
						popupMessageSpan.innerText = "📋 Ready to copy", copyBtn.innerText = "Copy" }))
			}))
	}

				function showCopyPopupWithButton(e, t) {
					copyLocked || (copyLocked = !0, pendingCopyText = e, popupMessageSpan.innerText = `📋 Copy ${t}`,
						copyBtn.innerText = "Copy", copyPopup.style.display = "flex", copyTimer && clearTimeout(copyTimer),
						copyTimer = setTimeout((() => { copyPopup && "flex" === copyPopup.style.display && (copyPopup.style
								.display = "none", copyLocked = !1, pendingCopyText = "",
								popupMessageSpan.innerText = "📋 Ready to copy", copyBtn.innerText = "Copy") }), 2000));
					if (isIOS) {
						setTimeout(() => {
							const outsideHandler = function(ev) {
								if (!copyPopup) return;
								if (copyPopup.style.display === 'flex') {
									const target = ev.target;
									if (target && !copyPopup.contains(target)) {
										copyPopup.style.display = 'none';
										copyLocked = false;
										pendingCopyText = '';
										popupMessageSpan.innerText = '📋 Ready to copy';
										copyBtn.innerText = 'Copy';
										if (copyTimer) clearTimeout(copyTimer);
										document.removeEventListener('touchstart', outsideHandler);
										document.removeEventListener('mousedown', outsideHandler);
									}
								}
							};
							document.addEventListener('touchstart', outsideHandler, { passive: true });
							document.addEventListener('mousedown', outsideHandler);
							copyPopup._outsideHandler = outsideHandler;
							const superTimer = copyTimer;
							copyTimer = setTimeout(() => {
								if (copyPopup && copyPopup.style.display === 'flex') {
									copyPopup.style.display = 'none';
									copyLocked = false;
									pendingCopyText = '';
									popupMessageSpan.innerText = '📋 Ready to copy';
									copyBtn.innerText = 'Copy';
								}
								document.removeEventListener('touchstart', outsideHandler);
								document.removeEventListener('mousedown', outsideHandler);
							}, 3200);
							if (superTimer) clearTimeout(superTimer);
						}, 50);
					}
				}

				function showPasswordModal(e) { if (e) e(!0);
					else if (e) e(!1); }

				function isEditEnabled() { return editUnlocked }

				function updateEditButtonsState() {
					const e = document.querySelectorAll(".edit-side-icon"),
						t = document.querySelectorAll(".sheet-row-icon"),
						n = "disabled";
					editUnlocked ? (e.forEach((e => e.classList.remove(n))), t.forEach((e => e.classList.remove(n)))) : (e.forEach((
						e => e.classList.add(n))), t.forEach((e => e.classList.add(n))))
				}
				let userSetChineseFontSize = 42,
					userSetKhmerFontSize = 42,
					userSetPinyinFontSize = 55,
					userSetBottomFontSize = 55,
					currentSheetId = typeof DEFAULT_SHEET_ID !== "undefined" && DEFAULT_SHEET_ID ? DEFAULT_SHEET_ID : "1DDDP-Xjtb5kzTM_3HZxcoxtX4fGUtZJ2ARn1qaj5uMo",
					currentSheetUrl = `https://docs.google.com/spreadsheets/d/${currentSheetId}`,
					detectedApiUrl = "https://script.google.com/macros/s/AKfycbxBRklaEG7Pkv7okVoC-HZzcuIXW9jBXaO99EIVZZOjExIeTg-0nNmEEZiCC0eeIh3v/exec",
					vocabularyData = [],
					vocabList = [],
					history = [],
					historyIndex = -1,
					sidebarIndices = [],
					sidebarFocusIdx = 0,
					autoActive = !1,
					autoTimer = null,
					sidebarVisible = !1,
					appMode = "random",
					normalCurrentIdx = 0,
					normalCurrentPage = 0,
					// ---- GROUP FILTER VARIABLES ----
					groupFilter = "__ALL__",
					groupMap = new Map(),
					filteredIndices = [],
					filteredList = [];
				const ITEMS_PER_PAGE = 40;

				// ---- Pending deletions set for optimistic search removal ----
				const pendingDeletions = new Set();

				// ---- SOFT DELETE globals ----
				const softDeletedIndices = new Set(); // indices of soft-deleted items
				let softDeletedData = new Map(); // idx -> {khmer, chinese, sheetRow} backup

				// ---- Delete lock to prevent concurrent deletions ----
				let isDeleting = false;
				let __writeInProgress = false;
				let __writeInProgressUntil = 0;   // safety timeout (ms since epoch)
				let __activeWriteCount = 0;
				let __writeUnlockTimer = null;
				window.__lastSelfWriteTime = 0;
				// ===== MOBILE & DESKTOP AUDIO ENGINE =====
				let currentAudio = null;
				let speechQueue = [];
				let isProcessingQueue = false;
				let mobileAudioCtx = null;
				let activeWebAudioSource = null;
				let sharedEdgeAudio = null;
				let isMobileAudioUnlocked = false;

				function getMobileAudioContext() {
					if (!mobileAudioCtx || mobileAudioCtx.state === 'closed') {
						const AudioCtx = window.AudioContext || window.webkitAudioContext;
						if (AudioCtx) {
							mobileAudioCtx = new AudioCtx();
						}
					}
					if (mobileAudioCtx && mobileAudioCtx.state !== 'running') {
						mobileAudioCtx.resume().catch(() => {});
					}
					return mobileAudioCtx;
				}

				function getSharedEdgeAudio() {
					if (!sharedEdgeAudio) {
						sharedEdgeAudio = document.getElementById("sharedEdgeAudio");
						if (!sharedEdgeAudio) {
							sharedEdgeAudio = document.createElement("audio");
							sharedEdgeAudio.id = "sharedEdgeAudio";
							sharedEdgeAudio.setAttribute("playsinline", "true");
							sharedEdgeAudio.setAttribute("webkit-playsinline", "true");
							sharedEdgeAudio.preload = "auto";
							sharedEdgeAudio.style.display = "none";
							document.body.appendChild(sharedEdgeAudio);
						}
					}
					return sharedEdgeAudio;
				}

				function unlockMobileAudio() {
					try {
						const ctx = getMobileAudioContext();
						if (ctx) {
							if (ctx.state !== "running") {
								ctx.resume().catch(() => {});
							}
							if (!ctx.__primed) {
								const buf = ctx.createBuffer(1, 1, 22050);
								const src = ctx.createBufferSource();
								src.buffer = buf;
								src.connect(ctx.destination);
								src.start(0);
								ctx.__primed = true;
							}
						}
					} catch (_) {}

					try {
						const el = getSharedEdgeAudio();
						if (el && !isMobileAudioUnlocked && !el._isActivelyPlaying) {
							if (el.paused || el.error) {
								el.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
								const p = el.play();
								if (p && typeof p.then === "function") {
									p.then(() => {
										if (!el._isActivelyPlaying) el.pause();
										isMobileAudioUnlocked = true;
									}).catch(() => {});
								} else {
									isMobileAudioUnlocked = true;
								}
							}
						}
					} catch (_) {}
				}

				window.unlockMobileAudio = unlockMobileAudio;

				// Global gesture capture listeners to prime audio on first user touch/click
				["touchstart", "touchend", "pointerdown", "mousedown", "click", "keydown"].forEach((evt) => {
					window.addEventListener(evt, unlockMobileAudio, { capture: true, passive: true });
					document.addEventListener(evt, unlockMobileAudio, { capture: true, passive: true });
				});

				// Robust background/app-switch resume listeners for mobile browsers (iOS Safari & Android Chrome)
				["visibilitychange", "pageshow", "focus"].forEach((evt) => {
					window.addEventListener(evt, () => {
						if (!document.hidden || evt === "pageshow" || evt === "focus") {
							try {
								if (mobileAudioCtx) {
									if (mobileAudioCtx.state === "closed") {
										const AudioCtx = window.AudioContext || window.webkitAudioContext;
										if (AudioCtx) mobileAudioCtx = new AudioCtx();
									}
									if (mobileAudioCtx && mobileAudioCtx.state !== "running") {
										mobileAudioCtx.resume().catch(() => {});
									}
								}
								unlockMobileAudio();
							} catch (_) {}
						}
					});
				});

				// ---- Speech cancellation token ----
				let _speechCancelToken = null;

				function _killAudioOnly() {
					if (activeWebAudioSource) {
						try { activeWebAudioSource.stop(); } catch (_) {}
						activeWebAudioSource = null;
					}
					if (sharedEdgeAudio) {
						try { sharedEdgeAudio.pause(); sharedEdgeAudio.currentTime = 0; } catch (_) {}
					}
					if (currentAudio) {
						try { currentAudio.pause(); } catch (_) {}
						try { currentAudio.src = ""; } catch (_) {}
						currentAudio = null;
					}
					speechQueue = [];
					isProcessingQueue = false;
				}

				// override killAllSpeech to also cancel the speech token
				const origKillAllSpeech = window.killAllSpeech || function() {
					_killAudioOnly();
				};

				window.killAllSpeech = function() {
					if (_speechCancelToken) {
						_speechCancelToken.cancelled = true;
						_speechCancelToken = null;
					}
					origKillAllSpeech();
				};

				const killAllSpeech = window.killAllSpeech;

				// ---- FIXED speakAutoSequence with cancellation token & parallel prefetch ----
				async function speakAutoSequence(chinese, khmer) {
					if (typeof unlockMobileAudio === "function") unlockMobileAudio();
					// Guard: if no text, just return
					if (!chinese && !khmer) return;

					// Cancel any previous speech
					if (_speechCancelToken) {
						_speechCancelToken.cancelled = true;
					}
					// Create a new token for this speech
					const token = { cancelled: false };
					_speechCancelToken = token;

					// Kill current audio without cancelling our new token
					_killAudioOnly();

					// If auto is active, clear any pending timer
					if (autoTimer) {
						clearTimeout(autoTimer);
						autoTimer = null;
					}

					const zhReps = parseInt(document.getElementById('zhReps').value) || 1;
					const kmReps = parseInt(document.getElementById('kmReps').value) || 1;
					const zhVoice = document.getElementById('zhVoiceSelect').value;
					const kmVoice = document.getElementById('kmVoiceSelect').value;
					const rateSlider = document.getElementById('zhRateSlider');
					let rate = rateSlider ? parseInt(rateSlider.value) : 0;
					let rateStr = rate === 0 ? '0%' : (rate > 0 ? '+' + rate + '%' : rate + '%');
					const kmRateSlider = document.getElementById('kmRateSlider');
					let kmRate = kmRateSlider ? parseInt(kmRateSlider.value) : 0;
					let kmRateStr = kmRate === 0 ? '0%' : (kmRate > 0 ? '+' + kmRate + '%' : kmRate + '%');
					const order = getSpeechOrder();

					// Prefetch the second language immediately in parallel so it plays with 0ms wait
					if (typeof prefetchTtsAudio === 'function') {
						if (order === 'zh_first') {
							if (kmReps > 0 && khmer && khmer.trim()) {
								prefetchTtsAudio(khmer, kmVoice, kmRateStr);
							}
						} else {
							if (zhReps > 0 && chinese && chinese.trim()) {
								prefetchTtsAudio(chinese, zhVoice, rateStr);
							}
						}
					}

					const speakZh = async () => {
						if (zhReps > 0 && chinese && chinese.trim()) {
							for (let i = 0; i < zhReps; i++) {
								if (token.cancelled) break;
								try {
									await callEdgeTTS(chinese, zhVoice, rateStr, token);
								} catch (e) {
									if (!token.cancelled) console.warn('TTS error:', e);
								}
								if (token.cancelled) break;
								if (i < zhReps - 1) {
									await new Promise(resolve => setTimeout(resolve, 40));
								}
							}
						}
					};

					const speakKm = async () => {
						if (kmReps > 0 && khmer && khmer.trim()) {
							for (let i = 0; i < kmReps; i++) {
								if (token.cancelled) break;
								try {
									await callEdgeTTS(khmer, kmVoice, kmRateStr, token);
								} catch (e) {
									if (!token.cancelled) console.warn('TTS error:', e);
								}
								if (token.cancelled) break;
								if (i < kmReps - 1) {
									await new Promise(resolve => setTimeout(resolve, 40));
								}
							}
						}
					};

					try {
						if (order === 'zh_first') {
							await speakZh();
							if (token.cancelled) return;
							await speakKm();
						} else {
							await speakKm();
							if (token.cancelled) return;
							await speakZh();
						}
					} catch (e) {
						console.warn('Speech sequence error:', e);
					}

					if (token.cancelled) return;
					if (autoActive) startAutoCycle();
				}

				// -------- end of fixed speakAutoSequence ---------

				function openSheetToKhmerColumn(e) {
					if (!currentSheetUrl) { showToast("❌ No sheet loaded"); return }
					const t = currentSheetUrl + "/edit#gid=0&range=D" + e;
					window.open(t, "_blank"), showToast(`📂 Opening Khmer cell D${e}`)
				}

				function openSheetAndActivateCell(e) {
					if (!editUnlocked) return void showPasswordModal((t => { t && openSheetAndActivateCell(e) }));
					if (!currentSheetId) return void showToast("❌ No sheet loaded");
					openSheetToKhmerColumn(e)
				}

				  const _fileNameApiCache = new Map();   // ← in-memory cache

				async function autoUpdateSheetTitle(sheetId) {
					const id = sheetId || currentSheetId;
					if (!id) return null;
					try {
						const localResp = await fetch(`/api/sheet-name?id=${encodeURIComponent(id)}&_t=${Date.now()}`);
						if (localResp.ok) {
							const localData = await localResp.json();
							if (localData && localData.result === "success" && localData.fileName) {
								const liveName = String(localData.fileName).trim();
								if (liveName && !liveName.startsWith('http://') && !liveName.startsWith('https://') &&
									!liveName.includes('/') && !liveName.includes('docs.google.com')) {
									_fileNameApiCache.set(id, liveName);
									safeSetItem('sheetName_' + id, liveName);
									const titleEl = document.getElementById("studioTitleSpan");
									if (titleEl && titleEl._marqueeText !== liveName) {
										setMarqueeTitle(titleEl, liveName);
									}
									return liveName;
								}
							}
						}
					} catch (e) {
						console.warn('/api/sheet-name fetch error:', e);
					}
					return null;
				}

				async function getFileNameFromApi(sheetId = null) {
					const id = sheetId || currentSheetId;
					if (!id) return null;

					// 1. Try server-side live lookup first
					const live = await autoUpdateSheetTitle(id);
					if (live) return live;

					// 2. Return cached result if already fetched
					if (_fileNameApiCache.has(id)) {
						return _fileNameApiCache.get(id);
					}
					const stored = safeGetItem('sheetName_' + id, '');
					if (stored && !stored.startsWith('http')) {
						return stored;
					}

					// 3. Fallback to Google Apps Script
					if (detectedApiUrl) {
						try {
							const e = await fetch(detectedApiUrl, {
								method: "POST",
								headers: { "Content-Type": "text/plain" },
								body: JSON.stringify({ action: "getFileName", sheetId: id, sheetName: "Sheet1" })
							});
							if (e.ok) {
								const t = await e.json();
								if (t.result === "success" && t.fileName) {
									if (!t.fileName.startsWith('http://') && !t.fileName.startsWith('https://') &&
										!t.fileName.includes('/') && !t.fileName.includes('docs.google.com')) {
										_fileNameApiCache.set(id, t.fileName);
										safeSetItem('sheetName_' + id, t.fileName);
										const titleEl = document.getElementById("studioTitleSpan");
										if (titleEl && titleEl._marqueeText !== t.fileName) {
											setMarqueeTitle(titleEl, t.fileName);
										}
										return t.fileName;
									}
								}
							}
						} catch (e) {
							console.warn("getFileName error:", e);
						}
					}

					// 4. Fallback to DEFAULT_SHEET_NAME if default sheet
					if ((id === DEFAULT_SHEET_ID || id === "1DDDP-Xjtb5kzTM_3HZxcoxtX4fGUtZJ2ARn1qaj5uMo") &&
						typeof DEFAULT_SHEET_NAME !== "undefined" && DEFAULT_SHEET_NAME) {
						return DEFAULT_SHEET_NAME;
					}

					return null;
				}

				let lastSheetDataHash = '';

				function computeSheetHash(data) {
					let str = JSON.stringify(data);
					let hash = 0;
					for (let i = 0; i < str.length; i++) {
						const c = str.charCodeAt(i);
						hash = ((hash << 5) - hash) + c;
						hash |= 0;
					}
					return hash.toString();
				}

				// ---- BUILD GROUP MAP ----
			   function buildGroupMap() {
			groupMap.clear();
			vocabList.forEach((item, idx) => {
				const g = item.group || 'Uncategorized';
				if (!groupMap.has(g)) groupMap.set(g, []);
				groupMap.get(g).push(idx);
			});
			// Sort groups alphabetically
			const sortedKeys = Array.from(groupMap.keys()).sort();
			const newMap = new Map();
			sortedKeys.forEach(k => newMap.set(k, groupMap.get(k)));
			groupMap = newMap;
			// ✅ No longer saved to localStorage — it's rebuilt from vocabList on every load.
		}

				// ---- APPLY FILTER ----
				// ---- APPLY FILTER ----
				// ---- APPLY FILTER ----
				

				// ---- REBUILD FILTERED SIDEBAR INDICES ----
				// ---- REBUILD FILTERED SIDEBAR INDICES ----
				function rebuildFilteredSidebarIndices() {
					if (filteredList.length === 0) {
						sidebarIndices = [];
						return;
					}
					// Build sidebarIndices from filteredList
					// For sequential mode, use pagination
					if (appMode === 'sequential' || appMode === 'normal') {
						const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx) && !pendingDeletions.has(idx));
						if (filtered.length === 0) {
							sidebarIndices = [];
							return;
						}
						// Ensure normalCurrentIdx is in filtered
						if (!filtered.includes(normalCurrentIdx)) {
							normalCurrentIdx = filtered[0];
						}
						const pos = filtered.indexOf(normalCurrentIdx);
						if (pos !== -1) {
							normalCurrentPage = Math.floor(pos / 40);
						}
						const totalPages = Math.max(1, Math.ceil(filtered.length / 40));
						if (normalCurrentPage >= totalPages) normalCurrentPage = totalPages - 1;
						if (normalCurrentPage < 0) normalCurrentPage = 0;

						const start = normalCurrentPage * 40;
						const end = Math.min(start + 40, filtered.length);
						sidebarIndices = filtered.slice(start, end);
						sidebarFocusIdx = sidebarIndices.indexOf(normalCurrentIdx);
						if (sidebarFocusIdx === -1) sidebarFocusIdx = 0;
					 } else {
						// Random mode: show all filtered items
						sidebarIndices = dedupeIndices(filteredList.slice());
						// Ensure current index is valid
						if (sidebarIndices.length > 0 && !sidebarIndices.includes(normalCurrentIdx)) {
							normalCurrentIdx = sidebarIndices[0];
							sidebarFocusIdx = 0;
						}
						// If we have too many, limit to first 50 for performance
						if (sidebarIndices.length > 50) {
							// Keep current index and surrounding items
							const currentPos = sidebarIndices.indexOf(normalCurrentIdx);
							if (currentPos !== -1) {
								const start = Math.max(0, currentPos - 20);
								const end = Math.min(sidebarIndices.length, currentPos + 30);
								sidebarIndices = sidebarIndices.slice(start, end);
								sidebarFocusIdx = Math.min(20, sidebarIndices.indexOf(normalCurrentIdx));
								if (sidebarFocusIdx === -1) sidebarFocusIdx = 0;
							}
						}
					}
				}

				// ---- UPDATE GROUP BADGE ----
				// ---- UPDATE GROUP BADGE ----
				function updateGroupBadge() {
					const badge = document.getElementById('groupBadge');
					if (badge) {
						if (groupFilter === '__ALL__' || groupFilter === 'Uncategorized') {
							badge.textContent = 'All';
							badge.style.background = '#3b82f6';
						} else {
							badge.textContent = groupFilter;
							badge.style.background = '#8b5cf6';
						}
					}

					// Update group filter select
					const select = document.getElementById('groupFilterSelect');
					if (select) {
						select.value = groupFilter;
					}
				}

				// ---- UPDATE FILTER SELECT ----
			   function updateFilterSelect() {
			const select = document.getElementById('groupFilterSelect');
			if (!select) return;
			
			// Clear existing options (keep only "All")
			const currentVal = select.value;
			select.innerHTML = `<option value="__ALL__">📂 All</option>`;
			
			// Add group options (skip "Uncategorized")
			const keys = Array.from(groupMap.keys()).sort();
			keys.forEach(g => {
				if (g === 'Uncategorized') return;
				const count = groupMap.get(g).length;
				const opt = document.createElement('option');
				opt.value = g;
				opt.textContent = `${g} (${count})`;
				select.appendChild(opt);
			});
			
			// Restore selection
			if (currentVal !== '__ALL__' && groupMap.has(currentVal)) {
				select.value = currentVal;
			} else {
				select.value = groupFilter;
			}
		}

				function reattachGroupFilterListener() {
					const groupSelect = document.getElementById('groupFilterSelect');
					if (groupSelect) {
						// Remove any existing listeners by cloning and replacing
						const newSelect = groupSelect.cloneNode(true);
						groupSelect.parentNode.replaceChild(newSelect, groupSelect);
						// Set the value to current groupFilter
						newSelect.value = groupFilter;
						// Add the event listener
						newSelect.onchange = function() {
							setGroupFilter(this.value);
						};
						// Make sure options are correct
						updateFilterSelect();
					}
				}

				// ---- APPLY FILTER ----
				function applyGroupFilter() {
					  if (groupFilter !== '__ALL__' && !groupMap.has(groupFilter)) {
				groupFilter = '__ALL__';
				safeSetItem('groupFilter', groupFilter);
			}
			// --- end fix ---

			if (groupFilter === '__ALL__') {
				filteredList = vocabList.map((_, idx) => idx);
			} else {
				filteredList = groupMap.get(groupFilter) || [];
			}
					// Also update filteredIndices for compatibility
					filteredIndices = filteredList;
					// Rebuild sidebar indices based on filter
					rebuildFilteredSidebarIndices();
					// Update UI
					renderSidebarUI();
					updateDisplay();
					updateGroupBadge();
					updateFilterSelect();
					updateStatusBar();

					// Re-attach group filter listener
					reattachGroupFilterListener();
				}

				// ---- UPDATE STATUS BAR ----
				function updateStatusBar() {
					const wordCount = document.getElementById('wordCount');
					const groupCount = document.getElementById('groupCount');
					if (wordCount) wordCount.textContent = `${filteredList.length} words`;
					if (groupCount) groupCount.textContent = `${groupMap.size} groups`;
				}

				// ---- APPLY GROUP FILTER AND RE-RENDER ----
				function setGroupFilter(group) {
					groupFilter = group;
					applyGroupFilter();
					// Save filter preference
					safeSetItem('groupFilter', group);
					showToast(group === '__ALL__' ? '📂 Showing all groups' : `📂 Filter: ${group}`);
				}

				

			   async function loadSheetData(forceReload = false) {
			if (!forceReload && vocabList.length > 0) return;
			if (!currentSheetId) return void showToast("❌ Please enter a Google Sheet URL");

			// ⚡ CHECK CACHE — Use any local cache when forceReload=false (no 5-min expiration on reopen!)
			const cacheKey = 'fastVocabCache_' + currentSheetId;
			const cacheTimeKey = 'fastVocabCacheTime_' + currentSheetId;
			const now = Date.now();

			if (!forceReload) {
				let cached = null;
				try {
					const rawCompressed = safeGetItem("vocabMaster_List_Compressed", null) || safeGetItem(cacheKey, null);
					if (rawCompressed) {
						const parsed = JSON.parse(rawCompressed);
						if (Array.isArray(parsed) && parsed.length > 0) cached = parsed;
					}
				} catch (e) {}

				if (!cached) {
					try {
						const idbData = await loadVocabListFromIndexedDB();
						if (Array.isArray(idbData) && idbData.length > 0) cached = idbData;
					} catch (e) {}
				}

				if (cached && cached.length > 0) {
					console.log('⚡ Loaded from local cache:', cached.length, 'words');
					vocabList = decompressVocabList(cached);
					vocabularyData = vocabList;
					editUnlocked = true;
					updateEditButtonsState();
					buildFirstCharCache();
					buildGroupMap();
					const savedFilter = safeGetItem('groupFilter', '__ALL__');
					groupFilter = (savedFilter && groupMap.has(savedFilter)) ? savedFilter : '__ALL__';
					applyGroupFilter();
					if (filteredList.length > 0) {
						if (appMode === 'random') {
							const idx = filteredList[Math.floor(Math.random() * filteredList.length)];
							if (idx !== undefined) {
								history = [idx];
								historyIndex = 0;
								renderRandomSidebar(idx);
							}
						} else {
							normalCurrentIdx = 0;
							normalCurrentPage = 0;
							renderNormalSidebar();
						}
					} else {
						renderSidebarUI();
						updateChineseDisplay("");
						document.getElementById("khmerWord").innerText = "";
					}
					updateRecycleBinBadge();
					updateStatusBar();
					return;
				}
			}

			// ⚡ CACHE MISS — fetch from our own Apps Script getAll endpoint
			console.log('🌐 Cache miss — fetching from Apps Script getAll...');
			try {
				const t = await fetch(detectedApiUrl, {
					method: 'POST',
					headers: { 'Content-Type': 'text/plain' },
					body: JSON.stringify({
						action: 'getAll',
						sheetId: currentSheetId,
						sheetName: 'Sheet1'
					})
				});
				if (!t.ok) throw new Error(`HTTP ${t.status}`);
				const resp = await t.json();
				if (!resp || resp.result !== 'success' || !Array.isArray(resp.data)) {
					throw new Error("getAll returned no data");
				}
				// ⚡ Convert the header+rows format to the {khmer, chinese, group} shape
				const raw = resp.data;
				if (raw.length === 0) throw new Error("No data found in sheet");
				const headerRow = raw[0] || {};
				const headers = Object.keys(headerRow);
				// Find the column keys we care about
				let khmerKey = '', chineseKey = '', groupKey = '';
				headers.forEach(h => {
					const lower = h.toLowerCase();
					if (lower.includes('khmer') || lower.includes('km') || lower.includes('ភាសា')) khmerKey = h;
					if (lower.includes('chinese') || lower.includes('zh') || lower.includes('中文')) chineseKey = h;
					if (lower.includes('group') || lower.includes('ក្រុម')) groupKey = h;
				});
				const s = [];
				for (let i = 1; i < raw.length; i++) {
					const row = raw[i];
					const khmer = khmerKey ? String(row[khmerKey] || '').trim() : '';
					const chinese = chineseKey ? String(row[chineseKey] || '').trim() : '';
					const grp = groupKey ? String(row[groupKey] || '').trim() : '';
					if (khmer || chinese) {
						s.push({
							khmer: khmer,
							chinese: chinese,
							sheetRow: i + 1,   // row 1 = header, row 2 = first data
							group: grp || 'Uncategorized'
						});
					}
				}
				vocabList = s;
				vocabularyData = vocabList;
				editUnlocked = true;
				updateEditButtonsState();
				// ⚡ Extract API URL and password directly from already-fetched raw rows (0 extra network calls!)
				await loadApiAndPasswordFromSheet(raw);
				if (currentSheetId) {
					safeSetItem("vocabMaster_SheetId", currentSheetId);
				}
				softDeletedIndices.clear();
				softDeletedData.clear();
				buildFirstCharCache();
				buildGroupMap();
				const savedFilter = safeGetItem('groupFilter', '__ALL__');
				if (savedFilter && groupMap.has(savedFilter)) {
					groupFilter = savedFilter;
				} else {
					groupFilter = '__ALL__';
				}
				applyGroupFilter();
				if (filteredList.length > 0) {
					if (appMode === 'random') {
						const idx = filteredList[Math.floor(Math.random() * filteredList.length)];
						if (idx !== undefined) {
							history = [idx];
							historyIndex = 0;
							renderRandomSidebar(idx);
						}
					} else {
						normalCurrentIdx = 0;
						normalCurrentPage = 0;
						renderNormalSidebar();
					}
				} else {
					renderSidebarUI();
					updateChineseDisplay("");
					document.getElementById("khmerWord").innerText = "";
				}
				saveAllData(true);
				// ⚡ Fetch file name asynchronously in background without blocking UI
				getFileNameFromApi().then(sheetName => {
					const u = document.getElementById("studioTitleSpan");
					if (u && sheetName && sheetName.trim() &&
						!sheetName.startsWith('http') && !sheetName.includes('/')) {
						setMarqueeTitle(u, sheetName);
					}
				}).catch(() => {});
				try {
					if (typeof window.primeMmsCounterAfterLoad === 'function') {
						window.primeMmsCounterAfterLoad();
					} else if (typeof window.refreshMmsCounter === 'function') {
						window.refreshMmsCounter(true);
					}
				} catch (e) { console.warn('Counter refresh error:', e); }
				updateRecycleBinBadge();
				updateStatusBar();
				// ⚡ Record cache timestamp (vocabMaster_List_Compressed + IndexedDB are saved by saveAllData(true))
				try {
					safeRemoveItem(cacheKey); // Avoid storing duplicate full copy in localStorage
					safeSetItem(cacheTimeKey, String(now));
				} catch (cacheSaveErr) {}
				} catch (e) {
				console.error("Error loading sheet via getAll:", e);

				// ⚡ Retry once with the hard-coded API URL
				const API_URL = "https://script.google.com/macros/s/AKfycbxBRklaEG7Pkv7okVoC-HZzcuIXW9jBXaO99EIVZZOjExIeTg-0nNmEEZiCC0eeIh3v/exec";
				try {
					const retryRes = await fetch(API_URL, {
						method: 'POST',
						headers: { 'Content-Type': 'text/plain' },
						body: JSON.stringify({
							action: 'getAll',
							sheetId: currentSheetId,
							sheetName: 'Sheet1'
						})
					});
					const retryData = await retryRes.json();
					if (retryData.result === 'success' && Array.isArray(retryData.data)) {
						const raw = retryData.data;
						const headerRow = raw[0] || {};
						const headers = Object.keys(headerRow);
						let khmerKey = '', chineseKey = '', groupKey = '';
						headers.forEach(h => {
							const lower = h.toLowerCase();
							if (lower.includes('khmer') || lower.includes('km') || lower.includes('ភាសា')) khmerKey = h;
							if (lower.includes('chinese') || lower.includes('zh') || lower.includes('中文')) chineseKey = h;
							if (lower.includes('group') || lower.includes('ក្រុម')) groupKey = h;
						});
						const s = [];
						for (let i = 1; i < raw.length; i++) {
							const row = raw[i];
							const khmer   = khmerKey   ? String(row[khmerKey]   || '').trim() : '';
							const chinese = chineseKey ? String(row[chineseKey] || '').trim() : '';
							const grp     = groupKey   ? String(row[groupKey]   || '').trim() : '';
							if (khmer || chinese) {
								s.push({
									khmer: khmer,
									chinese: chinese,
									sheetRow: i + 1,
									group: grp || 'Uncategorized'
								});
							}
						}
						vocabList = s;
						vocabularyData = vocabList;
						buildGroupMap();
						applyGroupFilter();
						saveAllData();
						if (currentSheetId) safeSetItem("vocabMaster_SheetId", currentSheetId);
						console.log('✅ Loaded via API retry');
						try {
							if (typeof window.primeMmsCounterAfterLoad === 'function') {
								window.primeMmsCounterAfterLoad();
							} else if (typeof window.refreshMmsCounter === 'function') {
								window.refreshMmsCounter(true);
							}
						} catch (e) {}
						return;
					}
				} catch (retryErr) {
					console.error("API retry also failed:", retryErr);
				}

				// ⚡ Fallback: Fetch via backend /api/sheet-data or opensheet
				try {
					console.log('🌐 Fetching via /api/sheet-data fallback...');
					let rawData = null;
					try {
						const proxyRes = await fetch(`/api/sheet-data?id=${encodeURIComponent(currentSheetId)}`);
						if (proxyRes.ok) {
							const json = await proxyRes.json();
							if (Array.isArray(json) && json.length > 0) rawData = json;
						}
					} catch (pErr) {
						console.warn('/api/sheet-data proxy error:', pErr);
					}
					if (!rawData) {
						const openRes = await fetch(`https://opensheet.elk.sh/${encodeURIComponent(currentSheetId)}/Sheet1`);
						if (openRes.ok) {
							const json = await openRes.json();
							if (Array.isArray(json) && json.length > 0) rawData = json;
						}
					}
					if (Array.isArray(rawData) && rawData.length > 0) {
						const raw = rawData;
						const sample = raw[0] || {};
						const headers = Object.keys(sample);
						let khmerKey = '', chineseKey = '', groupKey = '';
						headers.forEach(h => {
							const lower = h.toLowerCase();
							if (lower.includes('khmer') || lower.includes('km') || lower.includes('ភាសា')) khmerKey = h;
							if (lower.includes('chinese') || lower.includes('zh') || lower.includes('中文')) chineseKey = h;
							if (lower.includes('group') || lower.includes('ក្រុម')) groupKey = h;
						});
						const firstKhmer = khmerKey ? String(sample[khmerKey] || '').trim() : '';
						const firstChinese = chineseKey ? String(sample[chineseKey] || '').trim() : '';
						const isHeader = (firstKhmer === 'ភាសាខ្មែរ' || firstKhmer.toLowerCase() === 'khmer') &&
										(firstChinese === '中文' || firstChinese.toLowerCase() === 'chinese');
						const startIdx = isHeader ? 1 : 0;
						const s = [];
						for (let i = startIdx; i < raw.length; i++) {
							const row = raw[i];
							const khmer = khmerKey ? String(row[khmerKey] || '').trim() : '';
							const chinese = chineseKey ? String(row[chineseKey] || '').trim() : '';
							const grp = groupKey ? String(row[groupKey] || '').trim() : '';
							if (khmer || chinese) {
								s.push({
									khmer: khmer,
									chinese: chinese,
									sheetRow: i + 1,
									group: grp || 'Uncategorized'
								});
							}
						}
						if (s.length > 0) {
							vocabList = s;
							vocabularyData = vocabList;
							editUnlocked = true;
							updateEditButtonsState();
							await loadApiAndPasswordFromSheet(raw);
							if (currentSheetId) safeSetItem("vocabMaster_SheetId", currentSheetId);
							softDeletedIndices.clear();
							softDeletedData.clear();
							buildFirstCharCache();
							buildGroupMap();
							const savedFilter = safeGetItem('groupFilter', '__ALL__');
							groupFilter = (savedFilter && groupMap.has(savedFilter)) ? savedFilter : '__ALL__';
							applyGroupFilter();
							if (filteredList.length > 0) {
								if (appMode === 'random') {
									const idx = filteredList[Math.floor(Math.random() * filteredList.length)];
									if (idx !== undefined) {
										history = [idx];
										historyIndex = 0;
										renderRandomSidebar(idx);
									}
								} else {
									normalCurrentIdx = 0;
									normalCurrentPage = 0;
									renderNormalSidebar();
								}
							} else {
								renderSidebarUI();
								updateChineseDisplay("");
								document.getElementById("khmerWord").innerText = "";
							}
							saveAllData(true);
							updateRecycleBinBadge();
							updateStatusBar();
							console.log('✅ Loaded via fallback sheet provider:', s.length, 'words');
							return;
						}
					}
				} catch (fallbackErr) {
					console.error("Fallback sheet provider failed:", fallbackErr);
				}

				showToast(`❌ Error: ${e.message}`);
			}
		}
				
				// ═══════════════════════════════════════════════════════════════════
		//  WRAPPER: Preserves current word position across reloads
		// ═══════════════════════════════════════════════════════════════════
		const _origLoadSheetData = loadSheetData;
		loadSheetData = async function (forceReload) {
			// ⚠️ STEP 1: Save current position BEFORE reload
			let savedKhmer = null;
			let savedChinese = null;
			let savedSheetRow = null;
			let savedAppMode = null;
			let savedIdx = null;

			try {
				if (sidebarIndices && sidebarIndices.length > 0 && sidebarFocusIdx >= 0
					&& sidebarFocusIdx < sidebarIndices.length) {
					savedIdx = sidebarIndices[sidebarFocusIdx];
					const currentWord = vocabList[savedIdx];
					if (currentWord) {
						savedKhmer = currentWord.khmer || '';
						savedChinese = currentWord.chinese || '';
						savedSheetRow = currentWord.sheetRow || null;
						savedAppMode = appMode;
						console.log('📍 Saved position before reload:', {
							khmer: savedKhmer,
							chinese: savedChinese,
							sheetRow: savedSheetRow
						});
					}
				}
			} catch (e) {
				console.warn('Could not save position:', e);
			}

			// ⚠️ STEP 2: Run the original load
			const result = await _origLoadSheetData(forceReload);

			// ⚠️ STEP 3: Restore position AFTER reload
			if (savedKhmer || savedChinese) {
				try {
					// Try to find the same word in the new vocabList
					let newIdx = -1;

					// Priority 1: Match by Khmer + Chinese
					if (savedKhmer && savedChinese) {
						newIdx = vocabList.findIndex(w =>
							(w.khmer || '') === savedKhmer &&
							(w.chinese || '') === savedChinese
						);
					}

					// Priority 2: Match by Khmer alone
					if (newIdx === -1 && savedKhmer) {
						newIdx = vocabList.findIndex(w => (w.khmer || '') === savedKhmer);
					}

					// Priority 3: Match by Chinese alone
					if (newIdx === -1 && savedChinese) {
						newIdx = vocabList.findIndex(w => (w.chinese || '') === savedChinese);
					}

					// Priority 4: Match by sheetRow (approximate)
					if (newIdx === -1 && savedSheetRow) {
						newIdx = vocabList.findIndex(w => w.sheetRow === savedSheetRow);
					}

					if (newIdx !== -1 && !softDeletedIndices.has(newIdx)) {
						console.log('📍 Restoring position to index:', newIdx);

						// Restore based on the app mode
						if (savedAppMode === 'sequential') {
							normalCurrentIdx = newIdx;
							// Calculate page
							const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx));
							const pos = filtered.indexOf(newIdx);
							if (pos !== -1) {
								normalCurrentPage = Math.floor(pos / 40);
							}
							renderNormalSidebar();
						} else {
							// Random mode — restore history
							history = [newIdx];
							historyIndex = 0;
							renderRandomSidebar(newIdx);
						}
						console.log('✅ Position restored');
					} else {
						console.log('⚠️ Could not find the same word — starting fresh');
					}
				} catch (e) {
					console.warn('Could not restore position:', e);
				}
			}

			return result;
		};

				  async function callApi(e, t) {
			if (!editUnlocked) return showPasswordModal((async n => { 
				if (n) await callApi(e, t); 
			})), false;
			
			if (!detectedApiUrl || !detectedApiUrl.startsWith("http")) {
				showToast("❌ No valid API URL found.");
				return false;
			}
			if (!currentSheetId) {
				showToast("❌ No sheet loaded");
				return false;
			}
			
			// ⚡ Set write lock so counter won't reload during our own write
			if (__writeUnlockTimer) {
				clearTimeout(__writeUnlockTimer);
				__writeUnlockTimer = null;
			}
			__activeWriteCount++;
			__writeInProgress = true;
			__writeInProgressUntil = Date.now() + 15000;
			window.__lastSelfWriteTime = Date.now();
			
			const n = { ...e, sheetId: currentSheetId, sheetName: "Sheet1" };
			
			try {
				console.log('📤 API Request:', n);
				
				const response = await fetch(detectedApiUrl, {
					method: "POST",
					headers: { "Content-Type": "text/plain" },
					body: JSON.stringify(n),
					redirect: "follow"
				});
				
				const text = await response.text();
				console.log('📥 API Response (first 500 chars):', text.substring(0, 500));
				
				let parsed = null;
				try {
					parsed = JSON.parse(text);
				} catch (parseErr) {
					console.error('❌ Response is not valid JSON');
					console.error('   Raw response:', text.substring(0, 500));
					showToast(`❌ ${t} failed: server returned HTML (check Apps Script deployment)`);
					throw new Error('Server returned non-JSON response');
				}
				
				if (parsed.result === "success" || parsed.result === "unknown") {
					showToast(`✅ ${t} successful`);
					return true;
				} else if (parsed.result === "error") {
					const errMsg = parsed.message || 'Unknown error';
					console.warn(`⚠️ ${t} returned error:`, parsed);
					if (errMsg.includes("does not exist") || errMsg.includes("Cannot delete header")) {
						showToast(`⚠️ ${t}: ${errMsg}`);
						return true;
					}
					showToast(`❌ ${t} failed: ${errMsg}`);
					throw new Error(errMsg);
				} else {
					console.warn('⚠️ Unexpected response:', parsed);
					showToast(`⚠️ ${t}: ${parsed.message || 'unexpected response'}`);
					return true;
				}
				
			} catch (err) {
				const errMsg = err.message || 'Network error';
				console.error(`❌ ${t} failed:`, errMsg);
				showToast(`❌ ${t} failed: ${errMsg}`);
				throw new Error(errMsg);
			} finally {
				// ⚡ Clear write lock after all active writes finish
				__activeWriteCount = Math.max(0, __activeWriteCount - 1);
				window.__lastSelfWriteTime = Date.now();
				window.__localStateVersion = (window.__localStateVersion || 0) + 1;
				if (__activeWriteCount === 0) {
					if (__writeUnlockTimer) clearTimeout(__writeUnlockTimer);
					__writeUnlockTimer = setTimeout(() => {
						__writeUnlockTimer = null;
						if (__activeWriteCount === 0) {
							__writeInProgress = false;
							__writeInProgressUntil = 0;
						}
					}, 3000);
				}
			}
		}

				async function addVocabToSheet(e, t, group = '') {
			if (!editUnlocked) {
				return new Promise((resolve, reject) => {
					showPasswordModal(async (n) => {
						if (n) {
							try { const res = await addVocabToSheet(e, t, group);
								resolve(res); } catch (err) { reject(err); }
						} else reject(new Error('Password required'));
					});
				});
			}
			if (!e && !t) { showToast("⚠️ Please enter Khmer or Chinese");
				throw new Error('Empty fields'); }
			return await callApi({ action: "add", vocab: e, chinese: t, group: group }, "ADD");
		}

				async function updateVocabByRow(e, t, n, group = '') {
			if (!editUnlocked) {
				return new Promise((resolve, reject) => {
					showPasswordModal(async (o) => {
						if (o) {
							try { const res = await updateVocabByRow(e, t, n, group);
								resolve(res); } catch (err) { reject(err); }
						} else reject(new Error('Password required'));
					});
				});
			}
			if (e === undefined || e < 1) { showToast("❌ Invalid row number");
				throw new Error('Invalid row'); }
			return await callApi({ action: "update", row: e - 1, vocab: t, chinese: n, group: group }, "UPDATE");
		}

				async function deleteVocabByRow(e) {
					if (!editUnlocked) {
						return new Promise((resolve, reject) => {
							showPasswordModal(async (t) => {
								if (t) {
									try { const res = await deleteVocabByRow(e);
										resolve(res); } catch (err) { reject(err); }
								} else reject(new Error('Password required'));
							});
						});
					}
					if (e === undefined || e < 1) { showToast("❌ Invalid row number");
						throw new Error('Invalid row'); }
					return await callApi({ action: "delete", row: e - 1 }, "DELETE");
				}


		// ===== DELETE MULTIPLE VOCAB - FIXED =====
		async function deleteMultipleVocab(rows) {
			if (!editUnlocked) {
				return new Promise((resolve, reject) => {
					showPasswordModal(async (n) => {
						if (n) {
							try { const res = await deleteMultipleVocab(rows);
								resolve(res); } catch (err) { reject(err); }
						} else reject(new Error('Password required'));
					});
				});
			}
			if (!rows || !Array.isArray(rows) || rows.length === 0) {
				showToast("❌ No rows to delete");
				throw new Error('No rows to delete');
			}
			
			// Convert to 0-based indices for the API
			const zeroBasedRows = rows.map(row => row - 1);
			
			console.log('📤 Deleting rows (1-based):', rows);
			console.log('📤 Deleting rows (0-based):', zeroBasedRows);
			
			return await callApi({ 
				action: "deleteMultiple", 
				rows: zeroBasedRows 
			}, "DELETE MULTIPLE");
		}
		// ===== END OF ADDED FUNCTION =====
				function scrollToSidebarItem() { setTimeout((() => { const e = document.querySelector(".vocab-item.active");
						e && e.scrollIntoView({ behavior: "smooth", block: "center" }) }), 100) }

				function showLoadVocabularyModal() {
					loadSheetHistory();
					const e = document.createElement("div");
					e.className = "modal-overlay", e.innerHTML =
						`<div class="file-source-card" onclick="event.stopPropagation()">
							<h3>📥 Load Vocabulary</h3>
							<div class="url-input-area">
								<div style="display:flex; gap:8px; align-items:center;">
									<div class="input-wrap" style="flex:1; position:relative;">
										<input type="text" id="sheetUrlInputModal" placeholder="Google Sheet URL or ID" value="" style="width:100%; padding:12px 40px 12px 16px; border-radius:32px; border:1px solid #cbd5e1; font-size:0.8rem; box-sizing:border-box; background:var(--input-bg); color:var(--text-primary);">
										<button id="clearUrlBtn" class="url-clear-btn" style="position:absolute; right:10px; top:50%; transform:translateY(-50%); background:transparent; border:none; font-size:1.2rem; cursor:pointer; color:#999; padding:4px 8px; border-radius:50%; transition:all .2s; line-height:1;">✕</button>
									</div>
									<button id="confirmUrlLoad" class="confirm-url-btn" style="padding:12px 20px; border-radius:32px; background:#2563eb; color:#fff; border:none; font-weight:700; cursor:pointer; white-space:nowrap; flex-shrink:0;">Load Sheet</button>
								</div>
								
								<!-- CUSTOM SELECT DROPDOWN WITH DELETE BUTTONS -->
								<div style="position:relative; margin:8px 0;">
									<div id="customSelectDisplay" style="display:flex; align-items:center; justify-content:space-between; padding:10px 16px; border-radius:32px; border:1px solid #cbd5e1; background:var(--input-bg); color:var(--text-primary); cursor:pointer; font-size:0.8rem;">
										<span id="customSelectText" style="color:#999;">-- Select URL --</span>
										<span style="font-size:0.8rem;">▼</span>
									</div>
									<div id="customSelectDropdown" style="display:none; position:absolute; top:calc(100% + 4px); left:0; right:0; background:var(--card-bg); border:1px solid #cbd5e1; border-radius:16px; max-height:200px; overflow-y:auto; z-index:1000; box-shadow:0 8px 24px rgba(0,0,0,0.2);">
										${sheetHistory.map(id => {
											const sheetName = safeGetItem('sheetName_' + id, id);
											return `
											<div class="custom-select-item" data-id="${id}" style="display:flex; align-items:center; justify-content:space-between; padding:8px 16px; border-bottom:1px solid rgba(0,0,0,0.05); cursor:pointer; transition:background 0.2s;">
												<span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:0.8rem; color:var(--text-primary);">
													${sheetName}
												</span>
												<button class="history-delete-btn" data-id="${id}" style="background:transparent; border:none; color:#ef4444; cursor:pointer; font-size:0.9rem; padding:4px 8px; border-radius:4px; flex-shrink:0;">✕</button>
											</div>
										`}).join('')}
										${sheetHistory.length === 0 ? '<div style="padding:12px; text-align:center; color:#999; font-size:0.8rem;">No history</div>' : ''}
									</div>
								</div>
							</div>
							<button id="clearCacheBtn" class="cache-clear-btn-modal">🗑️ Clear Cache & Reset</button>
							<button class="close-modal" id="closeLoadSheetBtn">Cancel</button>
						</div>`,
						document.body.appendChild(e);
					const t = e.querySelector("#sheetUrlInputModal"),
						n = e.querySelector("#confirmUrlLoad"),
						o = e.querySelector("#closeLoadSheetBtn"),
						clearBtn = e.querySelector("#clearUrlBtn"),
						cacheBtn = e.querySelector("#clearCacheBtn"),
						customDisplay = e.querySelector("#customSelectDisplay"),
						customText = e.querySelector("#customSelectText"),
						customDropdown = e.querySelector("#customSelectDropdown");

					// ====== RESTORE LAST SHEET URL ======
					const lastSheetUrl = safeGetItem('vocabMaster_LastSheetUrl', '');
					if (lastSheetUrl) {
						t.value = lastSheetUrl;
						const found = sheetHistory.find(id => id === lastSheetUrl);
						if (found) {
							const sheetName = safeGetItem('sheetName_' + found, found);
							customText.textContent = sheetName;
							customText.style.color = 'var(--text-primary)';
						} else {
							customText.textContent = lastSheetUrl.length > 30 ? lastSheetUrl.substring(0, 30) + '...' : lastSheetUrl;
							customText.style.color = 'var(--text-primary)';
						}
					}

					// ====== TOGGLE DROPDOWN ======
					customDisplay.addEventListener('click', function(ev) {
						ev.stopPropagation();
						customDropdown.style.display = customDropdown.style.display === 'none' ? 'block' : 'none';
					});

					// ====== CLOSE DROPDOWN WHEN CLICKING OUTSIDE ======
					const onDocClickLoadModal = function(ev) {
						if (!document.body.contains(e)) {
							document.removeEventListener('click', onDocClickLoadModal);
							return;
						}
						if (!e.contains(ev.target)) {
							customDropdown.style.display = 'none';
						}
					};
					document.addEventListener('click', onDocClickLoadModal);

					// ====== SELECT ITEM ======
					customDropdown.addEventListener('click', function(ev) {
						if (ev.target.closest('.history-delete-btn')) {
							return;
						}
						const item = ev.target.closest('.custom-select-item');
						if (item) {
							const id = item.dataset.id;
							if (id) {
								const sheetName = safeGetItem('sheetName_' + id, id);
								customText.textContent = sheetName;
								customText.style.color = 'var(--text-primary)';
								t.value = id;
								customDropdown.style.display = 'none';
								n.click();
							}
						}
					});

					// ====== DELETE HISTORY ITEM ======
					customDropdown.addEventListener('click', function(ev) {
						const btn = ev.target.closest('.history-delete-btn');
						if (btn) {
							ev.preventDefault();
							ev.stopPropagation();
							const id = btn.dataset.id;
							if (id && confirm(`Remove "${id}" from history?`)) {
								sheetHistory = sheetHistory.filter(s => s !== id);
								safeSetItem('sheetHistory', JSON.stringify(sheetHistory));
								safeRemoveItem('sheetName_' + id);

								customDropdown.innerHTML = sheetHistory.map(id => {
									const sheetName = safeGetItem('sheetName_' + id, id);
									return `
									<div class="custom-select-item" data-id="${id}" style="display:flex; align-items:center; justify-content:space-between; padding:8px 16px; border-bottom:1px solid rgba(0,0,0,0.05); cursor:pointer; transition:background 0.2s;">
										<span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:0.8rem; color:var(--text-primary);">
											${sheetName}
										</span>
										<button class="history-delete-btn" data-id="${id}" style="background:transparent; border:none; color:#ef4444; cursor:pointer; font-size:0.9rem; padding:4px 8px; border-radius:4px; flex-shrink:0;">✕</button>
									</div>
								`}).join('');

								if (sheetHistory.length === 0) {
									customDropdown.innerHTML = '<div style="padding:12px; text-align:center; color:#999; font-size:0.8rem;">No history</div>';
									customText.textContent = '-- Select URL --';
									customText.style.color = '#999';
									t.value = '';
									safeRemoveItem('vocabMaster_LastSheetUrl');
								}
								showToast('✅ Removed from history');
							}
						}
					});

					if (cacheBtn) {
						cacheBtn.addEventListener("click", function(ev) {
							ev.stopPropagation();
							window.clearAllCache();
						});
					}

					clearBtn.addEventListener('click', function() {
						t.value = '';
						customText.textContent = '-- Select URL --';
						customText.style.color = '#999';
						safeRemoveItem('vocabMaster_LastSheetUrl');
						t.focus();
					});

		n.onclick = async () => {
			const inputValue = t.value.trim();
			if (!inputValue) return void showToast("❌ Please enter a Google Sheet URL or ID", !0);
			const sheetId = extractSheetIdFromUrl(inputValue);
			if (sheetId) {
				const titleSpan = document.getElementById("studioTitleSpan");
				if (titleSpan) {
					titleSpan.innerText = "⠿ Loading...";
				}
				closeAllModals();
				if (e && e.parentNode) {
					e.remove();
				}
				currentSheetId = sheetId;
				currentSheetUrl = `https://docs.google.com/spreadsheets/d/${currentSheetId}`;

				// 🔐 RESET password verification for the new sheet
				passwordVerified = false;
				try { sessionStorage.removeItem('vocabMaster_passwordVerified'); } catch (err) {}

				addSheetToHistory(sheetId);
				safeSetItem('vocabMaster_LastSheetUrl', sheetId);
				showToast(`📥 Loading sheet...`);

				// ⚡ Run sheet name lookup in parallel without blocking loadSheetData
				getSheetName(sheetId).then(sheetName => {
					if (sheetName && sheetName.trim()) {
						safeSetItem('sheetName_' + sheetId, sheetName);
						if (titleSpan) {
						   setMarqueeTitle(titleSpan, sheetName);
						}
				   } else if (titleSpan) {
			setMarqueeTitle(titleSpan, sheetId);
		}
				}).catch(() => {});

				// ⚡ Single network call: loadSheetData(true) fetches getAll AND extracts API + password
				await loadSheetData(true);
			} else {
				showToast("❌ Invalid Google Sheet URL. Could not extract Sheet ID.", !0);
			}
		};
					o.onclick = () => e.remove();
					e.onclick = t => { t.target === e && e.remove() };
				}

				function getNormalPageForIndex(e) { return Math.floor(e / 40) }

				function filterVocabBySearch(e) {
					if (!searchTerm) {
						return dedupeIndices(e.filter((_, idx) =>
							!softDeletedIndices.has(idx) && !pendingDeletions.has(idx)));
					}
					const t = searchTerm.toLowerCase();
					return dedupeIndices(e.filter((item, idx) => {
						if (softDeletedIndices.has(idx) || pendingDeletions.has(idx)) return false;
						return item.chinese.toLowerCase().includes(t) ||
							   item.khmer.toLowerCase().includes(t);
					}));
				}

				function renderNormalSidebar(shouldSpeak = true) {
					if (!vocabList.length) return;
					// Use filteredList instead of filterVocabBySearch
					const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx) && !pendingDeletions.has(idx));
					if (0 === filtered.length) {
						sidebarIndices = [];
						renderSidebarUI();
						updateDisplay();
						return;
					}

					// Ensure normalCurrentIdx is valid and in filtered list
					if (!filtered.includes(normalCurrentIdx)) {
						normalCurrentIdx = filtered[0] || 0;
					}

					// Calculate page containing normalCurrentIdx
					const pos = filtered.indexOf(normalCurrentIdx);
					if (pos !== -1) {
						normalCurrentPage = Math.floor(pos / 40);
					}

					// Ensure normalCurrentPage is within bounds
					const totalPages = Math.max(1, Math.ceil(filtered.length / 40));
					if (normalCurrentPage >= totalPages) {
						normalCurrentPage = totalPages - 1;
					}
					if (normalCurrentPage < 0) {
						normalCurrentPage = 0;
					}

					const start = 40 * normalCurrentPage;
					const end = Math.min(start + 40, filtered.length);

					sidebarIndices = filtered.slice(start, end);

					let focusIdx = sidebarIndices.indexOf(normalCurrentIdx);
					if (focusIdx === -1 && sidebarIndices.length > 0) {
						normalCurrentIdx = sidebarIndices[0];
						focusIdx = 0;
					}
					sidebarFocusIdx = focusIdx >= 0 ? focusIdx : 0;

					renderSidebarUI();
					updateDisplay();

					if (shouldSpeak) {
						const word = vocabList[sidebarIndices[sidebarFocusIdx]];
						if (word && !softDeletedIndices.has(sidebarIndices[sidebarFocusIdx])) {
							speakAutoSequence(word.chinese, word.khmer);
						}
					}
					scrollToActiveSidebarItem();
				}

		  let firstCharCache = new Map();

				// ---- NEW: dedupe helper ----
				function dedupeIndices(arr) {
					const seen = new Set();
					const out = [];
					for (const v of arr) {
						if (!seen.has(v)) { seen.add(v); out.push(v); }
					}
					return out;
				}
				window.dedupeIndices = dedupeIndices;

				function buildFirstCharCache() {
					firstCharCache.clear();
					for (let i = 0; i < vocabList.length; i++) {
						const ch = vocabList[i].chinese;
						if (!ch) continue;
						const first = ch.charAt(0);
						if (!firstCharCache.has(first)) firstCharCache.set(first, []);
						firstCharCache.get(first).push(i);
					}
					for (let [k, arr] of firstCharCache.entries()) arr.sort((a, b) => a - b);
				}

				function getRelatedIndices(currentIdx) {
					const currentWord = vocabList[currentIdx];
					if (!currentWord || !currentWord.chinese) return [currentIdx];
					const firstChar = currentWord.chinese.charAt(0);
					const all = firstCharCache.get(firstChar) || [];
					// Cap to 19 others → 20 total. Big perf win on iOS.
					const others = all.filter(i => i !== currentIdx).slice(0, 19);
					return dedupeIndices([currentIdx, ...others]);
				}
				let lastRandomIndicesStr = "";
				// ---- Event delegation for sidebar rows ----
				let _sidebarDelegationAttached = false;
				function attachSidebarDelegation() {
					if (_sidebarDelegationAttached) return;
					const list = document.getElementById('sidebarList');
					if (!list) return;
					_sidebarDelegationAttached = true;

					list.addEventListener('click', function(ev) {
						const item = ev.target.closest('.vocab-item');
						if (!item) return;
						const idx = parseInt(item.dataset.idx, 10);
						const row = parseInt(item.dataset.row, 10);
						if (isNaN(idx)) return;

						// Edit icon
						if (ev.target.closest('.edit-side-icon')) {
							ev.stopPropagation();
							if (typeof requestEditModal === 'function') {
								requestEditModal(idx, row,
									item.dataset.khmer || '',
									item.dataset.chinese || '');
							}
							return;
						}
						// Delete icon
		if (ev.target.closest('.delete-side-icon')) {
			ev.stopPropagation();
			if (softDeletedIndices.has(idx)) {
				showToast("⚠️ Already in recycle bin");
			} else {
				if (confirm(`⚠️ Move "${item.dataset.chinese || item.dataset.khmer}" to recycle bin?`)) {
					softDeleteVocab(idx, row);
				}
			}
			return;
		}
						// Word body
						if (ev.target.closest('.word-wrapper')) {
							ev.stopPropagation();
							if (softDeletedIndices.has(idx)) {
								showToast('⚠️ This word is in the recycle bin');
							} else {
								loadWordByMode(idx, true);
							}
						}
					});
				}
			  function renderRandomSidebar(e) {
			const t = vocabList[e];
			if (!t) return;
			const newIndices = getRelatedIndices(e);
			const newIndicesStr = newIndices.join(",");
			if (newIndicesStr !== lastRandomIndicesStr) {
				sidebarIndices = dedupeIndices(newIndices);
				lastRandomIndicesStr = newIndicesStr;
				sidebarFocusIdx = 0;
				renderSidebarUI();
			} else {
				sidebarFocusIdx = 0;
				document.querySelectorAll(".vocab-item").forEach((el, idx) => {
					el.classList.toggle("active", idx === 0);
				});
				updateDisplay();
				const word = vocabList[sidebarIndices[sidebarFocusIdx]];
				if (word && !softDeletedIndices.has(sidebarIndices[sidebarFocusIdx])) {
					speakAutoSequence(word.chinese, word.khmer);
				}
				scrollToActiveSidebarItem();
			}
			updateDisplay();
			if (!softDeletedIndices.has(e)) {
				speakAutoSequence(t.chinese, t.khmer);
			}
		}

				function loadWordByMode(e, t = !0) {
					if (autoTimer && (clearTimeout(autoTimer), autoTimer = null), killAllSpeech(), !vocabList[e]) return;
					if (softDeletedIndices.has(e)) {
						showToast("⚠️ This word is in the recycle bin");
						return;
					}
					// Check if the word is in the current filtered list
					if (!filteredList.includes(e)) {
						showToast("⚠️ This word is not in the current group filter");
						// Find the first available word in the filtered list
						if (filteredList.length > 0) {
							const firstAvailable = filteredList.find(idx => !softDeletedIndices.has(idx));
							if (firstAvailable !== undefined) {
								e = firstAvailable;
							} else {
								return;
							}
						} else {
							return;
						}
					}

					if ("random" === appMode) {
						if (t && history[historyIndex] !== e) {
							history = history.slice(0, historyIndex + 1);
							history.push(e);
							historyIndex = history.length - 1;
						}
						renderRandomSidebar(e);
					} else {
						// SEQUENTIAL mode
						normalCurrentIdx = e;
						const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx) && !pendingDeletions.has(idx));
						const posInFiltered = filtered.indexOf(e);
						if (posInFiltered !== -1) {
							const page = Math.floor(posInFiltered / 40);
							if (page !== normalCurrentPage) {
								normalCurrentPage = page;
								renderNormalSidebar(t);
							} else {
								let idx = sidebarIndices.indexOf(e);
								if (idx !== -1) {
									sidebarFocusIdx = idx;
									renderSidebarUI();
									updateDisplay();
									if (t) {
										const w = vocabList[sidebarIndices[sidebarFocusIdx]];
										if (w && !softDeletedIndices.has(sidebarIndices[sidebarFocusIdx])) {
											speakAutoSequence(w.chinese, w.khmer);
										}
									}
									scrollToActiveSidebarItem();
								} else {
									renderNormalSidebar(t);
								}
							}
						} else {
							if (filtered.length > 0) {
								normalCurrentIdx = filtered[0];
								normalCurrentPage = 0;
								renderNormalSidebar(t);
							}
						}
					}
					const ch = vocabList[e]?.chinese || "";
					ch ? fetchEmojiForChinese(ch) : emojiContainer.classList.add("hidden");
				}

				function pickRandom() {
			// Clear any existing timer when manually picking
			if (autoTimer) {
				clearTimeout(autoTimer);
				autoTimer = null;
			}
			if ("normal" === appMode || "sequential" === appMode) {
				goNextNormal();
				// If auto is active, reschedule after picking
				if (autoActive) {
					setTimeout(() => startAutoCycle(), 100);
				}
			} else if (vocabList.length) {
				// Find a non-soft-deleted word from the filtered list
				const available = filteredList.filter(idx => !softDeletedIndices.has(idx));
				if (available.length === 0) {
					showToast("⚠️ No words available in this group!");
					return;
				}
						const newIdx = available[Math.floor(Math.random() * available.length)];
				if (newIdx !== -1) {
					loadWordByMode(newIdx, !0);
					// ❌ REMOVED duplicate startAutoCycle — speakAutoSequence() will schedule it after speech finishes
				}
			}
		}

				function historyPrev() { autoTimer && (clearTimeout(autoTimer), autoTimer = null); if ("random" === appMode) { if (
							historyIndex > 0) { historyIndex--;
							loadWordByMode(history[historyIndex], !1); } } else goPrevNormal(); }

				function historyNext() { autoTimer && (clearTimeout(autoTimer), autoTimer = null); if ("random" === appMode) { if (
							historyIndex < history.length - 1) { historyIndex++;
							loadWordByMode(history[historyIndex], !1); } } else goNextNormal(); }

				function goPrevNormal() {
					if (autoTimer && (clearTimeout(autoTimer), autoTimer = null), !vocabList.length) return;
					// Use filteredList instead of all vocabList
					const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx));
					if (filtered.length === 0) return;

					let pos = filtered.indexOf(normalCurrentIdx);
					if (pos === -1) {
						pos = filtered.length - 1;
					} else {
						pos = Math.max(0, pos - 1);
					}
					if (pos < filtered.length) {
						const idx = filtered[pos];
						if (idx !== -1 && !softDeletedIndices.has(idx)) {
							loadWordByMode(idx, true);
						} else {
							pickRandom();
						}
					}
				}

				function goNextNormal() {
					if (autoTimer && (clearTimeout(autoTimer), autoTimer = null), !vocabList.length) return;
					// Use filteredList instead of all vocabList
					const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx));
					if (filtered.length === 0) return;

					let pos = filtered.indexOf(normalCurrentIdx);
					if (pos === -1) {
						pos = 0;
					} else {
						pos = Math.min(filtered.length - 1, pos + 1);
					}
					if (pos < filtered.length) {
						const idx = filtered[pos];
						if (idx !== -1 && !softDeletedIndices.has(idx)) {
							loadWordByMode(idx, true);
						} else {
							pickRandom();
						}
					}
				}

				function toggleAppMode() {
			autoTimer && (clearTimeout(autoTimer), autoTimer = null);
			const e = document.getElementById("modeToggleBtn");
			if ("random" === appMode) {
		appMode = "sequential";
		e.innerText = "SEQUENTIAL";
		e.classList.remove("mode-random-active");
		e.classList.add("mode-sequential-active");

		// ⚡ Keep the EXACT word currently on screen — no jumping
		let currentIdx = -1;
		if (sidebarIndices.length > 0 && sidebarFocusIdx >= 0 && sidebarFocusIdx < sidebarIndices.length) {
			currentIdx = sidebarIndices[sidebarFocusIdx];
		} else if (history.length > 0 && historyIndex >= 0) {
			currentIdx = history[historyIndex];
		} else if (normalCurrentIdx >= 0) {
			currentIdx = normalCurrentIdx;
		}

		// If current word is outside filteredList (e.g. group filter), reset group filter to __ALL__ so the active word is guaranteed to be in the list!
		if (currentIdx !== -1 && !filteredList.includes(currentIdx)) {
			groupFilter = '__ALL__';
			filteredList = vocabList.map((_, idx) => idx);
			filteredIndices = filteredList;
			safeSetItem('groupFilter', '__ALL__');
			updateGroupBadge();
			updateFilterSelect();
		}

		if (currentIdx !== -1 && vocabList[currentIdx] && !softDeletedIndices.has(currentIdx) && !pendingDeletions.has(currentIdx)) {
			normalCurrentIdx = currentIdx;
		} else {
			const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx) && !pendingDeletions.has(idx));
			if (filtered.length > 0) {
				normalCurrentIdx = filtered[0];
			} else {
				normalCurrentIdx = 0;
			}
		}

		// Rebuild sequential sidebar and page without speech audio
		renderNormalSidebar(false);
	} else {
				// === Switching from SEQUENTIAL to RANDOM ===
				appMode = "random";
				e.innerText = "RANDOM";
				e.classList.remove("mode-sequential-active");
				e.classList.add("mode-random-active");
				
				// Use the current sequential word directly – IGNORE group filter entirely
				const currentIdx = normalCurrentIdx;
				if (currentIdx !== undefined && currentIdx >= 0 && currentIdx < vocabList.length &&
					!softDeletedIndices.has(currentIdx) && !pendingDeletions.has(currentIdx)) {
					// Keep the exact same word
					history = [currentIdx];
					historyIndex = 0;
					renderRandomSidebar(currentIdx);
				} else if (vocabList.length > 0) {
					// Fallback: if current word is invalid (e.g., soft‑deleted), pick any random
					pickRandom();
				}
			}
			saveAllData();
			const randomIcon = document.getElementById("modeRandomIconHeader");
			const normalIcon = document.getElementById("modeNormalIconHeader");
			if (randomIcon && normalIcon) {
				if ("random" === appMode) {
					randomIcon.classList.add("active");
					normalIcon.classList.remove("active");
				} else {
					normalIcon.classList.add("active");
					randomIcon.classList.remove("active");
				}
			}
			renderSidebarUI();
			scrollToActiveSidebarItem();
			reattachGroupFilterListener();
		}

			  function toggleAuto() {
			if (typeof unlockMobileAudio === "function") unlockMobileAudio();
			autoActive = !autoActive;
			const e = document.getElementById("autoBtn");
			 if (autoActive) {
				e.classList.remove("off");
				e.classList.add("active");
				e.innerText = "AUTO: ON";
				// Kill any existing speech
				killAllSpeech();
				// Start the cycle once — speakAutoSequence() will schedule the next cycle after speech ends
				setTimeout(() => {
					if (autoActive) pickRandom();
				}, 100);
			} else {
				e.classList.remove("active");
				e.classList.add("off");
				e.innerText = "AUTO: OFF";
				if (autoTimer) {
					clearTimeout(autoTimer);
					autoTimer = null;
				}
				killAllSpeech();
			}
			saveAllData();
		}

				function startAutoCycle() {
			if (autoTimer) {
				clearTimeout(autoTimer);
				autoTimer = null;
			}
			if (!autoActive) return;
			const delay = 1000 * parseInt(document.getElementById("autoDelay").value);
		autoTimer = setTimeout(() => {
			autoTimer = null;
			if (!autoActive) return;
			pickRandom();
		}, delay > 0 ? delay : 50);
		}

				function toggleSidebar() {
					sidebarVisible = !sidebarVisible;
					const sidebar = document.getElementById('rightSide');
					const resizer = document.getElementById('dragResizer');
					const toggleBtn = document.getElementById('sidebarToggleBtn');

					if (sidebarVisible) {
						sidebar.classList.remove('hidden');
						resizer.classList.remove('hidden');
						if (window.innerWidth <= 700) {
							if (window.matchMedia("(orientation: portrait)").matches) {
								const w = window.innerWidth * 0.75;
								document.documentElement.style.setProperty("--sidebar-width", w + "px");
								sidebar.style.width = w + "px";
								sidebar.style.minWidth = w + "px";
							} else {
								const w = Math.min(window.innerWidth * 0.7, 280);
								document.documentElement.style.setProperty("--sidebar-width", w + "px");
								sidebar.style.width = w + "px";
							}
							resizer.style.width = '6px';
						}
						toggleBtn.innerText = 'HIDE SIDEBAR';
						setTimeout(() => {
							forceShrink();
							applyBottomAutoScale();
						}, 100);
					} else {
						sidebar.classList.add('hidden');
						resizer.classList.add('hidden');
						toggleBtn.innerText = 'SHOW SIDEBAR';
						setTimeout(() => {
							forceShrink();
							applyBottomAutoScale();
						}, 50);
					}
					saveAllData();
				}

				function handleOrientationChange() {
					if (sidebarVisible && window.innerWidth <= 700) {
						const sidebar = document.getElementById('rightSide');
						const resizer = document.getElementById('dragResizer');
						if (window.matchMedia("(orientation: portrait)").matches) {
							const w = window.innerWidth * 0.75;
							document.documentElement.style.setProperty("--sidebar-width", w + "px");
							sidebar.style.width = w + "px";
							sidebar.style.minWidth = w + "px";
							resizer.style.width = '6px';
						} else {
							const w = Math.min(window.innerWidth * 0.7, 280);
							document.documentElement.style.setProperty("--sidebar-width", w + "px");
							sidebar.style.width = w + "px";
							resizer.style.width = '6px';
						}
						forceShrink();
					} else if (!sidebarVisible) {
						const resizer = document.getElementById('dragResizer');
						resizer.classList.add('hidden');
					}
				}

				// ⚡ Rotation-safe resize: forces 100dvh reflow + clamps sidebar
	function handleRotationResize() {
		// Force a reflow so 100dvh recalculates on mobile
		document.body.style.height = window.innerHeight + 'px';
		document.body.style.width  = window.innerWidth  + 'px';
		requestAnimationFrame(() => {
			document.body.style.height = '';
			document.body.style.width  = '';
			try {
				if (typeof forceShrink === 'function') forceShrink();
				if (typeof applyBottomAutoScale === 'function') applyBottomAutoScale();
				if (typeof applyLayerTransforms === 'function') applyLayerTransforms();
			} catch (e) {}

			// Clamp sidebar width to 70% of new viewport
			const sidebar = document.getElementById('rightSide');
			if (sidebar && !sidebar.classList.contains('hidden')) {
				const maxW = window.innerWidth * 0.7;
				const curW = parseFloat(getComputedStyle(document.documentElement)
								.getPropertyValue('--sidebar-width')) || 400;
				if (curW > maxW) {
					document.documentElement.style.setProperty('--sidebar-width', maxW + 'px');
					sidebar.style.width = maxW + 'px';
				}
			}
		});
	}

	function repositionFloatingUI() {
		// 1. Clamp gear icon into current viewport
		try {
			if (typeof applyStoredGearPosition === 'function') {
				applyStoredGearPosition();
			}
		} catch (e) {}

		// 2. Reposition / clamp the floating menu
		try {
			const menu = document.getElementById('floatingMenu');
			if (menu && menu.style.display !== 'none') {
				// Restore from storage first (uses width/height of new viewport)
				if (typeof applyStoredMenuPosition === 'function') {
					applyStoredMenuPosition();
				}
				// Then clamp into visible area
				const vh = window.innerHeight;
				const vw = window.innerWidth;
				const rect = menu.getBoundingClientRect();

				// Cap height to viewport
				const maxH = Math.max(180, vh - 16);
				menu.style.maxHeight = maxH + 'px';

				// Fix top
				let top = rect.top;
				if (top < 4) top = 4;
				if (top + Math.min(rect.height, maxH) > vh - 4) {
					top = Math.max(4, vh - Math.min(rect.height, maxH) - 4);
				}
				menu.style.top = top + 'px';

				// Fix left
				let left = rect.left;
				const maxLeft = vw - menu.offsetWidth - 4;
				if (left > maxLeft) left = Math.max(4, maxLeft);
				if (left < 4) left = 4;
				menu.style.left = left + 'px';
				menu.style.right = 'auto';
				menu.style.bottom = 'auto';
				menu.style.transform = 'none';
			}
		} catch (e) {}

		// 3. Re-run shrink for word display
		try {
			if (typeof forceShrink === 'function') forceShrink();
			if (typeof applyBottomAutoScale === 'function') applyBottomAutoScale();
		} catch (e) {}
	}

	window.addEventListener("resize", function () {
		handleOrientationChange();
		handleRotationResize();
		repositionFloatingUI();
	});

	window.addEventListener("orientationchange", function () {
		// Fire multiple times to catch lazy browser reflow on iOS/Android
		setTimeout(function () {
			handleOrientationChange();
			handleRotationResize();
			repositionFloatingUI();
		}, 100);
		setTimeout(repositionFloatingUI, 300);
		setTimeout(repositionFloatingUI, 600);
	});

				function escapeHtml(e) { return e ? e.replace(/[&<>]/g, (function(e) { return "&" === e ? "&amp;" : "<" === e ?
								"&lt;" : ">" === e ? "&gt;" : e })) : "" }

				function jsEscape(str) {
					if (!str) return '';
					return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\r/g, '\\n');
				}

				 let _scrollTimer = null;
				function scrollToActiveSidebarItem() {
					if (_scrollTimer) clearTimeout(_scrollTimer);
					_scrollTimer = setTimeout(() => {
						const el = document.querySelector(".vocab-item.active");
						if (el) {
							const list = document.getElementById("sidebarList");
							if (list) {
								const elTop = el.offsetTop;
								const elHeight = el.offsetHeight;
								const listHeight = list.clientHeight;
								list.scrollTop = Math.max(0, elTop - (listHeight / 2) + (elHeight / 2));
							} else {
								el.scrollIntoView({ behavior: "auto", block: "center" });
							}
						}
					}, 80);
				}
				let searchDebounceTimer = null,
					currentSearchInputElement = null,
					previousWordBeforeSearch = null,
					isComposing = !1;

				function blurSearchInput() { currentSearchInputElement && document.activeElement === currentSearchInputElement &&
						currentSearchInputElement.blur() }

				function setupAutoSearch(inputField, performSearchFn) {
					if (!inputField) return;
					let debounceTimer = null;
					let searchInProgress = false;
					const doSearch = (val) => {
						if (searchInProgress) return;
						searchInProgress = true;
						requestAnimationFrame(() => {
							if (performSearchFn) performSearchFn(val);
							searchInProgress = false;
						});
					};
					const hasChinese = (str) => /[\u4e00-\u9fff]/.test(str);
					inputField.addEventListener('input', function() {
						const val = this.value.trim();
						const containsChinese = hasChinese(val);
						if (debounceTimer) { clearTimeout(debounceTimer);
							debounceTimer = null; }
						if (containsChinese) {
							debounceTimer = setTimeout(() => {
								doSearch(val);
								debounceTimer = null;
							}, 100);
						} else {
							if (val.length >= 3) {
								debounceTimer = setTimeout(() => {
									doSearch(val);
									debounceTimer = null;
								}, 100);
							} else if (val.length >= 1 && val.length <= 2) {
								debounceTimer = setTimeout(() => {
									doSearch(val);
									debounceTimer = null;
								}, 2000);
							} else {
								doSearch(val);
							}
						}
					});
					inputField.addEventListener('paste', function() {
						setTimeout(() => {
							const val = this.value.trim();
							const containsChinese = hasChinese(val);
							if (debounceTimer) { clearTimeout(debounceTimer);
								debounceTimer = null; }
							if (containsChinese) {
								debounceTimer = setTimeout(() => {
									doSearch(val);
									debounceTimer = null;
								}, 100);
							} else {
								if (val.length >= 3) {
									debounceTimer = setTimeout(() => {
										doSearch(val);
										debounceTimer = null;
									}, 100);
								} else if (val.length >= 1 && val.length <= 2) {
									debounceTimer = setTimeout(() => {
										doSearch(val);
										debounceTimer = null;
									}, 2000);
								} else {
									doSearch(val);
								}
							}
						}, 50);
					});
				}

				// ===== IMPROVED: compute relevance score for search matches =====
				function getRelevanceScore(item, query) {
					const chineseLower = (item.chinese || '').toLowerCase();
					const khmerLower = (item.khmer || '').toLowerCase();
					const q = query.toLowerCase();
					let score = 0;

					const chineseExact = chineseLower === q;
					const khmerExact = khmerLower === q;
					const chineseStartsWith = chineseLower.startsWith(q);
					const khmerStartsWith = khmerLower.startsWith(q);
					const chineseContains = chineseLower.includes(q);
					const khmerContains = khmerLower.includes(q);

					if (!chineseContains && !khmerContains) return 0;

					// Exact match (highest priority)
					if (chineseExact) score += 10000;
					if (khmerExact) score += 9000;

					// Starts with (high priority)
					if (chineseStartsWith && !chineseExact) score += 1000;
					if (khmerStartsWith && !khmerExact) score += 900;

					// Contains (medium priority) — only if not already counted as starts-with or exact
					if (chineseContains && !chineseStartsWith && !chineseExact) score += 500;
					if (khmerContains && !khmerStartsWith && !khmerExact) score += 400;

					// Bonus for shorter length (more precise match)
					if (chineseContains) score += Math.max(0, 50 - item.chinese.length);
					if (khmerContains) score += Math.max(0, 50 - item.khmer.length);

					// Slight bonus for Chinese match over Khmer match (primary language)
					if (chineseContains) score += 10;

					return score;
				}

				// Perform search with limit and optimized loop, respecting pendingDeletions + SORTED
				// Shows ↪️ for recycle bin items, 🗑️ for active items
				function performSearch(query, container, isEdit = false) {
					const q = query.trim().toLowerCase();
					if (!q) { container.innerHTML = ""; return; }
					const matches = [];
					const limit = 30;
					for (let i = 0; i < vocabList.length; i++) {
						if (pendingDeletions.has(i)) continue;
						const v = vocabList[i];
						const score = getRelevanceScore(v, q);
						if (score > 0) {
							matches.push({ index: i, item: v, score: score });
						}
					}
					// Sort by score descending (best match first)
					matches.sort((a, b) => b.score - a.score);
					const limited = matches.slice(0, limit);

					if (limited.length === 0) {
						container.innerHTML = '<div style="padding:8px; text-align:center; color:#aaa;">No matches</div>';
						return;
					}
					let html = '';
					for (const match of limited) {
						const idx = match.index;
						const v = match.item;
						const row = v.sheetRow;
						const khmerEsc = escapeHtml(v.khmer);
						const chineseEsc = escapeHtml(v.chinese);
						const chineseJs = jsEscape(chineseEsc);
						const khmerJs = jsEscape(khmerEsc);
						const isDeleted = softDeletedIndices.has(idx);
						// Show ↩️ for recycle bin items, 🗑️ for active items
						const actionIcon = isDeleted ? '↩️' : '🗑️';
						const actionFn = isDeleted ?
							`window.restoreFromSearch(${idx}, '${jsEscape(q)}', ${isEdit})` :
							(isEdit ?
								`window.deleteFromEditSearch(${idx}, ${row}, '${jsEscape(q)}')` :
								`window.deleteFromAddSearch(${idx}, ${row}, '${jsEscape(q)}')`);
						const onclickLoad = `loadWordByMode(${idx}, true); ${isEdit ? `window.updateEditModalState(${idx}, ${row}, '${chineseJs}', '${khmerJs}');` : `requestEditModal(${idx}, ${row}, '${khmerJs}', '${chineseJs}');`}`;
						const delBadge = isDeleted ? ' <span style="font-size:0.7rem;opacity:0.6;">(recycle bin)</span>' : '';
						html += `<div style="padding:8px; border-bottom:1px solid #ccc; cursor:pointer; background:rgba(255,255,255,0.1); margin:2px 0; border-radius:8px; color:#fff; display:flex; justify-content:space-between; align-items:center; ${isDeleted ? 'opacity:0.7;' : ''}" 
										onclick="${onclickLoad}"
										data-idx="${idx}"
										data-row="${row}"
										data-chinese="${chineseJs}"
										data-khmer="${khmerJs}"
										>
										<span style="flex:1; font-family:Inter, system-ui, -apple-system, sans-serif !important; font-size:1.1rem;"><strong style="font-size:1.15rem;">${chineseEsc}</strong> — ${khmerEsc}${delBadge}</span>
										<span class="search-delete-btn" style="cursor:pointer; padding:4px 14px; font-size:1.3rem; border-radius:20px; background:${isDeleted ? 'rgba(34,197,94,0.2)' : 'rgba(255,0,0,0.2)'};" 
											  onclick="event.stopPropagation(); ${actionFn}" 
											  ontouchstart="event.preventDefault(); event.stopPropagation(); ${actionFn}">${actionIcon}</span>
									</div>`;
					}
					container.innerHTML = html;
				}

				// ---- Restore from search (add modal) ----
				window.restoreFromSearch = function(idx, query, isEdit) {
					if (softDeletedIndices.has(idx)) {
						restoreSoftDeleted(idx);
						const input = isEdit ? document.getElementById('editChineseInput') : document.getElementById('addChineseInput');
						if (input) {
							if (isEdit && window.editModalPerformSearch) {
								window.editModalPerformSearch(input.value);
							} else if (!isEdit && window.addModalPerformSearch) {
								window.addModalPerformSearch(input.value);
							}
						}
						renderSidebarUI();
					}
				};

				// Modal search functions - triggered from Chinese input
				window.addModalPerformSearch = function(query) {
					const container = document.getElementById('vocabSearchResults');
					if (!container) return;
					performSearch(query, container, false);
				};

				window.editModalPerformSearch = function(query) {
					const container = document.getElementById('vocabSearchResultsEdit');
					if (!container) return;
					performSearch(query, container, true);
				};

				// ---- SOFT DELETE FUNCTIONS ----
				function saveSoftDeletedStateImmediate() {
					try {
						localStorage.setItem("vocabMaster_SoftDeleted", JSON.stringify(Array.from(softDeletedIndices)));
						const softDataObj = {};
						for (let [k, v] of softDeletedData) softDataObj[k] = v;
						localStorage.setItem("vocabMaster_SoftData", JSON.stringify(softDataObj));
					} catch (e) {
						console.warn("Could not save soft-deleted state:", e);
					}
				}

				function softDeleteVocab(idx, row) {
					if (idx === undefined || idx < 0 || idx >= vocabList.length) {
						showToast("❌ Invalid vocabulary index");
						return;
					}
					if (softDeletedIndices.has(idx)) {
						showToast("⚠️ Already in recycle bin");
						return;
					}
					const item = vocabList[idx];
					if (!item) return;

					window.__lastSelfWriteTime = Date.now();
					window.__localStateVersion = (window.__localStateVersion || 0) + 1;

					// Backup data
					softDeletedData.set(idx, { khmer: item.khmer, chinese: item.chinese, sheetRow: item.sheetRow });
					softDeletedIndices.add(idx);
					saveSoftDeletedStateImmediate();

					const isModalOpen = !!document.querySelector('.modal-overlay');
					const currentIdx = sidebarIndices[sidebarFocusIdx];

					if (appMode === 'sequential') {
						const filtered = filteredList.filter(i => !softDeletedIndices.has(i) && !pendingDeletions.has(i));
						if (filtered.length === 0) {
							sidebarIndices = [];
							sidebarFocusIdx = 0;
							updateChineseDisplay("");
							document.getElementById("khmerWord").innerText = "";
						} else {
							if (currentIdx === idx || normalCurrentIdx === idx || !filtered.includes(normalCurrentIdx)) {
								const nextIdx = findNextAvailableIndex(idx);
								normalCurrentIdx = nextIdx !== -1 ? nextIdx : filtered[0];
							}
							const totalPages = Math.max(1, Math.ceil(filtered.length / 40));
							const pos = filtered.indexOf(normalCurrentIdx);
							if (pos !== -1) {
								normalCurrentPage = Math.floor(pos / 40);
							} else if (normalCurrentPage >= totalPages) {
								normalCurrentPage = totalPages - 1;
							}
							const start = 40 * normalCurrentPage;
							const end = Math.min(start + 40, filtered.length);
							sidebarIndices = filtered.slice(start, end);
							const focusPos = sidebarIndices.indexOf(normalCurrentIdx);
							sidebarFocusIdx = focusPos >= 0 ? focusPos : 0;
							updateDisplay();
							if (currentIdx === idx && !isModalOpen) {
								const w = vocabList[sidebarIndices[sidebarFocusIdx]];
								if (w && !softDeletedIndices.has(sidebarIndices[sidebarFocusIdx])) {
									speakAutoSequence(w.chinese, w.khmer);
								}
							}
						}
						renderSidebarUI();
					} else {
						// Random mode: if the currently displayed word was soft-deleted, move focus to next available in sidebarIndices first
						if (currentIdx === idx) {
							let nextFocusPos = -1;
							for (let i = sidebarFocusIdx + 1; i < sidebarIndices.length; i++) {
								const cand = sidebarIndices[i];
								if (cand !== undefined && !softDeletedIndices.has(cand) && !pendingDeletions.has(cand)) {
									nextFocusPos = i;
									break;
								}
							}
							if (nextFocusPos === -1) {
								for (let i = sidebarFocusIdx - 1; i >= 0; i--) {
									const cand = sidebarIndices[i];
									if (cand !== undefined && !softDeletedIndices.has(cand) && !pendingDeletions.has(cand)) {
										nextFocusPos = i;
										break;
									}
								}
							}
							if (nextFocusPos !== -1) {
								sidebarFocusIdx = nextFocusPos;
								renderSidebarUI();
								updateDisplay();
								if (!isModalOpen) {
									const w = vocabList[sidebarIndices[sidebarFocusIdx]];
									if (w && !softDeletedIndices.has(sidebarIndices[sidebarFocusIdx])) {
										speakAutoSequence(w.chinese, w.khmer);
									}
								}
							} else {
								const nextIdx = findNextAvailableIndex(idx);
								if (nextIdx !== -1) {
									loadWordByMode(nextIdx, true);
								} else {
									renderSidebarUI();
									updateChineseDisplay("");
									document.getElementById("khmerWord").innerText = "";
								}
							}
						} else {
							renderSidebarUI();
						}
					}

					updateRecycleBinBadge();
					showToast(`🗑️ Moved to recycle bin: ${item.chinese || item.khmer}`);
					saveAllData();
				}

				function findNextAvailableIndex(fromIdx) {
					if (Array.isArray(filteredList) && filteredList.length > 0) {
						const pos = filteredList.indexOf(fromIdx);
						if (pos !== -1) {
							for (let i = pos + 1; i < filteredList.length; i++) {
								const cand = filteredList[i];
								if (!softDeletedIndices.has(cand) && !pendingDeletions.has(cand)) return cand;
							}
							for (let i = pos - 1; i >= 0; i--) {
								const cand = filteredList[i];
								if (!softDeletedIndices.has(cand) && !pendingDeletions.has(cand)) return cand;
							}
						} else {
							for (let i = 0; i < filteredList.length; i++) {
								const cand = filteredList[i];
								if (cand > fromIdx && !softDeletedIndices.has(cand) && !pendingDeletions.has(cand)) return cand;
							}
							for (let i = filteredList.length - 1; i >= 0; i--) {
								const cand = filteredList[i];
								if (!softDeletedIndices.has(cand) && !pendingDeletions.has(cand)) return cand;
							}
						}
					}
					// Fallback search across vocabList
					for (let i = fromIdx + 1; i < vocabList.length; i++) {
						if (!softDeletedIndices.has(i) && !pendingDeletions.has(i)) return i;
					}
					for (let i = fromIdx - 1; i >= 0; i--) {
						if (!softDeletedIndices.has(i) && !pendingDeletions.has(i)) return i;
					}
					return -1;
				}

				function keepCurrentWordAfterDelete(triggerSpeech = false) {
					if (vocabList.length === 0) {
						updateChineseDisplay("");
						document.getElementById("khmerWord").innerText = "";
						return;
					}
					let keepIdx = -1;
					if (appMode === 'sequential' && normalCurrentIdx >= 0 && normalCurrentIdx < vocabList.length && !softDeletedIndices.has(normalCurrentIdx)) {
						keepIdx = normalCurrentIdx;
					}
					if (keepIdx === -1 && sidebarIndices.length > 0 && sidebarFocusIdx < sidebarIndices.length) {
						const curIdx = sidebarIndices[sidebarFocusIdx];
						if (curIdx !== undefined && curIdx >= 0 && curIdx < vocabList.length && !softDeletedIndices.has(curIdx)) {
							keepIdx = curIdx;
						}
					}
					if (keepIdx === -1) {
						const oldIdx = (appMode === 'sequential') ? normalCurrentIdx : (sidebarIndices[sidebarFocusIdx] ?? 0);
						keepIdx = findNextAvailableIndex(oldIdx);
					}
					if (keepIdx !== -1) {
						if (appMode === 'sequential') {
							normalCurrentIdx = keepIdx;
							const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx) && !pendingDeletions.has(idx));
							const pos = filtered.indexOf(normalCurrentIdx);
							if (pos !== -1) {
								normalCurrentPage = Math.floor(pos / 40);
							}
							const start = 40 * normalCurrentPage;
							const end = Math.min(start + 40, filtered.length);
							sidebarIndices = filtered.slice(start, end);
							const focusPos = sidebarIndices.indexOf(normalCurrentIdx);
							sidebarFocusIdx = focusPos >= 0 ? focusPos : 0;
							renderSidebarUI();
							updateDisplay();
							if (triggerSpeech) {
								const w = vocabList[sidebarIndices[sidebarFocusIdx]];
								if (w && !softDeletedIndices.has(sidebarIndices[sidebarFocusIdx])) {
									speakAutoSequence(w.chinese, w.khmer);
								}
							}
						} else {
							if (!sidebarIndices.includes(keepIdx)) {
								history = [keepIdx];
								historyIndex = 0;
								const newIndices = getRelatedIndices(keepIdx).filter(i => !softDeletedIndices.has(i));
								sidebarIndices = dedupeIndices(newIndices.length > 0 ? newIndices : [keepIdx]);
								lastRandomIndicesStr = sidebarIndices.join(",");
								sidebarFocusIdx = 0;
							} else {
								sidebarFocusIdx = sidebarIndices.indexOf(keepIdx);
							}
							renderSidebarUI();
							updateDisplay();
							if (triggerSpeech) {
								const w = vocabList[keepIdx];
								if (w && !softDeletedIndices.has(keepIdx)) {
									speakAutoSequence(w.chinese, w.khmer);
								}
							}
						}
					}
				}

				function removeIndicesLocallyAfterPermanentDelete(validIndices, rowsToDelete) {
					if (!Array.isArray(validIndices) || validIndices.length === 0) return 0;

					// Lock background sync checks before mutating vocabList
					__writeInProgress = true;
					__writeInProgressUntil = Date.now() + 30000;
					window.__lastSelfWriteTime = Date.now();
					window.__localStateVersion = (window.__localStateVersion || 0) + 1;

					const uniqueSortedDesc = Array.from(new Set(validIndices)).sort((a, b) => b - a);
					const uniqueSortedAsc = uniqueSortedDesc.slice().reverse();
					const removedSet = new Set(uniqueSortedAsc);

					const shiftIndex = (oldIdx) => {
						if (typeof oldIdx !== 'number' || oldIdx < 0) return -1;
						if (removedSet.has(oldIdx)) return -1;
						let shift = 0;
						for (let i = 0; i < uniqueSortedAsc.length; i++) {
							if (uniqueSortedAsc[i] < oldIdx) shift++;
							else break;
						}
						return oldIdx - shift;
					};

					const oldFocusGlobalIdx = (sidebarIndices && sidebarIndices.length > 0 && sidebarFocusIdx >= 0 && sidebarFocusIdx < sidebarIndices.length)
						? sidebarIndices[sidebarFocusIdx]
						: -1;

					let deletedCount = 0;
					for (const idx of uniqueSortedDesc) {
						if (idx >= 0 && idx < vocabList.length) {
							vocabList.splice(idx, 1);
							softDeletedIndices.delete(idx);
							softDeletedData.delete(idx);
							pendingDeletions.delete(idx);
							deletedCount++;
						}
					}

					// Update sheetRow values for remaining items in vocabList
					if (Array.isArray(rowsToDelete) && rowsToDelete.length > 0) {
						for (let i = 0; i < vocabList.length; i++) {
							let shiftCount = 0;
							for (const delRow of rowsToDelete) {
								if (delRow < vocabList[i].sheetRow) shiftCount++;
							}
							if (shiftCount > 0) {
								vocabList[i].sheetRow = vocabList[i].sheetRow - shiftCount;
							}
						}
					}

					// Update remaining softDeletedData keys and sheetRows
					const newSoftData = new Map();
					for (let [k, v] of softDeletedData) {
						if (removedSet.has(k)) continue;
						let shiftCount = 0;
						if (Array.isArray(rowsToDelete)) {
							for (const delRow of rowsToDelete) {
								if (delRow < v.sheetRow) shiftCount++;
							}
						}
						const newKey = shiftIndex(k);
						if (newKey !== -1) {
							v.sheetRow = v.sheetRow - shiftCount;
							newSoftData.set(newKey, v);
						}
					}
					softDeletedData.clear();
					for (let [k, v] of newSoftData) {
						softDeletedData.set(k, v);
					}

					// Update remaining softDeletedIndices
					const newSoftIndices = new Set();
					for (let k of softDeletedIndices) {
						const newKey = shiftIndex(k);
						if (newKey !== -1) {
							newSoftIndices.add(newKey);
						}
					}
					softDeletedIndices.clear();
					for (let k of newSoftIndices) {
						softDeletedIndices.add(k);
					}

					// Shift history, normalCurrentIdx, sidebarIndices, and window.currentEdit
					if (Array.isArray(history) && history.length > 0) {
						history = history.map(shiftIndex).filter(i => i >= 0 && i < vocabList.length);
						if (historyIndex >= history.length) {
							historyIndex = Math.max(0, history.length - 1);
						}
					}

					if (typeof normalCurrentIdx === 'number' && normalCurrentIdx >= 0) {
						let shift = 0;
						for (const delIdx of uniqueSortedAsc) {
							if (delIdx < normalCurrentIdx) shift++;
						}
						normalCurrentIdx = Math.max(0, Math.min(vocabList.length - 1, normalCurrentIdx - shift));
					}

					if (Array.isArray(sidebarIndices) && sidebarIndices.length > 0) {
						sidebarIndices = sidebarIndices.map(shiftIndex).filter(i => i >= 0 && i < vocabList.length);
						const shiftedFocus = shiftIndex(oldFocusGlobalIdx);
						if (shiftedFocus !== -1 && sidebarIndices.includes(shiftedFocus)) {
							sidebarFocusIdx = sidebarIndices.indexOf(shiftedFocus);
						} else {
							sidebarFocusIdx = 0;
						}
						lastRandomIndicesStr = sidebarIndices.join(",");
					}

					if (window.currentEdit && typeof window.currentEdit.idx === 'number') {
						const shiftedEditIdx = shiftIndex(window.currentEdit.idx);
						if (shiftedEditIdx !== -1 && vocabList[shiftedEditIdx]) {
							window.currentEdit.idx = shiftedEditIdx;
							window.currentEdit.row = vocabList[shiftedEditIdx].sheetRow;
							const headingEl = document.getElementById('editModalHeading');
							if (headingEl) {
								headingEl.innerHTML = `✏️ EDIT Display #${getDisplayNumberFromArrayIndex(shiftedEditIdx)}  <span id="addIconInsideEdit" onclick="window.switchToAddModalFromEdit(event)" style="font-size:1.2rem; cursor:pointer; margin-left:12px;">➕</span>`;
							}
							const delRowBtnEl = document.getElementById('deleteRowBtn');
							if (delRowBtnEl) {
								delRowBtnEl.innerHTML = '🗑️ DELETE Display #' + getDisplayNumberFromArrayIndex(shiftedEditIdx);
							}
						}
					}

					// Rebuild lookup caches and filteredList without resetting current random sidebar
					buildFirstCharCache();
					buildGroupMap();
					if (groupFilter !== '__ALL__' && !groupMap.has(groupFilter)) {
						groupFilter = '__ALL__';
						safeSetItem('groupFilter', groupFilter);
					}
					filteredList = (groupFilter === '__ALL__') ? vocabList.map((_, i) => i) : (groupMap.get(groupFilter) || []);
					filteredIndices = filteredList;

					saveSoftDeletedStateImmediate();
					keepCurrentWordAfterDelete(false);
					updateGroupBadge();
					updateFilterSelect();
					updateStatusBar();
					updateRecycleBinBadge();
					updateRecycleBinCountInModals();

					// Refresh search results in any open modals
					const addInput = document.getElementById('addChineseInput');
					if (addInput && window.addModalPerformSearch) {
						window.addModalPerformSearch(addInput.value);
					}
					const editInput = document.getElementById('editChineseInput');
					if (editInput && window.editModalPerformSearch) {
						window.editModalPerformSearch(editInput.value);
					}

					saveAllData(true);
					return deletedCount;
				}

				function restoreSoftDeleted(idx) {
					if (!softDeletedIndices.has(idx)) {
						showToast("⚠️ Not in recycle bin");
						return;
					}
					window.__lastSelfWriteTime = Date.now();
					window.__localStateVersion = (window.__localStateVersion || 0) + 1;
					softDeletedIndices.delete(idx);
					softDeletedData.delete(idx);
					saveSoftDeletedStateImmediate();

					if (appMode === 'sequential') {
						const filtered = filteredList.filter(i => !softDeletedIndices.has(i) && !pendingDeletions.has(i));
						const start = 40 * normalCurrentPage;
						const end = Math.min(start + 40, filtered.length);
						sidebarIndices = filtered.slice(start, end);
						const focusPos = sidebarIndices.indexOf(normalCurrentIdx);
						sidebarFocusIdx = focusPos >= 0 ? focusPos : 0;
					}
					renderSidebarUI();
					updateRecycleBinBadge();
					showToast("↩️ Restored from recycle bin");
					saveAllData();
				}

		async function permanentlyDeleteSoftDeleted(idx) {
			if (!softDeletedIndices.has(idx)) {
				showToast("⚠️ Not in recycle bin");
				return false;
			}
			const item = vocabList[idx];
			if (!item) return false;
			const rowToDelete = item.sheetRow;

			// Immediate local update so UI & storage stay in sync without waiting or auto-reloading
			removeIndicesLocallyAfterPermanentDelete([idx], [rowToDelete]);
			showToast(`✅ Removed Display #${getDisplayNumberFromArrayIndex(idx)} from sheet`);

			try {
				const originalShowToast = showToast;
				window.showToast = function(msg) {
					if (msg && (msg.includes('failed') || msg.includes('error') || msg.includes('Error'))) {
						originalShowToast(msg);
					}
				};
				try {
					await deleteVocabByRow(rowToDelete);
				} finally {
					window.showToast = originalShowToast;
				}
				return true;
			} catch (err) {
				console.warn("Delete failed for row", rowToDelete, err);
				showToast(`❌ Delete failed: ${err.message || 'Network error'}`);
				return false;
			}
		}
		const retryFailedDeletion = permanentlyDeleteSoftDeleted;

				async function restoreAllSoftDeletedAndClose() {
					const count = softDeletedIndices.size;
					if (count === 0) {
						showToast("Recycle bin is empty");
						return;
					}
					window.__lastSelfWriteTime = Date.now();
					window.__localStateVersion = (window.__localStateVersion || 0) + 1;
					softDeletedIndices.clear();
					softDeletedData.clear();
					saveSoftDeletedStateImmediate();

					if (appMode === 'sequential') {
						const filtered = filteredList.filter(i => !softDeletedIndices.has(i) && !pendingDeletions.has(i));
						const start = 40 * normalCurrentPage;
						const end = Math.min(start + 40, filtered.length);
						sidebarIndices = filtered.slice(start, end);
						const focusPos = sidebarIndices.indexOf(normalCurrentIdx);
						sidebarFocusIdx = focusPos >= 0 ? focusPos : 0;
					}
					renderSidebarUI();
					updateDisplay();
					updateRecycleBinBadge();
					const addInput = document.getElementById('addChineseInput');
					if (addInput && window.addModalPerformSearch) {
						window.addModalPerformSearch(addInput.value);
					}
					const editInput = document.getElementById('editChineseInput');
					if (editInput && window.editModalPerformSearch) {
						window.editModalPerformSearch(editInput.value);
					}
					saveAllData();
					showToast(`↩️ Restored ${count} items`);
					const rbModal = document.querySelector('.modal-overlay[data-is-recycle-bin="true"]');
					if (rbModal) rbModal.remove();
				}

			  async function permanentlyDeleteAllSoftDeletedAndClose() {
			const count = softDeletedIndices.size;
			if (count === 0) {
				showToast("Recycle bin is empty");
				return;
			}
			if (!confirm(`⚠️ Permanently delete all ${count} items from sheet? This action cannot be undone!`)) return;

			const rowsToDelete = [];
			const validIndices = [];
			for (const idx of softDeletedIndices) {
				const item = vocabList[idx];
				if (item && item.sheetRow) {
					rowsToDelete.push(item.sheetRow);
					validIndices.push(idx);
				}
			}

			if (rowsToDelete.length === 0) {
				showToast("No valid items to delete");
				return;
			}

			const deletedCount = removeIndicesLocallyAfterPermanentDelete(validIndices, rowsToDelete);

			const rbModal = document.querySelector('.modal-overlay[data-is-recycle-bin="true"]');
			if (rbModal) rbModal.remove();
			updateRecycleBinCountInModals();

			showToast(`✅ Successfully deleted ${deletedCount} items from sheet`);

			const originalShowToast = showToast;
			try {
				window.showToast = function(msg) {
					if (msg && (msg.includes('failed') || msg.includes('error') || msg.includes('Error'))) {
						originalShowToast(msg);
					}
				};
				await deleteMultipleVocab(rowsToDelete);
			} catch (err) {
				console.error("❌ Sheet sync failed:", err);
				if (err && err.message && !err.message.includes('success')) {
					originalShowToast("⚠️ Sheet sync failed: " + err.message);
				}
			} finally {
				window.showToast = originalShowToast;
			}
		}

				function updateRecycleBinBadge() {
					const badge = document.getElementById('rbCountBadge');
					if (badge) {
						const count = softDeletedIndices.size;
						badge.textContent = count;
						badge.style.display = count > 0 ? 'inline-block' : 'none';
					}
					const btn = document.getElementById('recycleBinBtn');
					if (btn) {
						const count = softDeletedIndices.size;
						btn.innerHTML = `🗑️ Recycle Bin <span class="recycle-bin-count" id="rbCountBadge">${count}</span>`;
					}
					updateRecycleBinCountInModals();
				}

				function updateRecycleBinCountInModals() {
					const counts = document.querySelectorAll('.recycle-bin-count');
					const count = softDeletedIndices.size;
					counts.forEach(el => {
						el.textContent = count;
						el.style.display = count > 0 ? 'inline-block' : 'none';
					});
				}

				// ---- Show Recycle Bin Modal ----
			function showRecycleBinModal(keepParentModal = false) {
			const overlay = document.createElement("div");
			 overlay.className = "modal-overlay";
			overlay.dataset.isRecycleBin = "true";

			// ⚡ Always render Recycle Bin ABOVE every other modal
			overlay.style.zIndex = "40000";
			overlay.style.background = "rgba(0,0,0,0.75)";

			// ⚡ If opened from inside Add/Edit modal, dim that parent so it's still visible
			const parentModal = document.querySelector('.modal-overlay:not([data-is-recycle-bin="true"]):not([data-is-group-modal="true"])');
			if (parentModal && keepParentModal) {
				overlay._parentModalRef = parentModal;
				parentModal.style.opacity = "0.35";
				parentModal.style.pointerEvents = "none";
			}

			const hasItems = softDeletedIndices.size > 0;
			overlay.innerHTML = `
				<div class="choice-modal" style="background:#1e293b; max-width:550px; width:90%; position:relative;">
					<h3>🗑️ Recycle Bin <span class="recycle-bin-count" style="font-size:1.2rem;">${softDeletedIndices.size}</span></h3>
					<div id="recycleBinList" style="max-height:400px; overflow-y:auto; margin:16px 0; text-align:left;">
						${renderRecycleBinItems()}
					</div>
					<div id="recycleBinActions" class="rb-batch-actions" style="display:${hasItems ? 'flex' : 'none'};">
						<button id="restoreAllBtn" class="rb-restore-all">↩️ Restore All</button>
						<button id="deleteAllBtn" class="rb-delete-all">🗑️ Delete All</button>
					</div>
					<button class="choice-cancel" id="closeRecycleBinBtn">✕ Close</button>
				</div>
			`;
		document.body.appendChild(overlay);

			if (keepParentModal) {
				overlay._keepParent = true;
			}

			// ⚡ Wrap remove() so closing the Recycle Bin restores the parent Add/Edit modal
			const _rbOriginalRemove = overlay.remove.bind(overlay);
			overlay.remove = function () {
				if (overlay._parentModalRef) {
					overlay._parentModalRef.style.opacity = "1";
					overlay._parentModalRef.style.pointerEvents = "auto";
					overlay._parentModalRef = null;
				}
				_rbOriginalRemove();
			};

			overlay.onclick = (e) => {
				if (e.target === overlay) {
					overlay.remove();
				}
			};

			const closeBtn = overlay.querySelector("#closeRecycleBinBtn");
			closeBtn.onclick = () => {
				overlay.remove();
			};

			const list = overlay.querySelector("#recycleBinList");
			if (list) {
				list.addEventListener('click', function(e) {
					const restoreBtn = e.target.closest('.rb-restore');
					const deleteBtn = e.target.closest('.rb-permadel');
					const retryBtn = e.target.closest('.rb-retry');

					if (restoreBtn) {
						e.stopPropagation();
						const idx = parseInt(restoreBtn.dataset.idx);
						if (!isNaN(idx)) {
							restoreSoftDeleted(idx);
							list.innerHTML = renderRecycleBinItems();
							updateRecycleBinBadge();
							const addInput = document.getElementById('addChineseInput');
							if (addInput && window.addModalPerformSearch) {
								window.addModalPerformSearch(addInput.value);
							}
							const editInput = document.getElementById('editChineseInput');
							if (editInput && window.editModalPerformSearch) {
								window.editModalPerformSearch(editInput.value);
							}
							const actions = overlay.querySelector("#recycleBinActions");
							if (actions) actions.style.display = softDeletedIndices.size > 0 ? 'flex' : 'none';
									if (restoreAllBtn) {
				restoreAllBtn.addEventListener("click", async function(e) {
					e.stopPropagation();
					await restoreAllSoftDeletedAndClose();
					if (overlay._keepParent) {
						overlay.remove();
					}
				});
			}
						}
					}

					if (deleteBtn) {
						e.stopPropagation();
						const idx = parseInt(deleteBtn.dataset.idx);
						if (!isNaN(idx)) {
							if (softDeletedIndices.has(idx)) {
								const item = vocabList[idx];
								if (item && !confirm(`⚠️ Permanently delete Display #${getDisplayNumberFromArrayIndex(idx)} (${item.chinese || item.khmer}) from sheet?`))
									return;
							}
							deleteBtn.textContent = '⏳';
							deleteBtn.style.opacity = '0.6';

							permanentlyDeleteSoftDeleted(idx);
							list.innerHTML = renderRecycleBinItems();
							updateRecycleBinBadge();
							const actions = overlay.querySelector("#recycleBinActions");
							if (actions) actions.style.display = softDeletedIndices.size > 0 ? 'flex' : 'none';
							if (softDeletedIndices.size === 0) {
								if (overlay._keepParent) {
									overlay.remove();
								} else {
									setTimeout(() => overlay.remove(), 600);
								}
							}
						}
					}

					if (retryBtn) {
						e.stopPropagation();
						const idx = parseInt(retryBtn.dataset.idx);
						if (!isNaN(idx) && softDeletedIndices.has(idx)) {
							retryBtn.textContent = '⏳';
							retryBtn.style.opacity = '0.6';

							retryFailedDeletion(idx).then((result) => {
								if (result) {
									list.innerHTML = renderRecycleBinItems();
									updateRecycleBinBadge();
									const actions = overlay.querySelector("#recycleBinActions");
									if (actions) actions.style.display = softDeletedIndices.size > 0 ? 'flex' : 'none';
									if (softDeletedIndices.size === 0) {
										if (overlay._keepParent) {
											overlay.remove();
										} else {
											setTimeout(() => overlay.remove(), 600);
										}
									}
								} else {
									retryBtn.textContent = '⟳ Retry';
									retryBtn.style.opacity = '1';
								}
							});
						}
					}
				});
			}

			const restoreAllBtn = overlay.querySelector("#restoreAllBtn");
			if (restoreAllBtn) {
				restoreAllBtn.addEventListener("click", async function(e) {
					e.stopPropagation();
					await restoreAllSoftDeletedAndClose();
					if (overlay._keepParent) {
						overlay.remove();
					}
				});
			}

			const deleteAllBtn = overlay.querySelector("#deleteAllBtn");
			if (deleteAllBtn) {
				deleteAllBtn.addEventListener("click", async function(e) {
					e.stopPropagation();
					e.preventDefault();
					await permanentlyDeleteAllSoftDeletedAndClose();
					if (overlay.parentNode) {
						overlay.remove();
					}
				});
			}
		}

		// ===== Recycle Bin button handler (long-press to delete all) =====
		function attachRecycleBinButtonHandlers() {
			const rbBtn = document.getElementById('recycleBinBtn');
			if (!rbBtn || rbBtn._handlersAttached) return;
			rbBtn._handlersAttached = true;

			let holdTimer = null;
			let isLongPress = false;
			let longPressHandled = false;
			let pointerMoved = false;

			const startHold = function(e) {
				isLongPress = false;
				longPressHandled = false;
				pointerMoved = false;
				if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }

				holdTimer = setTimeout(async () => {
					if (pointerMoved) return;
					isLongPress = true;
					longPressHandled = true;

					await permanentlyDeleteAllSoftDeletedAndClose();
					setTimeout(() => { longPressHandled = false; }, 300);
					holdTimer = null;
				}, 500);
			};

			const endHold = function() {
				if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
				setTimeout(() => { isLongPress = false; }, 100);
			};

			const handleClick = function(e) {
				if (longPressHandled || isLongPress) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				e.stopPropagation();
				showRecycleBinModal(false);
			};

			rbBtn.addEventListener('pointerdown', startHold);
			rbBtn.addEventListener('pointerup', endHold);
			rbBtn.addEventListener('pointercancel', () => {
				if (holdTimer) clearTimeout(holdTimer);
				isLongPress = false;
				longPressHandled = false;
			});
			rbBtn.addEventListener('pointermove', () => { pointerMoved = true; });
			rbBtn.addEventListener('click', handleClick);
		}

		// ===== FUNCTION TO EDIT GROUP NAME (updates all items in that group) =====
		async function editGroupName(oldGroupName, newGroupName) {
			if (!editUnlocked) {
				return new Promise((resolve, reject) => {
					showPasswordModal(async (n) => {
						if (n) {
							try { const res = await editGroupName(oldGroupName, newGroupName);
								resolve(res); } catch (err) { reject(err); }
						} else reject(new Error('Password required'));
					});
				});
			}
			
			if (!oldGroupName || !newGroupName || oldGroupName === newGroupName) {
				showToast("⚠️ Please enter a new group name");
				return false;
			}
			
			if (oldGroupName === 'Uncategorized') {
				showToast("⚠️ Cannot rename 'Uncategorized' group");
				return false;
			}
			
			// Check if new group name already exists
			if (groupMap.has(newGroupName) && newGroupName !== oldGroupName) {
				if (!confirm(`⚠️ Group "${newGroupName}" already exists. Merge "${oldGroupName}" into "${newGroupName}"?`)) {
					return false;
				}
			}
			
			// Get all indices in the old group
			const indices = groupMap.get(oldGroupName) || [];
			if (indices.length === 0) {
				showToast("⚠️ Group is empty");
				return false;
			}
			
			// Collect all sheet rows to update
			const rowsToUpdate = [];
			for (const idx of indices) {
				const item = vocabList[idx];
				if (item && item.sheetRow) {
					rowsToUpdate.push({
						row: item.sheetRow,
						khmer: item.khmer,
						chinese: item.chinese,
						group: newGroupName
					});
				}
			}
			
			if (rowsToUpdate.length === 0) {
				showToast("No valid rows to update");
				return false;
			}
			
			// ============================================================
			// ===== IMMEDIATE UI UPDATE (like Delete All) =====
			// ============================================================
			
			// Update all vocab items in the group
			for (const idx of indices) {
				if (vocabList[idx]) {
					vocabList[idx].group = newGroupName;
				}
			}
			
			// Rebuild group map
			buildGroupMap();
			
			// Apply filter (if we were filtering on the old group, switch to new group)
			if (groupFilter === oldGroupName) {
				groupFilter = newGroupName;
				safeSetItem('groupFilter', groupFilter);
			}
			
			applyGroupFilter();
			
			// ===== IMMEDIATE UI REFRESH (same as Delete All) =====
			renderSidebarUI();
			updateRecycleBinBadge();
			updateStatusBar();
			
			// Update vocabSearchResults IMMEDIATELY (Add modal)
			const addInput = document.getElementById('addChineseInput');
			if (addInput && window.addModalPerformSearch) {
				setTimeout(() => {
					window.addModalPerformSearch(addInput.value);
				}, 10);
			}
			
			// Update Edit modal search results
			const editInput = document.getElementById('editChineseInput');
			if (editInput && window.editModalPerformSearch) {
				setTimeout(() => {
					window.editModalPerformSearch(editInput.value);
				}, 10);
			}

			// Update remembered group and any open group inputs if they matched oldGroupName
			if (safeGetItem('vocabMaster_RememberedGroup', '') === oldGroupName) {
				safeSetItem('vocabMaster_RememberedGroup', newGroupName);
			}
			const openAddGroupInput = document.getElementById('addGroupInput');
			if (openAddGroupInput && openAddGroupInput.value.trim() === oldGroupName) {
				openAddGroupInput.value = newGroupName;
			}
			const openEditGroupInput = document.getElementById('editGroupInput');
			if (openEditGroupInput && openEditGroupInput.value.trim() === oldGroupName) {
				openEditGroupInput.value = newGroupName;
			}
			
			saveAllData(true);
			
			// Show success message immediately (like Delete All)
			showToast(`📁 Renamed "${oldGroupName}" → "${newGroupName}" (${indices.length} items)`);
			
			// ============================================================
			// ===== SEND API REQUEST IN BACKGROUND (like Delete All) =====
			// ============================================================
			const originalShowToast = showToast;
			let successCount = 0;
			let failCount = 0;
			
			try {
				// Suppress all toast messages from API (only show errors)
				window.showToast = function(msg) {
					if (msg.includes('failed') || msg.includes('error') || msg.includes('Error')) {
						originalShowToast(msg);
					}
				};
				
				// Update each row with the new group name
				for (const item of rowsToUpdate) {
					try {
						await updateVocabByRow(item.row, item.khmer, item.chinese, newGroupName);
						successCount++;
						console.log(`✅ Updated row ${item.row} to group "${newGroupName}"`);
					} catch (err) {
						failCount++;
						console.error(`❌ Failed to update row ${item.row}:`, err);
					}
				}
				
				window.showToast = originalShowToast;
				
				if (failCount === 0) {
					console.log(`✅ Updated all ${successCount} rows to group "${newGroupName}"`);
				} else {
					console.log(`⚠️ Updated ${successCount} rows, ${failCount} failed`);
					// Only show error if there were failures
					if (failCount > 0 && successCount === 0) {
						showToast(`⚠️ Failed to sync group changes to sheet`);
					}
				}
			} catch (err) {
				window.showToast = originalShowToast;
				if (err.message && !err.message.includes('success')) {
					showToast(`⚠️ Background sync failed: ${err.message}`);
				}
				console.error("Background update error:", err);
			}
			
			return true;
		}

		// ===== FUNCTION TO SHOW GROUP EDIT MODAL =====
		function showEditGroupModal() {
			if (groupMap.size === 0) {
				showToast("No groups to edit");
				return;
			}
			
			// Get all groups except "Uncategorized"
			const groups = Array.from(groupMap.keys())
				.filter(g => g !== 'Uncategorized')
				.sort();
			
			if (groups.length === 0) {
				showToast("No editable groups found (only 'Uncategorized' exists)");
				return;
			}
			
			const overlay = document.createElement("div");
			overlay.className = "modal-overlay";
			overlay.innerHTML = `
				<div class="choice-modal" style="background:#1e293b; max-width:450px; width:90%; position:relative;">
					<h3>📁 Edit Group Name</h3>
					<div style="margin:16px 0; text-align:left;">
						<label style="color:#94a3b8; font-size:0.8rem; font-weight:600; display:block; margin-bottom:6px;">Select Group:</label>
						<select id="groupSelectEdit" style="width:100%; padding:12px; border-radius:12px; border:1px solid rgba(255,255,255,0.15); background:rgba(0,0,0,0.4); color:#fff; font-size:0.9rem; margin-bottom:12px;">
							${groups.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)} (${groupMap.get(g).length} items)</option>`).join('')}
						</select>
						<label style="color:#94a3b8; font-size:0.8rem; font-weight:600; display:block; margin-bottom:6px;">New Group Name:</label>
						<div style="position:relative;">
							<input id="newGroupNameInput" placeholder="Enter new group name..." style="width:100%; padding:12px 38px 12px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.15); background:rgba(0,0,0,0.4); color:#fff; font-size:0.9rem; box-sizing:border-box;">
							<button id="clearNewGroupNameBtn" type="button" title="Clear" style="position:absolute; right:8px; top:50%; transform:translateY(-50%); background:transparent; border:none; font-size:1rem; cursor:pointer; color:#94a3b8; padding:4px 8px; border-radius:50%; line-height:1;">✕</button>
						</div>
					</div>
					<div class="edit-group-buttons">
						<button id="confirmGroupEditBtn" style="background:#10b981; color:#fff; border:none; padding:12px 24px; border-radius:40px; font-weight:700; cursor:pointer; flex:1;">✅ Rename Group</button>
						<button id="cancelGroupEditBtn" style="background:#475569; color:#fff; border:none; padding:12px 24px; border-radius:40px; font-weight:700; cursor:pointer; flex:1;">Cancel</button>
					</div>
					<button id="closeEditGroupBtn" style="position:absolute; top:-45px; left:50%; transform:translateX(-50%); background:#475569; color:#fff; border:none; border-radius:60px; width:40px; height:40px; font-size:1.5rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.3); transition:all .2s; z-index:10;">✕</button>
				</div>
			`;
			document.body.appendChild(overlay);
			
			const groupSelect = overlay.querySelector("#groupSelectEdit");
			const newNameInput = overlay.querySelector("#newGroupNameInput");
			const clearNewNameBtn = overlay.querySelector("#clearNewGroupNameBtn");
			const confirmBtn = overlay.querySelector("#confirmGroupEditBtn");
			const cancelBtn = overlay.querySelector("#cancelGroupEditBtn");
			const closeBtn = overlay.querySelector("#closeEditGroupBtn");
			if (clearNewNameBtn) {
				clearNewNameBtn.addEventListener("click", (ev) => {
					ev.preventDefault();
					ev.stopPropagation();
					newNameInput.value = "";
					newNameInput.focus();
				});
			}
			
			// Auto-focus the new name input
			setTimeout(() => newNameInput.focus(), 100);
			
			// Pre-fill with selected group name
			groupSelect.addEventListener('change', function() {
				newNameInput.value = this.value;
				newNameInput.focus();
			});
			
			// Auto-fill on select
			const selectedGroup = groupSelect.value;
			if (selectedGroup) {
				newNameInput.value = selectedGroup;
			}
			
			const handleConfirm = async () => {
				const oldGroup = groupSelect.value;
				const newGroup = newNameInput.value.trim();
				
				if (!newGroup) {
					showToast("⚠️ Please enter a new group name");
					return;
				}
				
				if (newGroup === oldGroup) {
					showToast("⚠️ New name is the same as old name");
					return;
				}
				
				if (newGroup === 'Uncategorized') {
					showToast("⚠️ Cannot rename to 'Uncategorized'");
					return;
				}
				
				overlay.remove();
				await editGroupName(oldGroup, newGroup);
			};
			
			confirmBtn.onclick = () => showPasswordProtectionModal(handleConfirm, "rename group");
			cancelBtn.onclick = () => overlay.remove();
			closeBtn.onclick = () => overlay.remove();
			overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
			
			// Enter key to confirm
			newNameInput.addEventListener('keypress', (e) => {
				if (e.key === 'Enter') {
					e.preventDefault();
					confirmBtn.click();
				}
			});
		}

		function showEditGroupModalWithPreset(presetGroup, keepParentModal = false) {
			if (groupMap.size === 0) {
				showToast("No groups to edit");
				return;
			}
			
			const groups = Array.from(groupMap.keys())
				.filter(g => g !== 'Uncategorized')
				.sort();
			
			if (groups.length === 0) {
				showToast("No editable groups found (only 'Uncategorized' exists)");
				return;
			}
			
			const overlay = document.createElement("div");
			overlay.className = "modal-overlay";
			overlay.innerHTML = `
				<div class="choice-modal" style="background:#1e293b; max-width:450px; width:90%; position:relative;">
					<h3>📁 Edit Group Name</h3>
					<div style="margin:16px 0; text-align:left;">
						<label style="color:#94a3b8; font-size:0.8rem; font-weight:600; display:block; margin-bottom:6px;">Select Group:</label>
						<select id="groupSelectEdit" style="width:100%; padding:12px; border-radius:12px; border:1px solid rgba(255,255,255,0.15); background:rgba(0,0,0,0.4); color:#fff; font-size:0.9rem; margin-bottom:12px;">
							${groups.map(g => `<option value="${escapeHtml(g)}" ${g === presetGroup ? 'selected' : ''}>${escapeHtml(g)} (${groupMap.get(g).length} items)</option>`).join('')}
						</select>
						<label style="color:#94a3b8; font-size:0.8rem; font-weight:600; display:block; margin-bottom:6px;">New Group Name:</label>
						<div style="position:relative;">
							<input id="newGroupNameInput" placeholder="Enter new group name..." style="width:100%; padding:12px 38px 12px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.15); background:rgba(0,0,0,0.4); color:#fff; font-size:0.9rem; box-sizing:border-box;">
							<button id="clearNewGroupNamePresetBtn" type="button" title="Clear" style="position:absolute; right:8px; top:50%; transform:translateY(-50%); background:transparent; border:none; font-size:1rem; cursor:pointer; color:#94a3b8; padding:4px 8px; border-radius:50%; line-height:1;">✕</button>
						</div>
					</div>
					<div class="edit-group-buttons">
						<button id="confirmGroupEditBtn" style="background:#10b981; color:#fff; border:none; padding:12px 24px; border-radius:40px; font-weight:700; cursor:pointer; flex:1;">✅ Rename Group</button>
						<button id="cancelGroupEditBtn" style="background:#475569; color:#fff; border:none; padding:12px 24px; border-radius:40px; font-weight:700; cursor:pointer; flex:1;">Cancel</button>
					</div>
					<button id="closeEditGroupBtn" style="position:absolute; top:-45px; left:50%; transform:translateX(-50%); background:#475569; color:#fff; border:none; border-radius:60px; width:40px; height:40px; font-size:1.5rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.3); transition:all .2s; z-index:10;">✕</button>
				</div>
			`;
			document.body.appendChild(overlay);
			
			const groupSelect = overlay.querySelector("#groupSelectEdit");
			const newNameInput = overlay.querySelector("#newGroupNameInput");
			const clearNewNamePresetBtn = overlay.querySelector("#clearNewGroupNamePresetBtn");
			const confirmBtn = overlay.querySelector("#confirmGroupEditBtn");
			const cancelBtn = overlay.querySelector("#cancelGroupEditBtn");
			const closeBtn = overlay.querySelector("#closeEditGroupBtn");
			if (clearNewNamePresetBtn) {
				clearNewNamePresetBtn.addEventListener("click", (ev) => {
					ev.preventDefault();
					ev.stopPropagation();
					newNameInput.value = "";
					newNameInput.focus();
				});
			}
			
			if (presetGroup) {
				newNameInput.value = presetGroup;
				setTimeout(() => newNameInput.focus(), 100);
				newNameInput.setSelectionRange(0, newNameInput.value.length);
			}
			
			groupSelect.addEventListener('change', function() {
				newNameInput.value = this.value;
				newNameInput.focus();
				newNameInput.setSelectionRange(0, newNameInput.value.length);
			});
			
			const handleConfirm = async () => {
				const oldGroup = groupSelect.value;
				const newGroup = newNameInput.value.trim();
				
				if (!newGroup) {
					showToast("⚠️ Please enter a new group name");
					return;
				}
				
				if (newGroup === oldGroup) {
					showToast("⚠️ New name is the same as old name");
					return;
				}
				
				if (newGroup === 'Uncategorized') {
					showToast("⚠️ Cannot rename to 'Uncategorized'");
					return;
				}
				
				overlay.remove();
				await editGroupName(oldGroup, newGroup);
			};
			
			confirmBtn.onclick = () => showPasswordProtectionModal(handleConfirm, "rename group");
			cancelBtn.onclick = () => overlay.remove();
			closeBtn.onclick = () => overlay.remove();
			overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
			
			newNameInput.addEventListener('keypress', (e) => {
				if (e.key === 'Enter') {
					e.preventDefault();
					confirmBtn.click();
				}
			});
		}
		// Store reference to the parent modal
		let parentModalRef = null;

		function showEditGroupModalOnTop(presetGroup) {
			// Find the current modal overlay (the parent edit/add modal)
			const currentModal = document.querySelector('.modal-overlay:not([data-is-group-modal="true"])');
			if (currentModal) {
				// Store reference to parent modal
				parentModalRef = currentModal;
				// Keep it visible but dim it
				currentModal.style.opacity = '0.4';
				currentModal.style.pointerEvents = 'none';
			}
			
			// Remove any existing group modal
			const existingGroupModal = document.querySelector('.modal-overlay[data-is-group-modal="true"]');
			if (existingGroupModal) {
				existingGroupModal.remove();
			}
			
			if (groupMap.size === 0) {
				showToast("No groups to edit");
				return;
			}
			
			const groups = Array.from(groupMap.keys())
				.filter(g => g !== 'Uncategorized')
				.sort();
			
			if (groups.length === 0) {
				showToast("No editable groups found (only 'Uncategorized' exists)");
				return;
			}
			
			const overlay = document.createElement("div");
			overlay.className = "modal-overlay";
			overlay.dataset.isGroupModal = "true";
			overlay.style.zIndex = "30000";
			overlay.style.background = "rgba(0,0,0,0.5)";
			overlay.innerHTML = `
				<div class="choice-modal" style="background:#1e293b; max-width:450px; width:90%; position:relative; pointer-events:auto;" onclick="event.stopPropagation();">
					<h3>📁 Edit Group Name</h3>
					<div style="margin:16px 0; text-align:left;">
						<label style="color:#94a3b8; font-size:0.8rem; font-weight:600; display:block; margin-bottom:6px;">Select Group:</label>
						<select id="groupSelectEditTop" style="width:100%; padding:12px; border-radius:12px; border:1px solid rgba(255,255,255,0.15); background:rgba(0,0,0,0.4); color:#fff; font-size:0.9rem; margin-bottom:12px;">
							${groups.map(g => `<option value="${escapeHtml(g)}" ${g === presetGroup ? 'selected' : ''}>${escapeHtml(g)} (${groupMap.get(g).length} items)</option>`).join('')}
						</select>
						<label style="color:#94a3b8; font-size:0.8rem; font-weight:600; display:block; margin-bottom:6px;">New Group Name:</label>
						<div style="position:relative;">
							<input id="newGroupNameInputTop" placeholder="Enter new group name..." style="width:100%; padding:12px 38px 12px 12px; border-radius:12px; border:1px solid rgba(255,255,255,0.15); background:rgba(0,0,0,0.4); color:#fff; font-size:0.9rem; box-sizing:border-box;">
							<button id="clearNewGroupNameTopBtn" type="button" title="Clear" style="position:absolute; right:8px; top:50%; transform:translateY(-50%); background:transparent; border:none; font-size:1rem; cursor:pointer; color:#94a3b8; padding:4px 8px; border-radius:50%; line-height:1;">✕</button>
						</div>
					</div>
					<div class="edit-group-buttons">
						<button id="confirmGroupEditTopBtn" style="background:#10b981; color:#fff; border:none; padding:12px 24px; border-radius:40px; font-weight:700; cursor:pointer; flex:1;">✅ Rename Group</button>
						<button id="cancelGroupEditTopBtn" style="background:#475569; color:#fff; border:none; padding:12px 24px; border-radius:40px; font-weight:700; cursor:pointer; flex:1;">Cancel</button>
					</div>
					<button id="closeEditGroupTopBtn" style="position:absolute; top:-45px; left:50%; transform:translateX(-50%); background:#475569; color:#fff; border:none; border-radius:60px; width:40px; height:40px; font-size:1.5rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.3); transition:all .2s; z-index:10;">✕</button>
				</div>
			`;
			document.body.appendChild(overlay);
			
			const groupSelect = overlay.querySelector("#groupSelectEditTop");
			const newNameInput = overlay.querySelector("#newGroupNameInputTop");
			const clearNewNameTopBtn = overlay.querySelector("#clearNewGroupNameTopBtn");
			const confirmBtn = overlay.querySelector("#confirmGroupEditTopBtn");
			const cancelBtn = overlay.querySelector("#cancelGroupEditTopBtn");
			const closeBtn = overlay.querySelector("#closeEditGroupTopBtn");
			if (clearNewNameTopBtn) {
				clearNewNameTopBtn.addEventListener("click", (ev) => {
					ev.preventDefault();
					ev.stopPropagation();
					newNameInput.value = "";
					newNameInput.focus();
				});
			}
			
			if (presetGroup) {
				newNameInput.value = presetGroup;
				setTimeout(() => newNameInput.focus(), 100);
				newNameInput.setSelectionRange(0, newNameInput.value.length);
			}
			
			groupSelect.addEventListener('change', function() {
				newNameInput.value = this.value;
				newNameInput.focus();
				newNameInput.setSelectionRange(0, newNameInput.value.length);
			});
			
			// Function to restore the parent modal
			const restoreParentModal = () => {
				if (parentModalRef) {
					parentModalRef.style.opacity = '1';
					parentModalRef.style.pointerEvents = 'auto';
					parentModalRef = null;
				}
			};
			
			const handleConfirm = async () => {
				const oldGroup = groupSelect.value;
				const newGroup = newNameInput.value.trim();
				
				if (!newGroup) {
					showToast("⚠️ Please enter a new group name");
					return;
				}
				
				if (newGroup === oldGroup) {
					showToast("⚠️ New name is the same as old name");
					return;
				}
				
				if (newGroup === 'Uncategorized') {
					showToast("⚠️ Cannot rename to 'Uncategorized'");
					return;
				}
				
				overlay.remove();
				restoreParentModal();
				await editGroupName(oldGroup, newGroup);
			};
			
			confirmBtn.onclick = () => showPasswordProtectionModal(handleConfirm, "rename group");
			
			cancelBtn.onclick = function(e) {
				e.stopPropagation();
				overlay.remove();
				restoreParentModal();
			};
			
			closeBtn.onclick = function(e) {
				e.stopPropagation();
				overlay.remove();
				restoreParentModal();
			};
			
			overlay.onclick = function(e) {
				if (e.target === overlay) {
					overlay.remove();
					restoreParentModal();
				}
			};
			
			newNameInput.addEventListener('keypress', (e) => {
				if (e.key === 'Enter') {
					e.preventDefault();
					confirmBtn.click();
				}
			});
			
			// Escape key closes only the group modal
			const escHandler = function(e) {
				if (e.key === 'Escape') {
					const groupModal = document.querySelector('.modal-overlay[data-is-group-modal="true"]');
					if (groupModal) {
						groupModal.remove();
						restoreParentModal();
						document.removeEventListener('keydown', escHandler);
					}
				}
			};
			document.addEventListener('keydown', escHandler);
		}


				function renderRecycleBinItems() {
					if (softDeletedIndices.size === 0) {
						return '<div class="recycle-bin-empty">✨ Recycle bin is empty</div>';
					}
					let html = '';
					const sorted = Array.from(softDeletedIndices).sort((a, b) => a - b);
					for (const idx of sorted) {
						const data = softDeletedData.get(idx) || vocabList[idx];
						if (!data) continue;
						const displayNum = getDisplayNumberFromArrayIndex(idx);
						const chinese = data.chinese || '';
						const khmer = data.khmer || '';
						html += `
			<div class="recycle-bin-item" id="rb-item-${idx}">
				<div class="rb-text">
					<div class="rb-zh">#${displayNum} ${chinese}</div>
					<div class="rb-km">${khmer}</div>
				</div>
				<div class="rb-actions">
					<button class="rb-restore" data-idx="${idx}">↩️ Restore</button>
					<button class="rb-permadel" data-idx="${idx}">🗑️ Delete</button>
					<button class="rb-retry" data-idx="${idx}" style="background:#f59e0b; color:#fff; border:none; border-radius:30px; padding:6px 14px; font-weight:700; font-size:0.75rem; cursor:pointer; display:none;">⟳ Retry</button>
				</div>
			</div>
		`;
					}
					return html;
				}

				// ---- Modified delete handlers to use soft delete ----
				window.deleteFromAddSearch = function(idx, row, searchQuery) {
					softDeleteVocab(idx, row);
					const addInput = document.getElementById('addChineseInput');
					if (addInput && window.addModalPerformSearch) {
						window.addModalPerformSearch(addInput.value);
					}
					renderSidebarUI();
				};

				window.deleteFromEditSearch = function(idx, row, searchQuery) {
					softDeleteVocab(idx, row);
					const editInput = document.getElementById('editChineseInput');
					if (editInput && window.editModalPerformSearch) {
						window.editModalPerformSearch(editInput.value);
					}
					renderSidebarUI();
				};

				// ---- FIXED PAGINATION HANDLING ----
				function attachPaginationHandlers(container) {
					const prevBtn = container ? container.querySelector('#prevPageBtnSide') : document.getElementById('prevPageBtnSide');
					const nextBtn = container ? container.querySelector('#nextPageBtnSide') : document.getElementById('nextPageBtnSide');
					const jumpInput = container ? container.querySelector('#pageJumpInput') : document.getElementById('pageJumpInput');

					if (prevBtn && !prevBtn._handlersAttached) {
						const newPrev = prevBtn.cloneNode(true);
						prevBtn.parentNode.replaceChild(newPrev, prevBtn);
						newPrev._handlersAttached = true;
						newPrev.addEventListener('click', function(e) {
							e.preventDefault();
							e.stopPropagation();
							const filtered = filterVocabBySearch(vocabList).filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
							if (normalCurrentPage > 0) {
								normalCurrentPage--;
								renderNormalSidebar();
								setTimeout(syncPageInput, 50);
							}
						});
					}

					if (nextBtn && !nextBtn._handlersAttached) {
						const newNext = nextBtn.cloneNode(true);
						nextBtn.parentNode.replaceChild(newNext, nextBtn);
						newNext._handlersAttached = true;
						newNext.addEventListener('click', function(e) {
							e.preventDefault();
							e.stopPropagation();
							const filtered = filterVocabBySearch(vocabList).filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
							const totalPages = Math.ceil(filtered.length / 40);
							if (normalCurrentPage + 1 < totalPages) {
								normalCurrentPage++;
								renderNormalSidebar();
								setTimeout(syncPageInput, 50);
							}
						});
					}

					if (jumpInput && !jumpInput._handlersAttached) {
						const newJump = jumpInput.cloneNode(true);
						jumpInput.parentNode.replaceChild(newJump, jumpInput);
						newJump._handlersAttached = true;
						const handleJump = function() {
							let val = parseInt(this.value);
							const filtered = filterVocabBySearch(vocabList).filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
							const maxPages = Math.ceil(filtered.length / 40) || 1;
							if (isNaN(val) || val < 1) val = 1;
							if (val > maxPages) val = maxPages;
							const newPage = val - 1;
							if (newPage !== normalCurrentPage) {
								normalCurrentPage = newPage;
								renderNormalSidebar();
								setTimeout(syncPageInput, 50);
							}
							this.value = normalCurrentPage + 1;
						};
						newJump.addEventListener('change', handleJump);
						newJump.addEventListener('keypress', function(ev) {
							if (ev.key === 'Enter') {
								ev.preventDefault();
								handleJump.call(this);
							}
						});
					}
				}

				function syncPageInput() {
			const input = document.getElementById('pageJumpInput');
			if (input) {
				const filtered = filteredList.filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
				const totalPages = Math.ceil(filtered.length / 40) || 1;
				input.value = normalCurrentPage + 1;
				input.max = totalPages;
				
				// Update the pagination info text - REMOVED WORD COUNT
				const paginationInfo = document.querySelector('.pagination-info');
				if (paginationInfo) {
					const totalItems = filtered.length;
					paginationInfo.innerHTML = `
						<input type="number" id="pageJumpInput" class="pagination-input" min="1" max="${totalPages}" value="${normalCurrentPage+1}" style="width:50px; text-align:center; background:transparent; border:1px solid var(--border); border-radius:4px; color:var(--text-primary); font-size:.75rem; padding:2px 4px;">
						/ ${totalPages}
					`;
					// Re-attach event listener to the new input
					const newJump = document.getElementById('pageJumpInput');
					if (newJump) {
						const handleJump = function() {
							let val = parseInt(this.value);
							const filtered = filteredList.filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
							const maxPages = Math.ceil(filtered.length / 40) || 1;
							if (isNaN(val) || val < 1) val = 1;
							if (val > maxPages) val = maxPages;
							const newPage = val - 1;
							if (newPage !== normalCurrentPage) {
								normalCurrentPage = newPage;
								renderNormalSidebar();
								setTimeout(syncPageInput, 50);
							}
							this.value = normalCurrentPage + 1;
						};
						newJump.addEventListener('change', handleJump);
						newJump.addEventListener('keypress', function(ev) {
							if (ev.key === 'Enter') {
								ev.preventDefault();
								handleJump.call(this);
							}
						});
						newJump.addEventListener('blur', function() {
							this.value = normalCurrentPage + 1;
						});
						newJump.addEventListener('touchstart', function(e) {
							this.focus();
						}, { passive: true });
					}
				}
			}
		}

		   function renderSidebarUI(e = !0) {
			const t = document.getElementById("sidebarList"),
				n = currentSearchInputElement ? currentSearchInputElement.value : searchTerm;
			t.innerHTML = "";

			const o = document.createElement("div");
			o.className = "vocab-header";
			o.innerHTML = `
				<div class="choice-search-area" style="position: relative; display: flex; align-items: center; gap: 6px;">
					<button id="manualSearchBtn" style="background:var(--accent); border:none; border-radius:40px; width:36px; height:36px; color:white; font-weight:bold; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">🔍</button>
					<input type="text" id="choiceSearchInput" style="flex:1;" value="${escapeHtml(n)}">
					<button class="search-clear-btn" id="searchClearBtn" title="Clear search" style="right:8px;">✕</button>
					<div class="sidebar-search-results" id="sidebarSearchResults"></div>
				</div>
				<div class="mode-and-filter-row" id="modeAndFilterRow" style="display: flex; align-items: center; gap: 8px; margin-top: 4px; flex-wrap: nowrap;">
					<div class="mode-icons-container" id="modeIconsContainer" style="display: flex; gap: 6px; flex-shrink: 0;">
						<button id="modeRandomIconHeader" class="mode-icon-small ${"random"===appMode?"active":""}" style="font-size:1rem; padding:4px 10px;">🎲</button>
						<button id="modeNormalIconHeader" class="mode-icon-small ${"sequential"===appMode?"active":""}" style="font-size:1rem; padding:4px 10px;">📋</button>
					</div>
		<div id="groupFilterArea" style="flex: 1; min-width: 0; display: flex; align-items: center; gap: 4px; justify-content: flex-end;">
			<button id="openSheetRowBtn" style="
				background: #10b981;
				border: none;
				border-radius: 20px;
				padding: 4px 10px;
				font-size: 0.6rem;
				color: white;
				font-weight: 600;
				cursor: pointer;
				flex-shrink: 0;
				transition: all .2s;
			" title="Open current row in Google Sheet">📊</button>
			<button id="editGroupNameBtn" style="
				background: #8b5cf6;
				border: none;
				border-radius: 20px;
				padding: 4px 10px;
				font-size: 0.6rem;
				color: white;
				font-weight: 600;
				cursor: pointer;
				flex-shrink: 0;
				transition: all .2s;
			">✏️ Group</button>    <select id="groupFilterSelect" style="
				background: var(--tab-bg);
				color: var(--text-primary);
				border: 1px solid var(--border);
				border-radius: 20px;
				padding: 4px 10px;
				font-size: 0.7rem;
				min-width: 120px;
				max-width: 140px;
				cursor: pointer;
				transition: all .2s;
				flex-shrink: 1;
			">
				<option value="__ALL__">📂 All</option>
			</select>
		</div>
				</div>
				<div id="paginationContainer"></div>`;
			t.appendChild(o);

			const i = o.querySelector("#choiceSearchInput"),
				a = o.querySelector("#manualSearchBtn"),
				r = o.querySelector("#searchClearBtn"),
				s = o.querySelector("#sidebarSearchResults");
			currentSearchInputElement = i;
			let l = null;
			const d = () => { null === previousWordBeforeSearch && sidebarIndices.length > 0 && sidebarFocusIdx <
					sidebarIndices.length && (previousWordBeforeSearch = sidebarIndices[sidebarFocusIdx]) };
			const c = () => {
				if (l && clearTimeout(l), !i.value.trim()) return s.style.display = "none", void(s.innerHTML = "");
				l = setTimeout(() => {
					const e = i.value.trim().toLowerCase();
					if (!e) { s.style.display = "none";
						s.innerHTML = ""; return }
					const matches = [];
					for (let idx = 0; idx < vocabList.length; idx++) {
						if (pendingDeletions.has(idx)) continue;
						const item = vocabList[idx];
						const score = getRelevanceScore(item, e);
						if (score > 0) {
							matches.push({ idx, score });
						}
					}
					matches.sort((a, b) => b.score - a.score);
					if (0 === matches.length) { s.innerHTML =
							'<div class="result-item" style="opacity:0.7;">No matches</div>';
						s.style.display = "block"; return }
					s.innerHTML = matches.map(({ idx }) =>
						`<div class="result-item" data-index="${idx}">
								<div class="result-chinese">${escapeHtml(vocabList[idx].chinese)}</div>
								<div class="result-khmer">${escapeHtml(vocabList[idx].khmer)}</div>
							</div>`
					).join("");
					s.style.display = "block";
					s.querySelectorAll(".result-item").forEach((e => {
						e.addEventListener("click", (t => {
							t.stopPropagation();
							const n = parseInt(e.dataset.index);
							if (!isNaN(n) && vocabList[n] && !pendingDeletions.has(n) && !softDeletedIndices
								.has(n)) {
								searchTerm = "";
								i.value = "";
								s.style.display = "none";
								loadWordByMode(n, true);
								blurSearchInput();
							} else if (softDeletedIndices.has(n)) {
								showToast("⚠️ This word is in the recycle bin");
							}
						}));
					}));
				}, 300);
			};
			const m = () => {
				const e = i.value.trim();
				if (l && clearTimeout(l), null === previousWordBeforeSearch && "" === searchTerm && "" !== e && d(),
					searchTerm = e, ("normal" === appMode || "sequential" === appMode)) { normalCurrentPage = 0;
					normalCurrentIdx = 0;
					renderNormalSidebar(); } else if ("" === searchTerm.trim()) { if (null !== previousWordBeforeSearch &&
						vocabList[previousWordBeforeSearch] && !pendingDeletions.has(previousWordBeforeSearch) && !softDeletedIndices
						.has(previousWordBeforeSearch)) {
						loadWordByMode(previousWordBeforeSearch, !0);
						previousWordBeforeSearch = null } else if (sidebarIndices.length && void 0 !== sidebarIndices[
							sidebarFocusIdx] && !pendingDeletions.has(sidebarIndices[sidebarFocusIdx]) && !softDeletedIndices
							.has(sidebarIndices[sidebarFocusIdx]))
					renderRandomSidebar(sidebarIndices[sidebarFocusIdx]);
					else vocabList.length ? pickRandom() : renderSidebarUI(!0) } else { const t = filterVocabBySearch(
						vocabList).filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx))
						.map((e => vocabList.findIndex((t => t === e)))); if (t.length) { sidebarIndices = t;
						sidebarFocusIdx = 0;
						renderSidebarUI(!0); if (sidebarIndices.length > 0) loadWordByMode(sidebarIndices[0], !0) } else { sidebarIndices =
							[];
						renderSidebarUI(!0);
						updateChineseDisplay("");
						document.getElementById("khmerWord").innerText = "" } }
				s.style.display = "none";
			};
			i.addEventListener("input", c);
			i.addEventListener("keypress", (e => { if (e.key === "Enter") { e.preventDefault();
					m() } }));
			a.addEventListener("click", (e => { e.preventDefault();
				m() }));
			r.addEventListener("click", (e => {
				e.preventDefault();
				e.stopPropagation();
				i.value = "";
				searchTerm = "";
				s.style.display = "none";
				if (null !== previousWordBeforeSearch && vocabList[previousWordBeforeSearch] && !pendingDeletions
					.has(previousWordBeforeSearch) && !softDeletedIndices.has(previousWordBeforeSearch)) {
					loadWordByMode(previousWordBeforeSearch, !0);
					previousWordBeforeSearch = null;
				} else if ("normal" === appMode || "sequential" === appMode) {
					normalCurrentPage = 0;
					normalCurrentIdx = 0;
					renderNormalSidebar();
				} else if (sidebarIndices.length && void 0 !== sidebarIndices[sidebarFocusIdx] && !pendingDeletions
					.has(sidebarIndices[sidebarFocusIdx]) && !softDeletedIndices.has(sidebarIndices[
					sidebarFocusIdx])) {
					renderRandomSidebar(sidebarIndices[sidebarFocusIdx]);
				} else {
					vocabList.length ? pickRandom() : renderSidebarUI(!0);
				}
				i.focus();
			}));
			if (!window._sidebarSearchOutsideClickAttached) {
				window._sidebarSearchOutsideClickAttached = true;
				document.addEventListener("click", function(ev) {
					const res = document.getElementById("sidebarSearchResults");
					const inp = document.getElementById("choiceSearchInput");
					const btn = document.getElementById("manualSearchBtn");
					if (res && !res.contains(ev.target) && ev.target !== inp && ev.target !== btn) {
						res.style.display = "none";
					}
				});
			}
			   document.getElementById("modeRandomIconHeader")?.addEventListener("click", function(e) {
				e.stopPropagation();
				if ("random" !== appMode) {
					toggleAppMode();
					setTimeout(reattachGroupFilterListener, 50);
				}
			});
			document.getElementById("modeNormalIconHeader")?.addEventListener("click", function(e) {
				e.stopPropagation();
				if ("sequential" !== appMode) {
					toggleAppMode();
					setTimeout(reattachGroupFilterListener, 50);
				}
			});
			updatePaginationControlsInside(o.querySelector("#paginationContainer"));
			let u = sidebarIndices;
			if ((appMode === "sequential" || appMode === "normal") && searchTerm) u = filterVocabBySearch(vocabList).filter(idx => !pendingDeletions
				.has(idx) && !softDeletedIndices.has(idx)).map((e => vocabList.findIndex((t => t === e))));
			else "random" === appMode && searchTerm && "" !== searchTerm.trim() && (u = sidebarIndices);
			u = dedupeIndices(u).filter(idx => !pendingDeletions.has(idx));
				let batchHTML = '';
			for (let e = 0; e < u.length; e++) {
				const n = u[e];
				if (!vocabList[n]) continue;
				const a = getDisplayNumberFromArrayIndex(n);
				const r = vocabList[n].sheetRow;
				const s = editUnlocked ? "" : "disabled";
				const isDeleted = softDeletedIndices.has(n);
				const isActive = (appMode === "sequential" || appMode === "normal") ? (n === normalCurrentIdx) : (e === sidebarFocusIdx);
				const delBadge = isDeleted ? '<span class="deleted-badge">🗑️</span>' : '';
				const groupLabel = vocabList[n].group || '';
				batchHTML += `<div class="vocab-item ${isActive ? 'active' : ''}${isDeleted ? ' deleted' : ''}"
						data-idx="${n}" data-row="${r}"
						data-chinese="${escapeHtml(vocabList[n].chinese)}"
						data-khmer="${escapeHtml(vocabList[n].khmer)}">
					<div class="side-number-col">
						<div class="side-number">#${a}</div>
						<div class="side-icons-row">
			<button class="edit-side-icon ${s}" title="Edit">✏️</button>
			<button class="delete-side-icon ${s}" title="Delete">🗑️</button>
		</div>
					</div>
					<div class="word-wrapper">
						<span class="side-zh">${escapeHtml(vocabList[n].chinese)} ${delBadge}</span>
						<span class="side-km">${escapeHtml(vocabList[n].khmer)}</span>
						${groupLabel ? `<span class="side-group">${escapeHtml(groupLabel)}</span>` : ''}
					</div>
				</div>`;
			}
			t.insertAdjacentHTML('beforeend', batchHTML);

		  applySidebarStyles();
			scrollToActiveSidebarItem();
			updateRecycleBinBadge();
			updateStatusBar();
			attachSidebarDelegation();
			
			   // Update the group filter select options (single source of truth)
			updateFilterSelect();
			// Set the correct value
			const groupSelect = document.getElementById('groupFilterSelect');
			if (groupSelect) {
				groupSelect.value = groupFilter;
				// Single event listener
				groupSelect.onchange = function() {
					setGroupFilter(this.value);
				};
			}

			// ⚡ Open sheet row button handler (📊 button next to Group button)
			const openRowBtn = document.getElementById('openSheetRowBtn');
			if (openRowBtn) {
				openRowBtn.onclick = function(e) {
					e.stopPropagation();
					e.preventDefault();

					// Figure out which row to open
					let rowToOpen = null;

					// Priority 1: use the currently displayed word's sheetRow
					if (typeof sidebarIndices !== 'undefined' && sidebarIndices.length > 0 &&
						typeof sidebarFocusIdx !== 'undefined' && sidebarFocusIdx < sidebarIndices.length) {
						const idx = sidebarIndices[sidebarFocusIdx];
						if (idx !== undefined && vocabList[idx]) {
							rowToOpen = vocabList[idx].sheetRow;
						}
					}

					// Priority 2: in sequential mode, use normalCurrentIdx
					if (rowToOpen === null && typeof appMode !== 'undefined' && appMode === 'sequential' &&
						vocabList[normalCurrentIdx]) {
						rowToOpen = vocabList[normalCurrentIdx].sheetRow;
					}

					// Priority 3: fallback to first item
					if (rowToOpen === null && vocabList.length > 0) {
						rowToOpen = vocabList[0].sheetRow;
					}

					if (rowToOpen === null) {
						showToast('⚠️ No row available to open');
						return;
					}

					// Use password protection (same flow as edit modal's 📊 button)
					if (typeof requestOpenSheetRow === 'function') {
						requestOpenSheetRow(rowToOpen);
					} else if (typeof openSheetToKhmerColumn === 'function') {
						openSheetToKhmerColumn(rowToOpen);
					}
				};
			}
		}
		// ═══════════════════════════════════════════════════════════════════
		// ⚡ Debounce renderSidebarUI — collapse rapid calls into one
		// ═══════════════════════════════════════════════════════════════════
		let _renderSidebarDebounceTimer = null;
		const _originalRenderSidebarUI = renderSidebarUI;
		renderSidebarUI = function(...args) {
			if (_renderSidebarDebounceTimer) {
				clearTimeout(_renderSidebarDebounceTimer);
			}
			_renderSidebarDebounceTimer = setTimeout(() => {
				_renderSidebarDebounceTimer = null;
				_originalRenderSidebarUI.apply(this, args);
				if (typeof syncPageInput === 'function') syncPageInput();
			}, 30);
		};

				function updatePaginationControlsInside(e) {
			if (!e) return;
			if (appMode !== "sequential" && appMode !== "normal") {
				e.style.display = "none";
				e.innerHTML = "";
				return;
			}
			const t = filteredList.filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
			const totalItems = t.length;
			const totalPages = Math.ceil(totalItems / 40) || 1;
			
			if (totalItems > 40) {
				e.style.display = "block";
				e.innerHTML = `
					<div class="pagination-bar">
						<button id="prevPageBtnSide" class="pagination-btn" style="-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;">◀</button>
						<span class="pagination-info">
							<input type="number" id="pageJumpInput" class="pagination-input" min="1" max="${totalPages}" value="${normalCurrentPage+1}" style="width:40px; text-align:center; background:transparent; border:1px solid var(--border); border-radius:4px; color:var(--text-primary); font-size:.75rem; padding:2px 4px;">
							/ ${totalPages}
						</span>
						<button id="nextPageBtnSide" class="pagination-btn" style="-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;">▶</button>
					</div>`;

				const prevBtn = document.getElementById("prevPageBtnSide");
				const nextBtn = document.getElementById("nextPageBtnSide");
				const jumpInput = document.getElementById("pageJumpInput");

				if (prevBtn) {
					const newPrev = prevBtn.cloneNode(true);
					prevBtn.parentNode.replaceChild(newPrev, prevBtn);
					
					let prevTimer = null;
					let prevLongPress = false;
					let prevTouchMoved = false;
					let prevTouchStartX = 0;
					let prevTouchStartY = 0;
					
					newPrev.addEventListener('selectstart', function(e) {
						e.preventDefault();
						e.stopPropagation();
						return false;
					});
					
					const jumpToFirst = () => {
						const filtered = filteredList.filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
						if (filtered.length) {
							const firstIdx = filtered[0];
							if (firstIdx !== undefined) {
								loadWordByMode(firstIdx, true);
								normalCurrentPage = 0;
								renderNormalSidebar();
								showToast("📖 Jumped to FIRST word");
								setTimeout(syncPageInput, 50);
							}
						}
					};
					
					const startPrevPress = function(e) {
						e.preventDefault();
						if (e.type === 'touchstart') {
							const touch = e.touches[0];
							prevTouchStartX = touch.clientX;
							prevTouchStartY = touch.clientY;
							prevTouchMoved = false;
						}
						prevLongPress = false;
						if (prevTimer) {
							clearTimeout(prevTimer);
							prevTimer = null;
						}
						prevTimer = setTimeout(() => {
							if (e.type === 'touchstart' && prevTouchMoved) {
								prevTimer = null;
								return;
							}
							prevLongPress = true;
							jumpToFirst();
							prevTimer = null;
						}, 400);
					};
					
					const endPrevPress = function(e) {
						if (e) {
							e.preventDefault();
							e.stopPropagation();
						}
						if (prevTimer) {
							clearTimeout(prevTimer);
							prevTimer = null;
						}
					};
					
					const movePrevPress = function(e) {
						if (e.type === 'touchmove') {
							const touch = e.touches[0];
							const dx = Math.abs(touch.clientX - prevTouchStartX);
							const dy = Math.abs(touch.clientY - prevTouchStartY);
							if (dx > 10 || dy > 10) {
								prevTouchMoved = true;
								if (prevTimer) {
									clearTimeout(prevTimer);
									prevTimer = null;
								}
							}
						}
					};
					
					const handlePrevAction = function(e) {
						e.preventDefault();
						e.stopPropagation();
						
						if (prevLongPress) {
							prevLongPress = false;
							return;
						}
						
						if (normalCurrentPage > 0) {
							normalCurrentPage--;
							renderNormalSidebar();
							setTimeout(syncPageInput, 50);
						}
					};
					
					newPrev.addEventListener('mousedown', startPrevPress);
					newPrev.addEventListener('mouseup', endPrevPress);
					newPrev.addEventListener('mouseleave', endPrevPress);
					newPrev.addEventListener('click', handlePrevAction);
					
					newPrev.addEventListener('touchstart', startPrevPress, { passive: false });
					newPrev.addEventListener('touchmove', movePrevPress, { passive: true });
					newPrev.addEventListener('touchend', function(e) {
						endPrevPress(e);
						if (!prevLongPress && !prevTouchMoved) {
							handlePrevAction(e);
						}
						setTimeout(() => {
							prevLongPress = false;
							prevTouchMoved = false;
						}, 100);
					}, { passive: false });
					newPrev.addEventListener('touchcancel', endPrevPress, { passive: false });
				}

				if (nextBtn) {
					const newNext = nextBtn.cloneNode(true);
					nextBtn.parentNode.replaceChild(newNext, nextBtn);
					
					let nextTimer = null;
					let nextLongPress = false;
					let nextTouchMoved = false;
					let nextTouchStartX = 0;
					let nextTouchStartY = 0;
					
					newNext.addEventListener('selectstart', function(e) {
						e.preventDefault();
						e.stopPropagation();
						return false;
					});
					
					const jumpToLast = () => {
						const filtered = filteredList.filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
						if (filtered.length) {
							const lastIdx = filtered[filtered.length - 1];
							if (lastIdx !== undefined) {
								loadWordByMode(lastIdx, true);
								normalCurrentPage = Math.ceil(filtered.length / 40) - 1;
								renderNormalSidebar();
								showToast("📖 Jumped to LAST word");
								setTimeout(syncPageInput, 50);
							}
						}
					};
					
					const startNextPress = function(e) {
						e.preventDefault();
						if (e.type === 'touchstart') {
							const touch = e.touches[0];
							nextTouchStartX = touch.clientX;
							nextTouchStartY = touch.clientY;
							nextTouchMoved = false;
						}
						nextLongPress = false;
						if (nextTimer) {
							clearTimeout(nextTimer);
							nextTimer = null;
						}
						nextTimer = setTimeout(() => {
							if (e.type === 'touchstart' && nextTouchMoved) {
								nextTimer = null;
								return;
							}
							nextLongPress = true;
							jumpToLast();
							nextTimer = null;
						}, 400);
					};
					
					const endNextPress = function(e) {
						if (e) {
							e.preventDefault();
							e.stopPropagation();
						}
						if (nextTimer) {
							clearTimeout(nextTimer);
							nextTimer = null;
						}
					};
					
					const moveNextPress = function(e) {
						if (e.type === 'touchmove') {
							const touch = e.touches[0];
							const dx = Math.abs(touch.clientX - nextTouchStartX);
							const dy = Math.abs(touch.clientY - nextTouchStartY);
							if (dx > 10 || dy > 10) {
								nextTouchMoved = true;
								if (nextTimer) {
									clearTimeout(nextTimer);
									nextTimer = null;
								}
							}
						}
					};
					
					const handleNextAction = function(e) {
						e.preventDefault();
						e.stopPropagation();
						
						if (nextLongPress) {
							nextLongPress = false;
							return;
						}
						
						const filtered = filteredList.filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
						const pageCount = Math.ceil(filtered.length / 40);
						if (normalCurrentPage + 1 < pageCount) {
							normalCurrentPage++;
							renderNormalSidebar();
							setTimeout(syncPageInput, 50);
						}
					};
					
					newNext.addEventListener('mousedown', startNextPress);
					newNext.addEventListener('mouseup', endNextPress);
					newNext.addEventListener('mouseleave', endNextPress);
					newNext.addEventListener('click', handleNextAction);
					
					newNext.addEventListener('touchstart', startNextPress, { passive: false });
					newNext.addEventListener('touchmove', moveNextPress, { passive: true });
					newNext.addEventListener('touchend', function(e) {
						endNextPress(e);
						if (!nextLongPress && !nextTouchMoved) {
							handleNextAction(e);
						}
						setTimeout(() => {
							nextLongPress = false;
							nextTouchMoved = false;
						}, 100);
					}, { passive: false });
					newNext.addEventListener('touchcancel', endNextPress, { passive: false });
				}

				if (jumpInput) {
					const newJump = jumpInput.cloneNode(true);
					jumpInput.parentNode.replaceChild(newJump, jumpInput);

					const handleJump = function() {
						let val = parseInt(this.value);
						const filtered = filteredList.filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
						const maxPages = Math.ceil(filtered.length / 40) || 1;
						if (isNaN(val) || val < 1) val = 1;
						if (val > maxPages) val = maxPages;
						const newPage = val - 1;
						if (newPage !== normalCurrentPage) {
							normalCurrentPage = newPage;
							renderNormalSidebar();
							setTimeout(syncPageInput, 50);
						}
						this.value = normalCurrentPage + 1;
					};

					newJump.addEventListener('change', handleJump);
					newJump.addEventListener('keypress', function(ev) {
						if (ev.key === 'Enter') {
							ev.preventDefault();
							handleJump.call(this);
						}
					});
					newJump.addEventListener('blur', function() {
						this.value = normalCurrentPage + 1;
					});
					
					newJump.addEventListener('touchstart', function(e) {
						this.focus();
					}, { passive: true });
				}

				setTimeout(syncPageInput, 100);
			} else {
				e.style.display = "none";
				e.innerHTML = "";
			}
		}

		// Patch renderNormalSidebar to sync after rendering
		const origRenderNormalSidebar = renderNormalSidebar;
		renderNormalSidebar = function(shouldSpeak = true) {
			origRenderNormalSidebar(shouldSpeak);
			setTimeout(syncPageInput, 50);
		};

				// ---- DELETE FUNCTIONS (now using soft delete) ----
				// These are kept for compatibility but now use soft delete

				function refreshAddModalSearch() {
					const addChineseInput = document.getElementById('addChineseInput');
					if (addChineseInput && window.addModalPerformSearch) {
						window.addModalPerformSearch(addChineseInput.value);
					}
				}
				window.refreshAddModalSearch = refreshAddModalSearch;

				// ---- Long-press copy for "/" button (0.4s hold, no insertion) ----
				function setupInsertSymbolLongPress() {
					document.querySelectorAll('.insert-symbol-icon-inside').forEach(btn => {
						let longPressTimer = null;
						let isLongPress = false;
						let longPressHandled = false;

						const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
							(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

						const startLongPress = (e) => {
			const target = btn.getAttribute('data-target');
			const input = document.getElementById(target);
			if (!input) return;
			const text = input.value;
			if (!text) return;

			longPressHandled = false;

			if (longPressTimer) {
				clearTimeout(longPressTimer);
				longPressTimer = null;
			}

			// ⚡ Capture start position to detect finger drift
			let startX = 0, startY = 0;
			if (e.touches && e.touches[0]) {
				startX = e.touches[0].clientX;
				startY = e.touches[0].clientY;
			} else if (e.clientX !== undefined) {
				startX = e.clientX;
				startY = e.clientY;
			}

			const moveHandler = (ev) => {
				const t = ev.touches && ev.touches[0] ? ev.touches[0] : ev;
				if (Math.abs(t.clientX - startX) > 10 || Math.abs(t.clientY - startY) > 10) {
					if (longPressTimer) {
						clearTimeout(longPressTimer);
						longPressTimer = null;
					}
					window.removeEventListener('touchmove', moveHandler);
					window.removeEventListener('mousemove', moveHandler);
				}
			};
			window.addEventListener('touchmove', moveHandler, { passive: true });
			window.addEventListener('mousemove', moveHandler);

			longPressTimer = setTimeout(() => {
				longPressHandled = true;
				isLongPress = true;

				btn.classList.add('copy-mode');
				setTimeout(() => btn.classList.remove('copy-mode'), 800);

				if (isIOS) {
					showCopyPopupWithButton(text, "text");
				} else {
					copyTextDirectly(text, "text");
				}

				longPressTimer = null;
				window.removeEventListener('touchmove', moveHandler);
				window.removeEventListener('mousemove', moveHandler);
			}, 300);
		};

						const endLongPress = (e) => {
							if (longPressTimer) {
								clearTimeout(longPressTimer);
								longPressTimer = null;
							}
							if (isLongPress) {
								e.preventDefault();
								e.stopPropagation();
								setTimeout(() => {
									isLongPress = false;
								}, 100);
							}
						};

						const handleClick = (ev) => {
							if (isLongPress || longPressHandled) {
								ev.preventDefault();
								ev.stopPropagation();
								longPressHandled = false;
								isLongPress = false;
								return;
							}

							ev.preventDefault();
							ev.stopPropagation();
							const target = btn.getAttribute('data-target');
							const inp = document.getElementById(target);
							if (!inp) return;
							const start = inp.selectionStart || 0;
							const end = inp.selectionEnd || 0;
							const val = inp.value;
							inp.value = val.substring(0, start) + " / " + val.substring(end);
							inp.focus();
							const newPos = start + " / ".length;
							inp.setSelectionRange(newPos, newPos);
							showToast("✓ inserted ' / '");
						};

						const newBtn = btn.cloneNode(true);
						btn.parentNode.replaceChild(newBtn, btn);

						newBtn.addEventListener('mousedown', startLongPress);
						newBtn.addEventListener('mouseup', endLongPress);
						newBtn.addEventListener('mouseleave', endLongPress);
						newBtn.addEventListener('click', handleClick);

						newBtn.addEventListener('touchstart', startLongPress, { passive: true });
						newBtn.addEventListener('touchend', endLongPress, { passive: false });
						newBtn.addEventListener('touchcancel', endLongPress, { passive: false });
					});
				}
				// --- Layer transforms using baseline font size for scaling ---
				let baselineFontSizePx = null; // pixel size when offsets were set
				let rowsSwapped = false; // track whether button rows are swapped

					function applyLayerTransforms() {
					if (!chineseElement) return;
					const mainEl = chineseElement.querySelector('.chinese-main');
					if (!mainEl) return;
					const currentSize = parseFloat(getComputedStyle(mainEl).fontSize);
					if (!currentSize || isNaN(currentSize)) return;

					if (baselineFontSizePx === null) {
						baselineFontSizePx = currentSize;
					}

					// ✅ Clamp scale ≤ 1 so shrinking is applied but never inflates
					const scale = Math.min(1, currentSize / baselineFontSizePx);
					const tops = chineseElement.querySelectorAll(".pinyin-top");
					tops.forEach((el) => {
						const tx = topLayerX * scale;
						const ty = topLayerY * scale;
						el.style.transform = `translate(${tx}px, ${ty}px)`;
						el.style.marginTop = '';
						el.style.marginLeft = '';
					});
					const bottoms = chineseElement.querySelectorAll(".chinese-bottom");
					bottoms.forEach((el) => {
						const mx = bottomLayerX * scale;
						const my = bottomLayerY * scale;
						el.style.transform = `translate(${mx}px, ${my}px)`;
						el.style.marginTop = '';
						el.style.marginLeft = '';
					});
					updateLayerButtonTexts();
				}

				// ---- Function to update layer drag button texts (labels + arrows) ----
				let topBtnLabel = '🔶 Drag Top Pinyin';
				let bottomBtnLabel = '🔷 Drag Bottom Char';
				let topBtnElement = null;
				let bottomBtnElement = null;

				function updateLayerButtonTexts() {
					if (!topBtnElement || !bottomBtnElement) return;
					let topDir, bottomDir;
					if (rowsSwapped) {
						topDir = bottomLayerY > 0 ? '↓' : '↑';
						bottomDir = topLayerY > 0 ? '↓' : '↑';
					} else {
						topDir = topLayerY > 0 ? '↓' : '↑';
						bottomDir = bottomLayerY > 0 ? '↓' : '↑';
					}
					topBtnElement.textContent = topBtnLabel + ' ' + topDir;
					bottomBtnElement.textContent = bottomBtnLabel + ' ' + bottomDir;
				}

				// ---- Swap button rows in the modal ----
				function swapButtonRows() {
					const container = document.querySelector('.choice-buttons');
					if (!container) return;
					const rows = container.querySelectorAll('.choice-item-row');
					if (rows.length < 2) return;
					const parent = rows[0].parentNode;
					parent.insertBefore(rows[1], rows[0]);
					rowsSwapped = !rowsSwapped;
					topBtnElement = container.querySelector('.choice-item-row:first-child button');
					bottomBtnElement = container.querySelector('.choice-item-row:last-child button');
					const temp = topBtnLabel;
					topBtnLabel = bottomBtnLabel;
					bottomBtnLabel = temp;
					updateLayerButtonTexts();
				}

				// ---- Reset button rows to default ----
				function resetButtonRows() {
					if (!rowsSwapped) return;
					const container = document.querySelector('.choice-buttons');
					if (!container) return;
					const rows = container.querySelectorAll('.choice-item-row');
					if (rows.length < 2) return;
					const parent = rows[0].parentNode;
					parent.insertBefore(rows[1], rows[0]);
					rowsSwapped = false;
					topBtnElement = container.querySelector('.choice-item-row:first-child button');
					bottomBtnElement = container.querySelector('.choice-item-row:last-child button');
					topBtnLabel = '🔶 Drag Top Pinyin';
					bottomBtnLabel = '🔷 Drag Bottom Char';
					updateLayerButtonTexts();
				}

				function resetLayerOffsets() {
					topLayerX = 0;
					topLayerY = 0;
					bottomLayerX = 0;
					bottomLayerY = 0;
					baselineFontSizePx = null;
					applyLayerTransforms();
					saveAllDragPositions();
					resetButtonRows();
					showToast("Both layers reset");
				}
		function resetAllLayersForAllVocab() {
			// 1. Reset all layer offsets
			topLayerX = 0;
			topLayerY = 0;
			bottomLayerX = 0;
			bottomLayerY = 0;

			// 2. Reset Chinese + Khmer block positions to defaults
			chineseX = 50;
			chineseY = 40;
			khmerX = 50;
			khmerY = 70;

			// 3. Reset baseline font size so scaling recalculates fresh
			baselineFontSizePx = null;

			// 4. Apply positions to the live DOM elements
			if (chineseElement) {
				chineseElement.style.left = chineseX + "%";
				chineseElement.style.top  = chineseY + "%";
			}
			if (khmerElement) {
				khmerElement.style.left = khmerX + "%";
				khmerElement.style.top  = khmerY + "%";
			}

			// 5. Clear any cached layer transforms and re-apply
			applyLayerTransforms();
			saveAllDragPositions();

			// 6. Reset the swap state (top/bottom button rows)
			resetButtonRows();

			// 7. Re-shrink so the current word fits nicely
			forceShrink();
			applyBottomAutoScale();

			// 8. Feedback
			showToast("⟳ All vocabulary positions reset to default");
		}

		// ⚡ Unified Modal Switching between ADD and EDIT
		window.switchToEditModalFromAdd = function(ev) {
			if (ev) {
				ev.preventDefault();
				ev.stopPropagation();
			}
			const addModal = document.querySelector('.modal-overlay[data-is-add-modal="true"]');
			if (addModal) {
				addModal.style.opacity = "0.35";
				addModal.style.pointerEvents = "none";
				addModal.dataset.isParentModal = "true";
				window._addModalParent = addModal;

				const restoreAddModal = () => {
					if (window._addModalParent && document.body.contains(window._addModalParent)) {
						window._addModalParent.style.opacity = "1";
						window._addModalParent.style.pointerEvents = "auto";
						const inp = window._addModalParent.querySelector('#addChineseInput');
						if (inp) inp.focus();
					}
					window._addModalParent = null;
					window._restoreAddModalParent = null;
				};
				window._restoreAddModalParent = restoreAddModal;
			}

			if (sidebarIndices.length > 0 && sidebarFocusIdx < sidebarIndices.length) {
				const idx = sidebarIndices[sidebarFocusIdx];
				const word = vocabList[idx];
				if (word) {
					requestEditModal(idx, word.sheetRow, word.khmer, word.chinese);
					return;
				}
			}
			if (vocabList.length > 0) {
				requestEditModal(0, vocabList[0].sheetRow, vocabList[0].khmer, vocabList[0].chinese);
			} else {
				showToast("No vocabulary loaded to edit");
				if (typeof window._restoreAddModalParent === "function") {
					window._restoreAddModalParent();
				}
			}
		};

		window.switchToAddModalFromEdit = function(ev) {
			if (ev) {
				ev.preventDefault();
				ev.stopPropagation();
			}
			const editModal = document.querySelector('.modal-overlay[data-is-edit-modal="true"]');
			const parentAdd = (window._addModalParent && document.body.contains(window._addModalParent)) ? window._addModalParent : null;

			if (editModal) {
				editModal.remove();
			}

			if (parentAdd) {
				parentAdd.style.opacity = "1";
				parentAdd.style.pointerEvents = "auto";
				const inp = parentAdd.querySelector('#addChineseInput');
				if (inp) inp.focus();
				window._addModalParent = null;
				window._restoreAddModalParent = null;
			} else {
				window._addModalParent = null;
				window._restoreAddModalParent = null;
				requestAddNewVocab();
			}
		};

		// ---- MODIFIED: showAddNewModal with compact recycle bin button (icon+count) ----
		function showAddNewModal() {
			if (!editUnlocked) return void showPasswordModal((() => { showAddNewModal() }));

			// If an Add modal is already in the DOM, simply un-dim and focus it
			const existingAdd = document.querySelector('.modal-overlay[data-is-add-modal="true"]');
			if (existingAdd) {
				existingAdd.style.opacity = "1";
				existingAdd.style.pointerEvents = "auto";
				const inp = existingAdd.querySelector('#addChineseInput');
				if (inp) inp.focus();
				return;
			}

			const e = document.createElement("div");
			e.dataset.isAddModal = "true";
			e.className = "modal-overlay", e.innerHTML =
   `<div class="choice-modal" style="background:#1e293b; max-width:550px; width:90%; position:relative; padding-top:12px;">

    <!-- ⚡ Close button INSIDE modal, pushed to top -->
    <div style="display:flex; justify-content:center; margin-top:-8px; margin-bottom:4px;">
        <button id="closeAddModalBtnTop" style="background:#475569; color:#fff; border:none; border-radius:60px; width:40px; height:40px; font-size:1.5rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.3); transition:all .2s;">✕</button>
    </div>

        <div class="modal-heading-row">
            <h3>➕ ADD NEW <span id="editIconFromAdd" onclick="window.switchToEditModalFromAdd(event)" style="font-size:1.2rem; cursor:pointer; margin-left:12px;">✏️</span></h3>
            <button id="openGoogleSheetBtnModal" class="sheet-btn">📊</button>
        </div>
					
					<div style="margin-bottom:16px;">
				 
						<div class="input-with-search" onclick="event.stopPropagation();" ontouchstart="event.stopPropagation();">
							<button class="search-icon-btn" id="addChineseSearchBtn">✕</button>
							<input id="addChineseInput" placeholder="Chinese word" class="big-edit-input-icon" onclick="event.stopPropagation();" ontouchstart="event.stopPropagation();" style="font-family:'XHeiPinyin','PingFang SC','Microsoft YaHei',sans-serif !important; font-size:2.0rem !important;">
							<button class="insert-symbol-icon-inside" data-target="addChineseInput"> / </button>
						</div>
						<div class="input-with-search" onclick="event.stopPropagation();" ontouchstart="event.stopPropagation();">
		<button class="search-icon-btn" id="addKhmerClearBtn">✕</button>
		<input id="addKhmerInput" placeholder="Khmer word" class="big-edit-input-icon" onclick="event.stopPropagation();" ontouchstart="event.stopPropagation();" style="font-size:1.4rem !important;">
		<button class="insert-symbol-icon-inside" data-target="addKhmerInput"> / </button>
	</div>
						<div style="margin-top:8px; position:relative;">
							<div style="display:flex; align-items:center; gap:8px;">
								<label style="color:#94a3b8; font-size:0.75rem; font-weight:600; white-space:nowrap;">📁 Group:</label>
								<div style="flex:1; position:relative;">
									<input id="addGroupInput" placeholder="Type group name..." class="big-edit-input-icon" style="padding:8px 36px 8px 14px !important; font-size:0.85rem !important; border-radius:20px !important; border:1px solid rgba(255,255,255,0.15) !important; background:rgba(0,0,0,0.4) !important; color:#ffffff !important; width:100%; box-sizing:border-box;">
									<button id="clearAddGroupBtn" type="button" title="Clear group" style="position:absolute; right:8px; top:50%; transform:translateY(-50%); background:transparent; border:none; font-size:1rem; cursor:pointer; color:#94a3b8; padding:4px 8px; border-radius:50%; transition:all .2s; line-height:1; z-index:2;">✕</button>
									<div id="addGroupDropdown" style="display:none; position:absolute; top:calc(100% + 4px); left:0; right:0; background:#1e293b; border:1px solid rgba(255,255,255,0.1); border-radius:12px; max-height:150px; overflow-y:auto; z-index:100; box-shadow:0 8px 24px rgba(0,0,0,0.4);"></div>
								</div>
							</div>
						</div>
					<div id="vocabSearchResults" style="max-height:200px; overflow-y:auto; margin-top:8px;"></div>
		<div class="edit-group-buttons" style="display:flex; gap:12px; align-items:center;">
			<button id="recycleBinAddBtn" class="recycle-bin-modal-btn"><span class="recycle-bin-count" id="rbCountAddModal">${softDeletedIndices.size}</span> 🗑️</button>
			<button id="confirmAddBtn" style="background:#1a1a1a !important; color:#ffffff !important; border:1px solid #333333 !important; flex:1;">✅ ADD TO SHEET (last row)</button>
		</div>
		<div style="display:flex; justify-content:center; margin-top:12px;">
			<button id="closeAddModalBtn" style="background:#475569; color:#fff; border:none; border-radius:60px; width:56px; height:56px; font-size:1.5rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.3); transition:all .2s;">✕</button>
		</div>
		</div>`,
							document.body.appendChild(e);
			// ⚡ Clean up parent reference when Add modal is closed directly
			const _addOriginalRemove = e.remove.bind(e);
			e.remove = function () {
				if (window._addModalParent === e) {
					window._addModalParent = null;
					window._restoreAddModalParent = null;
				}
				_addOriginalRemove();
			};
			e.onclick = function(event) { if (event.target === e) { e.remove(); } };
			e.querySelectorAll(".insert-symbol-icon-inside").forEach((el) => {
				const target = el.getAttribute("data-target");
				if (target) {
					el.addEventListener("click", (ev) => {
						if (el._isLongPress) {
							el._isLongPress = false;
							return;
						}
						ev.preventDefault();
						ev.stopPropagation();
						const inp = document.getElementById(target);
						if (!inp) return;
						const start = inp.selectionStart || 0;
						const end = inp.selectionEnd || 0;
						const val = inp.value;
						inp.value = val.substring(0, start) + " / " + val.substring(end);
						inp.focus();
						const newPos = start + " / ".length;
						inp.setSelectionRange(newPos, newPos);
						showToast("✓ inserted ' / '");
					});
				}
			});
			setTimeout(setupInsertSymbolLongPress, 100);
			const chineseInput = document.getElementById("addChineseInput");
			const khmerInput = document.getElementById("addKhmerInput");
			const groupInput = document.getElementById("addGroupInput");
			const clearAddGroupBtn = document.getElementById("clearAddGroupBtn");
			const groupDropdown = document.getElementById("addGroupDropdown");
			if (groupInput) {
				const rememberedGroup = safeGetItem("vocabMaster_RememberedGroup", "");
				groupInput.value = rememberedGroup || "";
			}
			if (clearAddGroupBtn && groupInput) {
		let clearHandled = false;

		const doClear = (ev) => {
			if (ev) {
				ev.preventDefault();
				ev.stopPropagation();
			}
			if (clearHandled) return;
			clearHandled = true;
			setTimeout(() => { clearHandled = false; }, 300);

			groupInput.value = "";
			safeSetItem("vocabMaster_RememberedGroup", "");

			if (groupDropdown) groupDropdown.style.display = 'none';

			groupInput._suppressDropdown = true;
				  groupInput.blur();
			setTimeout(() => { groupInput._suppressDropdown = false; }, 250);
		};

		// ⚡ pointerdown fires instantly on both mouse & touch (no zoom, no delay)
		clearAddGroupBtn.addEventListener("pointerdown", doClear, { passive: false });

		// Fallback for old browsers
		if (!window.PointerEvent) {
			clearAddGroupBtn.addEventListener("touchstart", doClear, { passive: false });
			clearAddGroupBtn.addEventListener("mousedown", doClear);
		}
	}
			
			// --- Searchable Group Dropdown Logic ---
			function getGroupSuggestions(query) {
				const q = query.toLowerCase().trim();
				// Exclude "Uncategorized" from suggestions
				const allGroups = Array.from(groupMap.keys()).filter(g => g !== 'Uncategorized').sort();
				if (!q) return allGroups;
				return allGroups.filter(g => g.toLowerCase().includes(q));
			}
			
		  function renderGroupDropdown(suggestions) {
			if (!groupDropdown) return;
			if (suggestions.length === 0) {
				const val = groupInput.value.trim();
				if (val) {
					// Check if this is a new group or existing
					const isExisting = groupMap.has(val);
					groupDropdown.innerHTML = `<div class="group-suggestion-item" data-value="${escapeHtml(val)}" style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px; cursor:pointer; border-bottom:1px solid rgba(255,255,255,0.05); color:#10b981; font-weight:500;">
						<span>${isExisting ? '📁' : '➕'} "${escapeHtml(val)}"</span>
						${isExisting ? `<span class="group-edit-icon" data-group="${escapeHtml(val)}" style="color:#8b5cf6; font-size:0.9rem; padding:2px 6px; border-radius:4px; cursor:pointer; transition:all 0.15s;">✏️</span>` : ''}
					</div>`;
				} else {
					groupDropdown.innerHTML = `<div style="padding:8px 14px; color:#64748b; font-size:0.75rem;">Type to search or create group</div>`;
				}
				groupDropdown.style.display = 'block';
				return;
			}
			let html = '';
			suggestions.forEach(g => {
				const isActive = g === groupInput.value.trim();
				const count = groupMap.get(g)?.length || 0;
				html += `<div class="group-suggestion-item" data-value="${escapeHtml(g)}" style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px; cursor:pointer; border-bottom:1px solid rgba(255,255,255,0.05); color:#ffffff; ${isActive ? 'background:rgba(59,130,246,0.2);' : ''} transition:background 0.15s;">
					<span>${escapeHtml(g)} <span style="color:#64748b; font-size:0.65rem;">(${count})</span></span>
					<span class="group-edit-icon" data-group="${escapeHtml(g)}" style="color:#8b5cf6; font-size:0.9rem; padding:2px 6px; border-radius:4px; cursor:pointer; transition:all 0.15s;">✏️</span>
				</div>`;
			});
			const val = groupInput.value.trim();
			if (val && !suggestions.some(g => g.toLowerCase() === val.toLowerCase())) {
				// Check if this typed value is an existing group (case insensitive match)
				const existingMatch = Array.from(groupMap.keys()).find(g => g.toLowerCase() === val.toLowerCase());
				const isExisting = !!existingMatch;
				const displayName = existingMatch || val;
				html += `<div class="group-suggestion-item" data-value="${escapeHtml(displayName)}" style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px; cursor:pointer; border-bottom:1px solid rgba(255,255,255,0.05); color:#10b981; font-weight:500; border-top:1px solid rgba(255,255,255,0.08);">
					<span>${isExisting ? '📁' : '➕'} "${escapeHtml(val)}"</span>
					${isExisting ? `<span class="group-edit-icon" data-group="${escapeHtml(displayName)}" style="color:#8b5cf6; font-size:0.9rem; padding:2px 6px; border-radius:4px; cursor:pointer; transition:all 0.15s;">✏️</span>` : ''}
				</div>`;
			}
			groupDropdown.innerHTML = html;
			groupDropdown.style.display = 'block';
			
			// Click handler for group selection
			groupDropdown.querySelectorAll('.group-suggestion-item').forEach(item => {
				const value = item.dataset.value;
				if (value) {
					const editIcon = item.querySelector('.group-edit-icon');
					if (editIcon) {
					   editIcon.addEventListener('click', function(e) {
			e.stopPropagation();
			const groupName = this.dataset.group;
			if (groupName && groupMap.has(groupName)) {
				groupDropdown.style.display = 'none';
				// Don't close the add modal - show group edit on top
				showEditGroupModalOnTop(groupName);
			}
		});
					}
					item.addEventListener('click', function(e) {
						if (e.target.closest('.group-edit-icon')) return;
						const value = this.dataset.value;
						if (value) {
							groupInput.value = value;
							safeSetItem("vocabMaster_RememberedGroup", value.trim());
							groupDropdown.style.display = 'none';
							showToast(`📁 Group: ${value}`);
						}
					});
				}
			});
			
			groupDropdown.querySelectorAll('.group-suggestion-item').forEach(item => {
				item.addEventListener('mouseenter', function() {
					this.style.background = 'rgba(59,130,246,0.3)';
				});
				item.addEventListener('mouseleave', function() {
					const isActive = this.dataset.value === groupInput.value.trim();
					this.style.background = isActive ? 'rgba(59,130,246,0.2)' : '';
				});
			});
		}
			
			function filterGroupDropdown() {
				const val = groupInput.value.trim();
				safeSetItem("vocabMaster_RememberedGroup", val);
				const suggestions = getGroupSuggestions(val);
				renderGroupDropdown(suggestions);
			}
			
			groupInput.addEventListener('input', filterGroupDropdown);
			groupInput.addEventListener('focus', function() {
		// ⚡ Skip if clear button just cleared the field
		if (this._suppressDropdown) return;
		const suggestions = getGroupSuggestions(this.value.trim());
		renderGroupDropdown(suggestions);
	});
			groupInput.addEventListener('blur', function() {
				safeSetItem("vocabMaster_RememberedGroup", this.value.trim());
				setTimeout(() => {
					groupDropdown.style.display = 'none';
				}, 200);
			});
			groupInput.addEventListener('keydown', function(e) {
				if (e.key === 'Enter') {
					e.preventDefault();
					const val = this.value.trim();
					safeSetItem("vocabMaster_RememberedGroup", val);
					if (val) {
						groupDropdown.style.display = 'none';
						showToast(`📁 Group: ${val}`);
					}
				}
				if (e.key === 'Escape') {
					groupDropdown.style.display = 'none';
				}
			});
			
			// Close dropdown when clicking outside (auto-removes when modal closes)
			const onAddOutsideClick = function(ev) {
				if (!document.body.contains(e)) {
					document.removeEventListener('click', onAddOutsideClick);
					return;
				}
				if (groupInput && groupDropdown && !groupInput.contains(ev.target) && !groupDropdown.contains(ev.target) && (!clearAddGroupBtn || !clearAddGroupBtn.contains(ev.target))) {
					groupDropdown.style.display = 'none';
				}
			};
			document.addEventListener('click', onAddOutsideClick);
			
			// --- End of Searchable Group Dropdown ---
			
			const enterHandler = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); document.getElementById("confirmAddBtn").click(); } };
			chineseInput.addEventListener("keypress", enterHandler);
			khmerInput.addEventListener("keypress", enterHandler);
			const addResultsContainer = document.getElementById("vocabSearchResults");
			window.addModalPerformSearch = function(query) { performSearch(query, addResultsContainer, false); };
			chineseInput.addEventListener('input', function() {
				const val = this.value.trim();
				window.addModalPerformSearch(val);
			});
	// ---- Add modal: smart clear/undo button ----
	const addChineseSearchBtn = document.getElementById("addChineseSearchBtn");

	// ✅ Load last saved text from localStorage (survives modal close/reopen/reload)
	let addLastNonEmptyValue = safeGetItem("vocabMaster_AddLastText", "") || "";

	function updateAddClearBtn() {
		if (chineseInput.value.length === 0) {
			addChineseSearchBtn.textContent = "↪";
			addChineseSearchBtn.title = addLastNonEmptyValue
				? "Restore last text"
				: "No text to restore";
		} else {
			addChineseSearchBtn.textContent = "✕";
			addChineseSearchBtn.title = "Clear text";
		}
	}
	chineseInput.addEventListener("input", function () {
		if (this.value.length > 0) {
			addLastNonEmptyValue = this.value;
			safeSetItem("vocabMaster_AddLastText", this.value);   // ✅ persist it
		}
		updateAddClearBtn();
	});

	addChineseSearchBtn.addEventListener("click", function (ev) {
		ev.preventDefault();
		ev.stopPropagation();

		if (chineseInput.value.length > 0) {
			addLastNonEmptyValue = chineseInput.value;
			safeSetItem("vocabMaster_AddLastText", chineseInput.value);   // ✅ persist before clearing
			chineseInput.value = "";
			window.addModalPerformSearch("");
		} else {
			chineseInput.value = addLastNonEmptyValue || "";
			window.addModalPerformSearch(chineseInput.value);
		}
		updateAddClearBtn();
		chineseInput.focus();
	});

	updateAddClearBtn();  // initial state
	// ---- Add modal: smart clear/undo button for KHMER ----     ← 🟢 PASTE HERE
	const addKhmerClearBtn = document.getElementById("addKhmerClearBtn");
	let addKhmerLastNonEmptyValue = safeGetItem("vocabMaster_AddLastKhmerText", "") || "";

	function updateAddKhmerClearBtn() {
		if (khmerInput.value.length === 0) {
			addKhmerClearBtn.textContent = "↪";
			addKhmerClearBtn.title = addKhmerLastNonEmptyValue
				? "Restore last Khmer text"
				: "No text to restore";
		} else {
			addKhmerClearBtn.textContent = "✕";
			addKhmerClearBtn.title = "Clear Khmer text";
		}
	}

	khmerInput.addEventListener("input", function () {
		if (this.value.length > 0) {
			addKhmerLastNonEmptyValue = this.value;
			safeSetItem("vocabMaster_AddLastKhmerText", this.value);
		}
		updateAddKhmerClearBtn();
	});

	addKhmerClearBtn.addEventListener("click", function (ev) {
		ev.preventDefault();
		ev.stopPropagation();

		if (khmerInput.value.length > 0) {
			addKhmerLastNonEmptyValue = khmerInput.value;
			safeSetItem("vocabMaster_AddLastKhmerText", khmerInput.value);
			khmerInput.value = "";
		} else {
			khmerInput.value = addKhmerLastNonEmptyValue || "";
		}
		updateAddKhmerClearBtn();
		khmerInput.focus();
	});

	updateAddKhmerClearBtn();  // initial state
			document.getElementById("openGoogleSheetBtnModal").onclick = () => {
				if (vocabList.length > 0) {
					const lastRow = vocabList[vocabList.length - 1].sheetRow;
					openSheetToKhmerColumn(lastRow);
				} else if (currentSheetUrl) {
					window.open(currentSheetUrl + "/edit#gid=0&range=D2", "_blank");
				}
			};
					document.getElementById("confirmAddBtn").onclick = () => {
		const chinese = chineseInput.value.trim();
		const khmer = khmerInput.value.trim();
		const selectedGroup = groupInput ? groupInput.value.trim() : '';
		safeSetItem("vocabMaster_RememberedGroup", selectedGroup);

		// Both empty → block
		if (!chinese && !khmer) {
			showToast('⚠️ Enter at least one value');
			chineseInput.focus();
			return;
		}

		// Helper: in-app confirm (iOS-safe, works in standalone PWA)
		    const askMissing = (missingLabel, filledValue, focusEl, onConfirm) => {
        const overlay = document.createElement("div");
        overlay.className = "modal-overlay";
        overlay.style.zIndex = "35000";
        overlay.innerHTML = `
            <div class="choice-modal" style="max-width:420px; background:#1e293b;" onclick="event.stopPropagation()">
                <h3>⚠️ ${missingLabel} is empty</h3>
                <p style="color:#cbd5e1; margin:16px 0; font-size:0.95rem; line-height:1.5;">
                    Add <strong style="color:#fff;">${escapeHtml(filledValue)}</strong><br>
                    with <strong>NO ${missingLabel}</strong>?
                </p>
                <div class="edit-group-buttons" style="gap:12px;">
                    <button id="askYesBtn" style="background:#10b981; color:#fff; flex:1; border:none; border-radius:40px; padding:12px; font-weight:700; cursor:pointer;">✔ Yes, add</button>
                    <button id="askNoBtn"  style="background:#475569; color:#fff; flex:1; border:none; border-radius:40px; padding:12px; font-weight:700; cursor:pointer;">✕ Cancel</button>
                </div>
                <div style="color:#64748b; font-size:0.7rem; margin-top:12px; text-align:center;">
                    Press <strong style="color:#94a3b8;">Enter</strong> to confirm · <strong style="color:#94a3b8;">Esc</strong> to cancel
                </div>
            </div>`;
        document.body.appendChild(overlay);

        // ⚡ KEYBOARD: Enter = Yes, Esc = No
        const keyHandler = (ev) => {
            if (!document.body.contains(overlay)) {
                document.removeEventListener('keydown', keyHandler, true);
                return;
            }
            if (ev.key === 'Enter') {
                ev.preventDefault();
                ev.stopPropagation();
                yesBtn.click();
            } else if (ev.key === 'Escape') {
                ev.preventDefault();
                ev.stopPropagation();
                noBtn.click();
            }
        };
        // Use capture so it fires before the global Escape handler that closes all modals
        document.addEventListener('keydown', keyHandler, true);

        const yesBtn = overlay.querySelector("#askYesBtn");
        const noBtn = overlay.querySelector("#askNoBtn");

        const cleanup = () => {
            document.removeEventListener('keydown', keyHandler, true);
            overlay.remove();
        };

        yesBtn.onclick = (ev) => {
            ev.stopPropagation();
            cleanup();
            onConfirm();
        };
        noBtn.onclick = (ev) => {
            ev.stopPropagation();
            cleanup();
            if (focusEl) focusEl.focus();
        };
        overlay.onclick = (ev) => {
            if (ev.target === overlay) {
                cleanup();
                if (focusEl) focusEl.focus();
            }
        };

        // Focus the Yes button so keyboard users can immediately press Enter
        setTimeout(() => { try { yesBtn.focus(); } catch (e) {} }, 50);
    };

		// ---- The actual add logic (only runs after user confirms or both are filled) ----
		const doAdd = () => {
			chineseInput.value = '';
			khmerInput.value = '';
			chineseInput.focus();
			const newRow = vocabList.length > 0 ? vocabList[vocabList.length - 1].sheetRow + 1 : 2;
			const newEntry = { khmer: khmer || '', chinese: chinese || '', sheetRow: newRow, group: selectedGroup || '' };
			vocabList.push(newEntry);
			const newIdx = vocabList.length - 1;
			buildFirstCharCache();
			buildGroupMap();

			// ⚡ Force filter to "All" so the new item is visible
			groupFilter = '__ALL__';
			safeSetItem('groupFilter', groupFilter);
			filteredList = vocabList.map((_, idx) => idx);
			filteredIndices = filteredList;

			if (appMode === 'random') {
				history = [newIdx];
				historyIndex = 0;
				renderRandomSidebar(newIdx);
			} else {
				normalCurrentIdx = newIdx;
				const filtered = filteredList.filter(idx => !softDeletedIndices.has(idx) && !pendingDeletions.has(idx));
				const pos = filtered.indexOf(newIdx);
				normalCurrentPage = pos !== -1 ? Math.floor(pos / 40) : Math.floor(Math.max(0, filtered.length - 1) / 40);
				renderNormalSidebar();
			}
			updateGroupBadge();
			updateFilterSelect();
			updateStatusBar();
			scrollToSidebarItem();
			saveAllData(true);
			showToast(`✅ Added "${chinese || khmer}" as #${getDisplayNumberFromArrayIndex(newIdx)}`);
			if (window.addModalPerformSearch) {
				window.addModalPerformSearch(chineseInput.value.trim());
			}
			addVocabToSheet(khmer, chinese, selectedGroup).catch(err => {
				showToast("❌ Add failed: " + err.message);
			});
		};
			
		// ---- Decide: ask or proceed ----
		if (!khmer && chinese) {
			askMissing("Khmer translation", chinese, khmerInput, doAdd);
			return;
		}
		if (!chinese && khmer) {
			askMissing("Chinese word", khmer, chineseInput, doAdd);
			return;
		}
		doAdd();
	};
			const closeBtn = e.querySelector("#closeAddModalBtn");
			if (closeBtn) closeBtn.onclick = () => e.remove();
			const closeBtnTop = e.querySelector("#closeAddModalBtnTop");
			if (closeBtnTop) closeBtnTop.onclick = () => e.remove();
			const editBtn = e.querySelector("#editIconFromAdd");
			if (editBtn) {
				editBtn.onclick = (ev) => window.switchToEditModalFromAdd(ev);
			}
			setTimeout(() => {
				const input = document.getElementById('addChineseInput');
				if (input) input.focus();
			}, 150);
			const rbAddBtn = document.getElementById('recycleBinAddBtn');
		if (rbAddBtn) {
			let holdTimer = null;
			let isLongPress = false;
			let longPressHandled = false;
			let pointerDownTime = 0;
			let pointerMoved = false;

			const startHold = function(e) {
				isLongPress = false;
				longPressHandled = false;
				pointerMoved = false;
				pointerDownTime = Date.now();

				if (holdTimer) {
					clearTimeout(holdTimer);
					holdTimer = null;
				}

				holdTimer = setTimeout(async () => {
					if (!pointerMoved) {
						isLongPress = true;
						longPressHandled = true;
						await permanentlyDeleteAllSoftDeletedAndClose();
						const rbCount = document.getElementById('rbCountAddModal');
						if (rbCount) rbCount.textContent = softDeletedIndices.size;
						setTimeout(() => { longPressHandled = false; }, 300);
					}
					holdTimer = null;
				}, 500);
			};

			const endHold = function(e) {
				if (holdTimer) {
					clearTimeout(holdTimer);
					holdTimer = null;
				}
				setTimeout(() => {
					if (isLongPress) {
						isLongPress = false;
					}
				}, 100);
			};

			const handleClick = function(e) {
				if (longPressHandled) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				if (isLongPress) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				e.stopPropagation();
				e.preventDefault();
				showRecycleBinModal(true);
			};

			const newBtn = rbAddBtn.cloneNode(true);
			rbAddBtn.parentNode.replaceChild(newBtn, rbAddBtn);

			newBtn.addEventListener('pointerdown', function(e) {
				startHold(e);
			});
			newBtn.addEventListener('pointerup', function(e) {
				endHold(e);
			});
			newBtn.addEventListener('pointercancel', function(e) {
				if (holdTimer) {
					clearTimeout(holdTimer);
					holdTimer = null;
				}
				isLongPress = false;
				longPressHandled = false;
			});
			newBtn.addEventListener('pointermove', function(e) {
				pointerMoved = true;
			});
			newBtn.addEventListener('click', handleClick);
		}
		}
				// Find resetBottomLayer function and replace with:

				function resetBottomLayer() {
					bottomLayerX = 0;
					bottomLayerY = 0;
					applyLayerTransforms();
					saveAllDragPositions();
					showToast("🔷 Bottom Character reset to center");
				}

				function resetTopLayer() {
					topLayerX = 0;
					topLayerY = 0;
					applyLayerTransforms();
					saveAllDragPositions();
					showToast("🔶 Top Pinyin reset to center");
				}

				// ---- MODIFIED: showLayerChoiceModal with sorted search results ----
				function showLayerChoiceModal() {
					return new Promise((e => {
						rowsSwapped = false;
						topBtnLabel = '🔶 Drag Top Pinyin';
						bottomBtnLabel = '🔷 Drag Bottom Char';

						const t = document.createElement("div");
						t.className = "modal-overlay", t.innerHTML =
							'\n                <div class="choice-modal">\n                    <h3>✧ CHOOSE ACTION ✧</h3>\n                    <div class="choice-search-area">\n                        <input type="text" id="choiceSearchInput" placeholder="🔍 Search vocabulary...">\n                        <div id="choiceSearchResults" style="max-height:200px; overflow-y:auto; margin-top:8px;"></div>\n                    </div>\n                    <div class="choice-buttons">\n                        <div class="choice-item-row">\n                            <button class="choice-top" id="topDragBtn">🔶 Drag Top Pinyin ↑</button>\n                            <div style="display:flex; gap:6px; align-items:center;"><button id="toggleTopPinyinChoiceBtn" class="reset-icon" style="background:transparent; font-size:1.2rem;">😱</button><button id="resetTopBtn" class="reset-icon" style="background:transparent;">⟳</button></div>\n                        </div>\n                        <div class="choice-item-row">\n                            <button class="choice-bottom" id="bottomDragBtn">🔷 Drag Bottom Char ↑</button>\n                            <div style="display:flex; gap:6px; align-items:center;"><button id="toggleBottomChoiceBtn" class="reset-icon" style="background:transparent; font-size:1.2rem;">😱</button><button id="resetBottomBtn" class="reset-icon" style="background:transparent;">⟳</button></div>\n                        </div>\n                        <div class="edit-group-buttons">\n                            <button id="editVocabBtn" style="background:#f59e0b;">✏️ EDIT CURRENT</button>\n                            <div style="display: flex; gap: 8px; align-items: center; flex:1;">\n                                <button id="addVocabBtn" style="background:#10b981; flex:1;">➕ ADD NEW</button>\n                                <button id="resetBothLayersBtn" class="reset-icon" style="background:transparent; box-shadow:none; font-size:1.2rem; width:auto; padding:8px;">⟳</button>\n                            </div>\n                        </div>\n                        <button class="choice-cancel" id="closeLayerChoiceBtn">✕ Cancel</button>\n                    </div>\n                </div>\n            ',
							document.body.appendChild(t);

						topBtnElement = t.querySelector('#topDragBtn');
						bottomBtnElement = t.querySelector('#bottomDragBtn');

						const n = t.querySelector("#choiceSearchInput"),
							o = t.querySelector("#choiceSearchResults");
						n.addEventListener("input", (() => {
							const query = n.value.trim().toLowerCase();
							if (!query) return void(o.innerHTML = "");
							const matches = [];
							for (let i = 0; i < vocabList.length; i++) {
								if (pendingDeletions.has(i)) continue;
								const item = vocabList[i];
								const score = getRelevanceScore(item, query);
								if (score > 0) {
									matches.push({ idx: i, item: item, score: score });
								}
							}
							matches.sort((a, b) => b.score - a.score);
							if (0 === matches.length) {
								o.innerHTML = '<div style="padding:8px; text-align:center; color:#ccc;">No matches</div>';
								return;
							}
							o.innerHTML = matches.slice(0, 30).map(({ idx }) =>
								`<div style="padding:8px; border-bottom:1px solid #555; cursor:pointer; background:rgba(255,255,255,0.1); margin:2px 0; border-radius:8px; color:white;" onclick="loadWordByMode(${idx}, true); document.querySelector('.modal-overlay')?.remove();"><strong>${escapeHtml(vocabList[idx].chinese)}</strong> — ${escapeHtml(vocabList[idx].khmer)}</div>`
							).join("");
						}));
						const i = topBtnElement,
							a = bottomBtnElement,
							r = t.querySelector("#editVocabBtn"),
							s = t.querySelector("#addVocabBtn"),
							l = t.querySelector("#closeLayerChoiceBtn"),
							d = t.querySelector("#resetTopBtn"),
							c = t.querySelector("#resetBottomBtn"),
							m = t.querySelector("#resetBothLayersBtn"),
							u = t.querySelector("#toggleTopPinyinChoiceBtn"),
							p = t.querySelector("#toggleBottomChoiceBtn"),
							h = n => { t.remove(); e(n); };

						updateLayerButtonTexts();

						const toggleBothLayers = () => {
							const charBlock = chineseElement.querySelector('.char-block');
							if (!charBlock) return;
							const pinyinEl = charBlock.querySelector('.pinyin-top');
							const mainEl = charBlock.querySelector('.chinese-main');
							const bottomEl = charBlock.querySelector('.chinese-bottom');
							if (!pinyinEl || !mainEl || !bottomEl) return;

							const mainRect = mainEl.getBoundingClientRect();
							const pinyinRect = pinyinEl.getBoundingClientRect();
							const bottomRect = bottomEl.getBoundingClientRect();

							let distPinyinToBottom = mainRect.bottom - pinyinRect.top;
							let distBottomToTop = mainRect.top - bottomRect.bottom;

							const plain = chineseElement.getAttribute('data-plain') || '';
							const len = plain.length;

							let lenFactor;
							let gap;
							if (len === 1) {
								lenFactor = 0.20;
								gap = 0.02;
							} else if (len === 2) {
								lenFactor = 0.25;
								gap = 0.03;
							} else if (len === 3) {
								lenFactor = 0.30;
								gap = 0.04;
							} else {
								lenFactor = Math.max(0.08, 0.35 - (len - 3) * 0.018);
								gap = 0.08;
							}

							topLayerY = distPinyinToBottom * lenFactor + gap;
							bottomLayerY = distBottomToTop * lenFactor - gap;
							topLayerX = 0;
							bottomLayerX = 0;
							baselineFontSizePx = null;
							applyLayerTransforms();
							saveAllDragPositions();

							swapButtonRows();
						};

						i.onclick = (ev) => {
							h("top");
						};
						a.onclick = (ev) => {
							h("bottom");
						};

						d.onclick = () => { resetTopLayer(); h(null); };
						c.onclick = () => { resetBottomLayer(); h(null); };
						m.onclick = () => {
			resetAllLayersForAllVocab();
			h(null);
		};

						u.onclick = () => {
							topPinyinVisible = !topPinyinVisible;
							applyTextVisibility();
							const topSec = document.getElementById("topPinyinSection");
							const topBtn = document.getElementById("toggleTopPinyinSectionBtn");
							if (topSec && topBtn) {
								if (!topPinyinVisible) {
									topSec.classList.add("hidden");
									topBtn.innerText = "🫣";
									u.innerText = "🫣";
								} else {
									topSec.classList.remove("hidden");
									topBtn.innerText = "😱";
									u.innerText = "😱";
								}
							}
							safeSetItem("topPinyinSectionHidden", !topPinyinVisible);
							saveAllData();
							showToast(`Top Pinyin ${topPinyinVisible ? "shown" : "hidden"}`);
						};

						p.onclick = () => {
							bottomCharVisible = !bottomCharVisible;
							applyTextVisibility();
							const bottomSec = document.getElementById("bottomSection");
							const bottomBtn = document.getElementById("toggleBottomSectionBtn");
							if (bottomSec && bottomBtn) {
								if (!bottomCharVisible) {
									bottomSec.classList.add("hidden");
									bottomBtn.innerText = "🫣";
									p.innerText = "🫣";
								} else {
									bottomSec.classList.remove("hidden");
									bottomBtn.innerText = "😱";
									p.innerText = "😱";
								}
							}
							safeSetItem("bottomSectionHidden", !bottomCharVisible);
							saveAllData();
							showToast(`Bottom Char ${bottomCharVisible ? "shown" : "hidden"}`);
						};

						r.onclick = () => {
							const idx = sidebarIndices[sidebarFocusIdx];
							if (idx !== undefined && !pendingDeletions.has(idx) && !softDeletedIndices.has(idx)) {
								requestEditModal(idx, vocabList[idx]?.sheetRow, vocabList[idx]?.khmer,
									vocabList[idx]?.chinese);
								h(null)
							} else if (softDeletedIndices.has(idx)) {
								showToast("⚠️ This word is in the recycle bin");
								h(null);
							}
						};
						s.onclick = () => { requestAddNewVocab();
							h(null); };
						l.onclick = () => h(null);
						t.onclick = ev => { if (ev.target === t) h(null); };
					}))
				}

				function getPinyinForText(e) {
					if (!e || void 0 === window.pinyinPro) return e.split("").map((e => ({ char: e, pinyin: "" })));
					try { const t = window.pinyinPro.pinyin(e, { toneType: "symbol", type: "array", multiple: !1,
								pattern: "pinyin" }), n = [];
						for (let o = 0; o < e.length; o++) { const i = e[o];
							let a = t[o] && t[o] !== i ? t[o] : "";
							if (a && !a.match(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/)) { const e = window.pinyinPro.pinyin(i, { toneType: "symbol",
										pattern: "pinyin" });
								e && e !== i && (a = e) }
							n.push({ char: i, pinyin: a }) }
						return n } catch (t) { return console.error("Pinyin error:", t), e.split("").map((e => ({ char: e,
								pinyin: "" }))) }
				}

				window.updateEditModalState = function(idx, row, chinese, khmer) {
					window.currentEdit.idx = idx;
					window.currentEdit.row = row;
					document.getElementById('editChineseInput').value = chinese;
					document.getElementById('editKhmerInput').value = khmer;
					const editGroupEl = document.getElementById('editGroupInput');
					if (editGroupEl) {
						const savedRememberedGroup = safeGetItem("vocabMaster_RememberedGroup", null);
						const itemGroup = (vocabList[idx]?.group === 'Uncategorized' || !vocabList[idx]?.group) ? '' : vocabList[idx]?.group;
						editGroupEl.value = savedRememberedGroup !== null ? savedRememberedGroup : itemGroup;
					}
					document.getElementById('editModalHeading').innerHTML =
						`✏️ EDIT Display #${getDisplayNumberFromArrayIndex(idx)}  <span id="addIconInsideEdit" onclick="window.switchToAddModalFromEdit(event)" style="font-size:1.2rem; cursor:pointer; margin-left:12px;">➕</span>`;
					document.getElementById('deleteRowBtn').innerHTML = '🗑️ DELETE Display #' + getDisplayNumberFromArrayIndex(idx);
					const addIcon = document.getElementById('addIconInsideEdit');
					if (addIcon) {
						addIcon.onclick = function(e) {
							window.switchToAddModalFromEdit(e);
						};
					}
					setTimeout(() => {
						const val = document.getElementById('editChineseInput').value.trim();
						if (val && window.editModalPerformSearch) {
							window.editModalPerformSearch(val);
						}
					}, 50);
				};

				// ---- MODIFIED: showEditModal with compact recycle bin button (icon+count) ----
				window.showEditModal = function(e, t, n, o) {
			if (!editUnlocked) return void showPasswordModal((() => { showEditModal(e, t, n, o) }));

			// Clean up any existing edit modal first
			const existingEdit = document.querySelector('.modal-overlay[data-is-edit-modal="true"]');
			if (existingEdit) existingEdit.remove();

			const i = getDisplayNumberFromArrayIndex(e),
				a = document.createElement("div");
			a.dataset.isEditModal = "true";
			const _savedGroup = safeGetItem("vocabMaster_RememberedGroup", null),
				_itemGroup = (vocabList[e]?.group === 'Uncategorized' || !vocabList[e]?.group) ? '' : (vocabList[e]?.group || ''),
				_initialEditGroup = _savedGroup !== null ? _savedGroup : _itemGroup;
					// ⚡ If this Edit modal was opened on top of an Add modal, use a higher z-index
			if (window._addModalParent) {
				a.style.zIndex = "30000";
				a.style.background = "rgba(0,0,0,0.4)";
			} else {
				a.style.zIndex = "20000";
			}
			a.className = "modal-overlay", a.innerHTML =
    `<div class="choice-modal" style="background:#1e293b; max-width:550px; width:90%; position:relative;">

    <!-- ⚡ Close button INSIDE modal, centered above edit heading -->
    <div style="display:flex; justify-content:center; margin-bottom:8px;">
        <button id="closeEditModalBtnTop" style="background:#475569; color:#fff; border:none; border-radius:60px; width:40px; height:40px; font-size:1.5rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.3); transition:all .2s;">✕</button>
    </div>

            <div class="modal-heading-row">
                <h3 id="editModalHeading">✏️ EDIT Display #${i} <span id="addIconInsideEdit" onclick="window.switchToAddModalFromEdit(event)" style="font-size:1.2rem; cursor:pointer; margin-left:12px;">➕</span></h3>
                <button id="openSheetRowBtnModal" class="sheet-btn">📊</button>
            </div>
						<div style="margin-bottom:16px;">
							<div class="input-with-search" onclick="event.stopPropagation();" ontouchstart="event.stopPropagation();">
								<button class="search-icon-btn" id="editChineseSearchBtn">✕</button>
								<input id="editChineseInput" placeholder="Chinese word" value="${escapeHtml(o)}" class="big-edit-input-icon" onclick="event.stopPropagation();" ontouchstart="event.stopPropagation();" style="font-family:'XHeiPinyin','PingFang SC','Microsoft YaHei',sans-serif !important; font-size:2.0rem !important;">
								<button class="insert-symbol-icon-inside" data-target="editChineseInput"> / </button>
							</div>
							<div class="input-with-search" onclick="event.stopPropagation();" ontouchstart="event.stopPropagation();">
		<button class="search-icon-btn" id="editKhmerClearBtn">✕</button>
		<input id="editKhmerInput" placeholder="Khmer word" value="${escapeHtml(n)}" class="big-edit-input-icon" onclick="event.stopPropagation();" ontouchstart="event.stopPropagation();" style="font-size:1.4rem !important;">
		<button class="insert-symbol-icon-inside" data-target="editKhmerInput"> / </button>
	</div>
							<div style="margin-top:8px; position:relative;">
								<div style="display:flex; align-items:center; gap:8px;">
									<label style="color:#94a3b8; font-size:0.75rem; font-weight:600; white-space:nowrap;">📁 Group:</label>
									<div style="flex:1; position:relative;">
										<input id="editGroupInput" placeholder="Type group name..." class="big-edit-input-icon" value="${escapeHtml(_initialEditGroup)}" style="padding:8px 36px 8px 14px !important; font-size:0.85rem !important; border-radius:20px !important; border:1px solid rgba(255,255,255,0.15) !important; background:rgba(0,0,0,0.4) !important; color:#ffffff !important; width:100%; box-sizing:border-box;">
										<button id="clearEditGroupBtn" type="button" title="Clear group" style="position:absolute; right:8px; top:50%; transform:translateY(-50%); background:transparent; border:none; font-size:1rem; cursor:pointer; color:#94a3b8; padding:4px 8px; border-radius:50%; transition:all .2s; line-height:1; z-index:2;">✕</button>
										<div id="editGroupDropdown" style="display:none; position:absolute; top:calc(100% + 4px); left:0; right:0; background:#1e293b; border:1px solid rgba(255,255,255,0.1); border-radius:12px; max-height:150px; overflow-y:auto; z-index:100; box-shadow:0 8px 24px rgba(0,0,0,0.4);"></div>
									</div>
								</div>
							</div>
						</div>
						<div id="vocabSearchResultsEdit" style="max-height:200px; overflow-y:auto; margin-top:8px; margin-bottom:12px;"></div>
						<div class="edit-group-buttons" style="display:flex; gap:12px; align-items:center;">
							<button id="recycleBinEditBtn" class="recycle-bin-modal-btn"><span class="recycle-bin-count" id="rbCountEditModal">${softDeletedIndices.size}</span> 🗑️</button>
							<button id="confirmUpdateBtn" style="background:#1a1a1a !important; color:#ffffff !important; border:1px solid #333333 !important; flex:1;">💾 UPDATE SHEET</button>
						</div>
						<button id="closeEditModalBtnTop" style="position:absolute; top:-45px; left:50%; transform:translateX(-50%); background:#475569; color:#fff; border:none; border-radius:60px; width:40px; height:40px; font-size:1.5rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.3); transition:all .2s; z-index:10;">✕</button>
		<div class="delete-group-btn" style="display:flex; gap:10px; align-items:center;">
			<button id="closeEditModalBtn" style="background:#475569; color:#fff; border:none; border-radius:60px; width:56px; height:56px; font-size:1.5rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,.3); transition:all .2s; flex-shrink:0;">✕</button>
			<button id="deleteRowBtn" style="flex:1;">🗑️ DELETE Display #${i}</button>
		</div>
		</div>`,
							document.body.appendChild(a);
			// ⚡ Wrap remove() so closing this Edit modal restores the parent Add modal
			const _editOriginalRemove = a.remove.bind(a);
			a.remove = function () {
				_editOriginalRemove();
				if (typeof window._restoreAddModalParent === "function") {
					window._restoreAddModalParent();
					window._restoreAddModalParent = null;
				}
			};
			a.onclick = function(event) { if (event.target === a) { a.remove(); } };
			a.querySelectorAll(".insert-symbol-icon-inside").forEach((el) => {
				const target = el.getAttribute("data-target");
				if (target) {
					el.addEventListener("click", (ev) => {
						if (el._isLongPress) {
							el._isLongPress = false;
							return;
						}
						ev.preventDefault();
						ev.stopPropagation();
						const inp = document.getElementById(target);
						if (!inp) return;
						const start = inp.selectionStart || 0;
						const end = inp.selectionEnd || 0;
						const val = inp.value;
						inp.value = val.substring(0, start) + " / " + val.substring(end);
						inp.focus();
						const newPos = start + " / ".length;
						inp.setSelectionRange(newPos, newPos);
						showToast("✓ inserted ' / '");
					});
				}
			});

			setTimeout(setupInsertSymbolLongPress, 100);

			const editChineseInput = document.getElementById("editChineseInput");
			const editKhmerInput = document.getElementById("editKhmerInput");
			const editGroupInput = document.getElementById("editGroupInput");
			const clearEditGroupBtn = document.getElementById("clearEditGroupBtn");
			const editGroupDropdown = document.getElementById("editGroupDropdown");
			const currentGroup = (vocabList[e]?.group === 'Uncategorized' || !vocabList[e]?.group) ? '' : vocabList[e]?.group;
			const savedRememberedGroup = safeGetItem("vocabMaster_RememberedGroup", null);
			if (editGroupInput) {
				editGroupInput.value = savedRememberedGroup !== null ? savedRememberedGroup : currentGroup;
			}
			if (clearEditGroupBtn && editGroupInput) {
		let clearHandled = false;

		const doClear = (ev) => {
			if (ev) {
				ev.preventDefault();
				ev.stopPropagation();
			}
			if (clearHandled) return;
			clearHandled = true;
			setTimeout(() => { clearHandled = false; }, 300);

			editGroupInput.value = "";
			safeSetItem("vocabMaster_RememberedGroup", "");

			if (editGroupDropdown) editGroupDropdown.style.display = 'none';

			editGroupInput._suppressDropdown = true;
				  editGroupInput.blur();
			setTimeout(() => { editGroupInput._suppressDropdown = false; }, 250);
		};

		clearEditGroupBtn.addEventListener("pointerdown", doClear, { passive: false });

		if (!window.PointerEvent) {
			clearEditGroupBtn.addEventListener("touchstart", doClear, { passive: false });
			clearEditGroupBtn.addEventListener("mousedown", doClear);
		}
	}
			
			// --- Searchable Group Dropdown Logic for Edit Modal ---
			function getGroupSuggestionsEdit(query) {
				const q = query.toLowerCase().trim();
				// Exclude "Uncategorized" from suggestions
				const allGroups = Array.from(groupMap.keys()).filter(g => g !== 'Uncategorized').sort();
				if (!q) return allGroups;
				return allGroups.filter(g => g.toLowerCase().includes(q));
			}
			
			function renderGroupDropdownEdit(suggestions) {
			if (!editGroupDropdown) return;
			if (suggestions.length === 0) {
				const val = editGroupInput.value.trim();
				if (val) {
					const isExisting = groupMap.has(val);
					editGroupDropdown.innerHTML = `<div class="group-suggestion-item" data-value="${escapeHtml(val)}" style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px; cursor:pointer; border-bottom:1px solid rgba(255,255,255,0.05); color:#10b981; font-weight:500;">
						<span>${isExisting ? '📁' : '➕'} "${escapeHtml(val)}"</span>
						${isExisting ? `<span class="group-edit-icon" data-group="${escapeHtml(val)}" style="color:#8b5cf6; font-size:0.9rem; padding:2px 6px; border-radius:4px; cursor:pointer; transition:all 0.15s;">✏️</span>` : ''}
					</div>`;
				} else {
					editGroupDropdown.innerHTML = `<div style="padding:8px 14px; color:#64748b; font-size:0.75rem;">Type to search or create group</div>`;
				}
				editGroupDropdown.style.display = 'block';
				
				editGroupDropdown.querySelectorAll('.group-suggestion-item').forEach(item => {
					const value = item.dataset.value;
					if (value) {
						const editIcon = item.querySelector('.group-edit-icon');
						if (editIcon) {
							editIcon.addEventListener('click', function(e) {
								e.stopPropagation();
								const groupName = this.dataset.group;
								if (groupName && groupMap.has(groupName)) {
									editGroupDropdown.style.display = 'none';
									showEditGroupModalOnTop(groupName);
								}
							});
						}
						item.addEventListener('click', function(e) {
							if (e.target.closest('.group-edit-icon')) return;
							const value = this.dataset.value;
							if (value) {
								editGroupInput.value = value;
								safeSetItem("vocabMaster_RememberedGroup", value.trim());
								editGroupDropdown.style.display = 'none';
								showToast(`📁 Group: ${value}`);
							}
						});
					}
				});
				return;
			}
			
			let html = '';
			suggestions.forEach(g => {
				const isActive = g === editGroupInput.value.trim();
				const count = groupMap.get(g)?.length || 0;
				html += `<div class="group-suggestion-item" data-value="${escapeHtml(g)}" style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px; cursor:pointer; border-bottom:1px solid rgba(255,255,255,0.05); color:#ffffff; ${isActive ? 'background:rgba(59,130,246,0.2);' : ''} transition:background 0.15s;">
					<span>${escapeHtml(g)} <span style="color:#64748b; font-size:0.65rem;">(${count})</span></span>
					<span class="group-edit-icon" data-group="${escapeHtml(g)}" style="color:#8b5cf6; font-size:0.9rem; padding:2px 6px; border-radius:4px; cursor:pointer; transition:all 0.15s;">✏️</span>
				</div>`;
			});
			
			const val = editGroupInput.value.trim();
			if (val && !suggestions.some(g => g.toLowerCase() === val.toLowerCase())) {
				const existingMatch = Array.from(groupMap.keys()).find(g => g.toLowerCase() === val.toLowerCase());
				const isExisting = !!existingMatch;
				const displayName = existingMatch || val;
				html += `<div class="group-suggestion-item" data-value="${escapeHtml(displayName)}" style="display:flex; align-items:center; justify-content:space-between; padding:8px 14px; cursor:pointer; border-bottom:1px solid rgba(255,255,255,0.05); color:#10b981; font-weight:500; border-top:1px solid rgba(255,255,255,0.08);">
					<span>${isExisting ? '📁' : '➕'} "${escapeHtml(val)}"</span>
					${isExisting ? `<span class="group-edit-icon" data-group="${escapeHtml(displayName)}" style="color:#8b5cf6; font-size:0.9rem; padding:2px 6px; border-radius:4px; cursor:pointer; transition:all 0.15s;">✏️</span>` : ''}
				</div>`;
			}
			
			editGroupDropdown.innerHTML = html;
			editGroupDropdown.style.display = 'block';
			
			editGroupDropdown.querySelectorAll('.group-suggestion-item').forEach(item => {
				const value = item.dataset.value;
				if (value) {
					const editIcon = item.querySelector('.group-edit-icon');
					if (editIcon) {
						editIcon.addEventListener('click', function(e) {
							e.stopPropagation();
							const groupName = this.dataset.group;
							if (groupName && groupMap.has(groupName)) {
								editGroupDropdown.style.display = 'none';
								showEditGroupModalOnTop(groupName);
							}
						});
					}
					item.addEventListener('click', function(e) {
						if (e.target.closest('.group-edit-icon')) return;
						const value = this.dataset.value;
						if (value) {
							editGroupInput.value = value;
							safeSetItem("vocabMaster_RememberedGroup", value.trim());
							editGroupDropdown.style.display = 'none';
							showToast(`📁 Group: ${value}`);
						}
					});
				}
			});
			
			editGroupDropdown.querySelectorAll('.group-suggestion-item').forEach(item => {
				item.addEventListener('mouseenter', function() {
					this.style.background = 'rgba(59,130,246,0.3)';
				});
				item.addEventListener('mouseleave', function() {
					const isActive = this.dataset.value === editGroupInput.value.trim();
					this.style.background = isActive ? 'rgba(59,130,246,0.2)' : '';
				});
			});
		}
			
			function filterGroupDropdownEdit() {
				const val = editGroupInput.value.trim();
				safeSetItem("vocabMaster_RememberedGroup", val);
				const suggestions = getGroupSuggestionsEdit(val);
				renderGroupDropdownEdit(suggestions);
			}
			
			editGroupInput.addEventListener('input', filterGroupDropdownEdit);
			editGroupInput.addEventListener('focus', function() {
		// ⚡ Skip if clear button just cleared the field
		if (this._suppressDropdown) return;
		const suggestions = getGroupSuggestionsEdit(this.value.trim());
		renderGroupDropdownEdit(suggestions);
	});
			editGroupInput.addEventListener('blur', function() {
				safeSetItem("vocabMaster_RememberedGroup", this.value.trim());
				setTimeout(() => {
					editGroupDropdown.style.display = 'none';
				}, 200);
			});
			editGroupInput.addEventListener('keydown', function(e) {
				if (e.key === 'Enter') {
					e.preventDefault();
					const val = this.value.trim();
					safeSetItem("vocabMaster_RememberedGroup", val);
					if (val) {
						editGroupDropdown.style.display = 'none';
						showToast(`📁 Group: ${val}`);
					}
				}
				if (e.key === 'Escape') {
					editGroupDropdown.style.display = 'none';
				}
			});
			
			const onEditOutsideClick = function(ev) {
				if (!document.body.contains(a)) {
					document.removeEventListener('click', onEditOutsideClick);
					return;
				}
				if (editGroupInput && editGroupDropdown && !editGroupInput.contains(ev.target) && !editGroupDropdown.contains(ev.target) && (!clearEditGroupBtn || !clearEditGroupBtn.contains(ev.target))) {
					editGroupDropdown.style.display = 'none';
				}
			};
			document.addEventListener('click', onEditOutsideClick);
			// --- End of Searchable Group Dropdown ---

			const editEnter = (ev) => { if (ev.key === "Enter") { ev.preventDefault(); document.getElementById("confirmUpdateBtn").click(); } };
			editChineseInput.addEventListener("keypress", editEnter);
			editKhmerInput.addEventListener("keypress", editEnter);

			const resultsEdit = document.getElementById("vocabSearchResultsEdit");

			window.currentEdit = { idx: e, row: t };

			window.editModalPerformSearch = function(query) {
				performSearch(query, resultsEdit, true);
			};

			editChineseInput.addEventListener('input', function() {
				const val = this.value.trim();
				window.editModalPerformSearch(val);
			});

			// ---- Edit modal: smart clear/undo button ----
	const editChineseSearchBtn = document.getElementById("editChineseSearchBtn");
	let editOriginalValue = editChineseInput.value;   // value loaded when modal opened
	let editLastNonEmptyValue = editChineseInput.value;

	function updateEditClearBtn() {
		if (editChineseInput.value.length === 0) {
			editChineseSearchBtn.textContent = "↪";
			editChineseSearchBtn.title = "Restore original text";
		} else {
			editChineseSearchBtn.textContent = "✕";
			editChineseSearchBtn.title = "Clear text";
		}
	}

	editChineseInput.addEventListener("input", function () {
		if (this.value.length > 0) editLastNonEmptyValue = this.value;
		updateEditClearBtn();
	});

	editChineseSearchBtn.addEventListener("click", function (ev) {
		ev.preventDefault();
		ev.stopPropagation();

		if (editChineseInput.value.length > 0) {
			editLastNonEmptyValue = editChineseInput.value;
			editChineseInput.value = "";
			window.editModalPerformSearch("");
		} else {
			editChineseInput.value = editLastNonEmptyValue || editOriginalValue || "";
			window.editModalPerformSearch(editChineseInput.value);
		}
		updateEditClearBtn();
		editChineseInput.focus();
	});

	updateEditClearBtn();  // initial state
	// ... existing Edit-Chinese block ...
	updateEditClearBtn();  // initial state

	// ---- Edit modal: smart clear/undo button for KHMER ----     ← 🟢 PASTE HERE
	const editKhmerClearBtn = document.getElementById("editKhmerClearBtn");
	let editKhmerOriginalValue = editKhmerInput.value;
	let editKhmerLastNonEmptyValue = safeGetItem("vocabMaster_EditLastKhmerText", "") || editKhmerInput.value;

	function updateEditKhmerClearBtn() {
		if (editKhmerInput.value.length === 0) {
			editKhmerClearBtn.textContent = "↪";
			editKhmerClearBtn.title = "Restore last Khmer text";
		} else {
			editKhmerClearBtn.textContent = "✕";
			editKhmerClearBtn.title = "Clear Khmer text";
		}
	}

	editKhmerInput.addEventListener("input", function () {
		if (this.value.length > 0) {
			editKhmerLastNonEmptyValue = this.value;
			safeSetItem("vocabMaster_EditLastKhmerText", this.value);
		}
		updateEditKhmerClearBtn();
	});

	editKhmerClearBtn.addEventListener("click", function (ev) {
		ev.preventDefault();
		ev.stopPropagation();

		if (editKhmerInput.value.length > 0) {
			editKhmerLastNonEmptyValue = editKhmerInput.value;
			safeSetItem("vocabMaster_EditLastKhmerText", editKhmerInput.value);
			editKhmerInput.value = "";
		} else {
			editKhmerInput.value = editKhmerLastNonEmptyValue || editKhmerOriginalValue || "";
		}
		updateEditKhmerClearBtn();
		editKhmerInput.focus();
	});

	updateEditKhmerClearBtn();  // initial state
			document.getElementById("openSheetRowBtnModal").onclick = () => {
			requestOpenSheetRow(window.currentEdit.row);
		};

			const confirmUpdate = () => {
				const ch = editChineseInput.value.trim();
				const km = editKhmerInput.value.trim();
				const selectedGroup = editGroupInput ? editGroupInput.value.trim() : '';
				safeSetItem("vocabMaster_RememberedGroup", selectedGroup);
				if (!ch && !km) {
					showToast("⚠️ At least one field required");
					return;
				}
				a.remove();
				const idx = window.currentEdit.idx;
				const row = window.currentEdit.row;
				const oldKhmer = vocabList[idx]?.khmer || '';
				const oldChinese = vocabList[idx]?.chinese || '';

				vocabList[idx] = { khmer: km || oldKhmer, chinese: ch || oldChinese, sheetRow: row, group: selectedGroup || '' };
				buildFirstCharCache();
				buildGroupMap();
				saveAllData(true);
				renderSidebarUI();
				updateDisplay();
				showToast("✅ Updated successfully");
				refreshAddModalSearch();

				const editInput = document.getElementById('editChineseInput');
				if (editInput && window.editModalPerformSearch) {
					window.editModalPerformSearch(editInput.value);
				}
				const addInput = document.getElementById('addChineseInput');
				if (addInput && window.addModalPerformSearch) {
					window.addModalPerformSearch(addInput.value);
				}

				updateVocabByRow(row, km || oldKhmer, ch || oldChinese, selectedGroup).catch(err => {
					const retryFn = () => {
						return updateVocabByRow(row, km || oldKhmer, ch || oldChinese, selectedGroup);
					};
					showRetryToast("retry Tap ⟳", retryFn);
				});
			};
			document.getElementById("confirmUpdateBtn").onclick = () => showPasswordProtectionModal(confirmUpdate,
				"update vocabulary");

			const deleteAction = () => {
				const idx = window.currentEdit.idx;
				const row = window.currentEdit.row;
				softDeleteVocab(idx, row);
				a.remove();
				renderSidebarUI();
				refreshAddModalSearch();

				const editInput = document.getElementById('editChineseInput');
				if (editInput && window.editModalPerformSearch) {
					window.editModalPerformSearch(editInput.value);
				}
				const addInput = document.getElementById('addChineseInput');
				if (addInput && window.addModalPerformSearch) {
					window.addModalPerformSearch(addInput.value);
				}
			};
			document.getElementById("deleteRowBtn").onclick = () => showPasswordProtectionModal(deleteAction,
				"delete vocabulary");
			const editCloseBtn = a.querySelector("#closeEditModalBtn");
			if (editCloseBtn) editCloseBtn.onclick = () => a.remove();
			const editCloseBtnTop = a.querySelector("#closeEditModalBtnTop");
			if (editCloseBtnTop) editCloseBtnTop.onclick = () => a.remove();

			const addIcon = a.querySelector("#addIconInsideEdit");
			if (addIcon) {
				addIcon.onclick = (ev) => window.switchToAddModalFromEdit(ev);
			}

			setTimeout(() => {
				const val = editChineseInput.value.trim();
				if (val) {
					window.editModalPerformSearch(val);
				}
			}, 100);

			setTimeout(() => {
				const input = document.getElementById('editChineseInput');
				if (input) input.focus();
			}, 150);

			const rbBtn = document.getElementById('recycleBinEditBtn');
		if (rbBtn) {
			let holdTimer = null;
			let isLongPress = false;
			let longPressHandled = false;
			let pointerDownTime = 0;
			let pointerMoved = false;

			const startHold = function(e) {
				isLongPress = false;
				longPressHandled = false;
				pointerMoved = false;
				pointerDownTime = Date.now();

				if (holdTimer) {
					clearTimeout(holdTimer);
					holdTimer = null;
				}

				holdTimer = setTimeout(async () => {
					if (!pointerMoved) {
						isLongPress = true;
						longPressHandled = true;
						await permanentlyDeleteAllSoftDeletedAndClose();
						const rbCount = document.getElementById('rbCountEditModal');
						if (rbCount) rbCount.textContent = softDeletedIndices.size;
						setTimeout(() => { longPressHandled = false; }, 300);
					}
					holdTimer = null;
				}, 500);
			};

			const endHold = function(e) {
				if (holdTimer) {
					clearTimeout(holdTimer);
					holdTimer = null;
				}
				setTimeout(() => {
					if (isLongPress) {
						isLongPress = false;
					}
				}, 100);
			};

			const handleClick = function(e) {
				if (longPressHandled) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				if (isLongPress) {
					e.preventDefault();
					e.stopPropagation();
					return;
				}
				e.stopPropagation();
				e.preventDefault();
				showRecycleBinModal(true);
			};

			const newBtn = rbBtn.cloneNode(true);
			rbBtn.parentNode.replaceChild(newBtn, rbBtn);

			newBtn.addEventListener('pointerdown', function(e) {
				startHold(e);
			});
			newBtn.addEventListener('pointerup', function(e) {
				endHold(e);
			});
			newBtn.addEventListener('pointercancel', function(e) {
				if (holdTimer) {
					clearTimeout(holdTimer);
					holdTimer = null;
				}
				isLongPress = false;
				longPressHandled = false;
			});
			newBtn.addEventListener('pointermove', function(e) {
				pointerMoved = true;
			});
			newBtn.addEventListener('click', handleClick);
		}
		};

				// ---- Recycle bin long-press handler helper (FIXED) ----
				function attachRecycleBinLongPress(button, callback, duration = 500) {
					if (!button) return button;
					let timer = null;
					let pointerMoved = false;
					let touchStartX = 0,
						touchStartY = 0;
					let isLongPress = false;
					let longPressHandled = false;

					const startPress = (e) => {
						isLongPress = false;
						longPressHandled = false;
						pointerMoved = false;
						button.dataset.longPressTriggered = 'false';

						if (e.type === 'touchstart' && e.touches) {
							touchStartX = e.touches[0].clientX;
							touchStartY = e.touches[0].clientY;
						} else if (e.type === 'mousedown') {
							touchStartX = e.clientX;
							touchStartY = e.clientY;
						}

						if (timer) clearTimeout(timer);

						timer = setTimeout(() => {
							if (!pointerMoved) {
								isLongPress = true;
								longPressHandled = true;
								button.dataset.longPressTriggered = 'true';
								callback();
								setTimeout(() => {
									button.dataset.longPressTriggered = 'false';
								}, 600);
							}
							timer = null;
						}, duration);
					};

					const movePress = (e) => {
						let cx, cy;
						if (e.type === 'touchmove' && e.touches) {
							cx = e.touches[0].clientX;
							cy = e.touches[0].clientY;
						} else if (e.type === 'mousemove') {
							cx = e.clientX;
							cy = e.clientY;
						}
						if (cx !== undefined && (Math.abs(cx - touchStartX) > 10 || Math.abs(cy - touchStartY) > 10)) {
							pointerMoved = true;
							if (timer) { clearTimeout(timer);
								timer = null; }
						}
					};

					const endPress = (e) => {
						if (timer) { clearTimeout(timer);
							timer = null; }

						if (longPressHandled || isLongPress) {
							if (e) {
								e.preventDefault();
								e.stopPropagation();
							}
						}

						window.removeEventListener('mousemove', movePress);
						window.removeEventListener('touchmove', movePress);
						window.removeEventListener('mouseup', endPress);
						window.removeEventListener('touchend', endPress);
					};

					const newBtn = button.cloneNode(true);
					button.parentNode.replaceChild(newBtn, button);

					newBtn.addEventListener('pointerdown', function(e) {
						if (e.pointerType === 'mouse' && e.button !== 0) return;
						startPress(e);
					});

					newBtn.addEventListener('pointermove', function(e) {
						movePress(e);
					});

					newBtn.addEventListener('pointerup', function(e) {
						endPress(e);
					});

					newBtn.addEventListener('pointercancel', function(e) {
						if (timer) { clearTimeout(timer);
							timer = null; }
						isLongPress = false;
						longPressHandled = false;
						button.dataset.longPressTriggered = 'false';
					});

					newBtn.addEventListener('touchstart', startPress, { passive: true });
					newBtn.addEventListener('touchmove', movePress, { passive: true });
					newBtn.addEventListener('touchend', endPress);
					newBtn.addEventListener('touchcancel', function(e) {
						if (timer) { clearTimeout(timer);
							timer = null; }
						isLongPress = false;
						longPressHandled = false;
						button.dataset.longPressTriggered = 'false';
					});

					return newBtn;
				}
				const tripleHtmlCache = new Map;

				function getTripleHTML(e) {
					if (!e) return "";
					if (tripleHtmlCache.has(e)) return tripleHtmlCache.get(e);
					try { const t = getPinyinForText(e);
						let n = "";
						for (let e = 0; e < t.length; e++) { const o = t[e].char;
							n +=
							`<div class="char-block"><div class="pinyin-top">${t[e].pinyin}</div><div class="chinese-main">${o}</div><div class="chinese-bottom">${o}</div></div>` }
						return tripleHtmlCache.set(e, n), n } catch (t) { console.warn("pinyin error", t);
						let n = "";
						for (let t = 0; t < e.length; t++) { const o = e[t];
							n +=
							`<div class="char-block"><div class="pinyin-top"></div><div class="chinese-main">${o}</div><div class="chinese-bottom">${o}</div></div>` } return n }
				}
				const _ttsClientCache = new Map();
				const _ttsClientInflight = new Map();
				const _MAX_TTS_CLIENT_CACHE = 100;

				function _normalizeTtsRate(voice, rate) {
					if (rate !== null && rate !== undefined && rate !== "" && voice && (voice.startsWith("zh-") || voice.startsWith("km-"))) {
						return String(rate).trim();
					}
					return (voice || "").toLowerCase().startsWith("zh") ? "-15%" : "0%";
				}

				function _makeTtsCacheKey(text, voice, rate) {
					return `${voice}|${_normalizeTtsRate(voice, rate)}|${String(text).trim()}`;
				}

				function fetchTtsAudioEntry(text, voice, rate = null) {
					const cleanText = String(text || "").trim();
					if (!cleanText) return Promise.resolve(null);
					const key = _makeTtsCacheKey(cleanText, voice, rate);
					const cached = _ttsClientCache.get(key);
					if (cached) {
						// Refresh LRU order
						_ttsClientCache.delete(key);
						_ttsClientCache.set(key, cached);
						return Promise.resolve(cached);
					}
					let inflight = _ttsClientInflight.get(key);
					if (inflight) return inflight;

					inflight = (async () => {
						const params = new URLSearchParams();
						params.append("text", cleanText);
						params.append("voice", voice);
						if (null !== rate && voice && (voice.startsWith("zh-") || voice.startsWith("km-"))) {
							params.append("rate", rate);
						}

						let resp = null;
						let lastErr = null;
						for (let attempt = 0; attempt < 2; attempt++) {
							try {
								resp = await fetch("/speak", {
									method: "POST",
									headers: { "Content-Type": "application/x-www-form-urlencoded" },
									body: params.toString()
								});
								if (resp.ok) break;
								lastErr = new Error("TTS fetch HTTP " + resp.status);
							} catch (err) {
								lastErr = err;
							}
							if (attempt === 0) {
								await new Promise(r => setTimeout(r, 180));
							}
						}
						if (!resp || !resp.ok) {
							throw (lastErr || new Error("TTS fetch failed"));
						}

						const arrayBuffer = await resp.arrayBuffer();
						if (!arrayBuffer || arrayBuffer.byteLength === 0) {
							throw new Error("TTS empty audio data");
						}
						const contentType = resp.headers.get("content-type") || "audio/mpeg";
						if (!contentType.toLowerCase().startsWith("audio/") && !contentType.toLowerCase().includes("octet-stream")) {
							throw new Error("Invalid TTS content type: " + contentType);
						}
						const entry = { arrayBuffer, contentType, decodedBuffer: null, decodedCtx: null, decodeFailed: false };

						// Pre-decode if Web Audio is available
						const ctx = typeof getMobileAudioContext === "function" ? getMobileAudioContext() : null;
						if (ctx && ctx.state === "running") {
							try {
								entry.decodedBuffer = await new Promise((resolve, reject) => {
									ctx.decodeAudioData(arrayBuffer.slice(0), resolve, reject);
								});
								entry.decodedCtx = ctx;
							} catch (_) {
								entry.decodeFailed = true;
							}
						}

						if (_ttsClientCache.size >= _MAX_TTS_CLIENT_CACHE) {
							const oldestKey = _ttsClientCache.keys().next().value;
							if (oldestKey) _ttsClientCache.delete(oldestKey);
						}
						_ttsClientCache.set(key, entry);
						return entry;
					})().finally(() => {
						_ttsClientInflight.delete(key);
					});

					_ttsClientInflight.set(key, inflight);
					return inflight;
				}

				function prefetchTtsAudio(text, voice, rate = null) {
					const cleanText = String(text || "").trim();
					if (!cleanText || !voice) return;
					fetchTtsAudioEntry(cleanText, voice, rate).catch(() => {});
				}

				function prefetchCurrentAndNextVocabAudio() {
					try {
						const zhVoice = document.getElementById("zhVoiceSelect")?.value;
						const kmVoice = document.getElementById("kmVoiceSelect")?.value;
						const rateSlider = document.getElementById("zhRateSlider");
						const rate = rateSlider ? (parseInt(rateSlider.value) || 0) : 0;
						const rateStr = rate === 0 ? "0%" : (rate > 0 ? "+" + rate + "%" : rate + "%");
						const kmRateStr = getKmRateStr();

						const active = getActiveVocabItemFallback();
						if (active) {
							if (active.khmer && kmVoice) prefetchTtsAudio(active.khmer, kmVoice, kmRateStr);
							if (active.chinese && zhVoice) prefetchTtsAudio(active.chinese, zhVoice, rateStr);
						}
						// Warm upcoming cards so Next/Play respond immediately
						if (typeof sidebarIndices !== "undefined" && typeof sidebarFocusIdx !== "undefined") {
							const isRemoteHfVoice = kmVoice === "km-KH-MMS-Neural" || (kmVoice && kmVoice.endsWith("-Studio"));
							const maxLookahead = isRemoteHfVoice ? 1 : 3;
							for (let offset = 1; offset <= maxLookahead; offset++) {
								if (sidebarFocusIdx + offset >= sidebarIndices.length) break;
								const nextItem = vocabList[sidebarIndices[sidebarFocusIdx + offset]];
								if (!nextItem) continue;
								if (nextItem.chinese && zhVoice && offset <= 2) prefetchTtsAudio(nextItem.chinese, zhVoice, rateStr);
								if (nextItem.khmer && kmVoice) prefetchTtsAudio(nextItem.khmer, kmVoice, kmRateStr);
							}
						}
					} catch (_) {}
				}

				async function callEdgeTTS(text, voice, rate = null, cancelToken = null) {
					if (!text) return Promise.resolve();
					if (typeof unlockMobileAudio === "function") {
						unlockMobileAudio();
					}
					const ctx = typeof getMobileAudioContext === "function" ? getMobileAudioContext() : null;
					const resumePromise = (ctx && ctx.state !== "running")
						? ctx.resume().catch(() => {})
						: Promise.resolve();

					try {
						// Start fetch immediately in parallel with AudioContext resume
						const [entry] = await Promise.all([
							fetchTtsAudioEntry(text, voice, rate),
							resumePromise
						]);
						if (!entry || (cancelToken && cancelToken.cancelled)) {
							return Promise.resolve();
						}

						// Stop any active Web Audio node
						if (activeWebAudioSource) {
							try { activeWebAudioSource.stop(); } catch (_) {}
							activeWebAudioSource = null;
						}
						// Stop any active HTML5 audio
						if (sharedEdgeAudio) {
							sharedEdgeAudio._isActivelyPlaying = false;
							try { sharedEdgeAudio.pause(); } catch (_) {}
						}
						if (currentAudio) {
							try { currentAudio.pause(); } catch (_) {}
							currentAudio = null;
						}

						// Primary engine: Web Audio API (100% reliable after user gesture on iOS Safari / Android Chrome)
						const playCtx = typeof getMobileAudioContext === "function" ? getMobileAudioContext() : ctx;
						if (playCtx) {
							if (playCtx.state !== "running") {
								await Promise.race([
									playCtx.resume().catch(() => {}),
									new Promise(r => setTimeout(r, 60))
								]);
							}
							if (cancelToken && cancelToken.cancelled) return Promise.resolve();
							if (playCtx.state === "running" && !entry.decodeFailed) {
								try {
									let audioBuffer = (entry.decodedCtx === playCtx) ? entry.decodedBuffer : null;
									if (!audioBuffer) {
										audioBuffer = await new Promise((resolve, reject) => {
											playCtx.decodeAudioData(entry.arrayBuffer.slice(0), resolve, reject);
										});
										entry.decodedBuffer = audioBuffer;
										entry.decodedCtx = playCtx;
									}
									if (cancelToken && cancelToken.cancelled) return Promise.resolve();

									return await new Promise((resolve) => {
										const source = playCtx.createBufferSource();
										source.buffer = audioBuffer;
										source.connect(playCtx.destination);
										activeWebAudioSource = source;

										let hasEnded = false;
										const safetyMs = Math.max(4000, Math.ceil((audioBuffer.duration || 2) * 1000) + 2500);
										const finish = () => {
											if (hasEnded) return;
											hasEnded = true;
											clearTimeout(safetyTimer);
											if (activeWebAudioSource === source) {
												activeWebAudioSource = null;
											}
											resolve();
										};
										const safetyTimer = setTimeout(finish, safetyMs);

										source.onended = finish;
										source.start(0);

										currentAudio = {
											paused: false,
											src: "",
											pause: function() {
												this.paused = true;
												try { source.stop(); } catch (_) {}
												finish();
											}
										};
									});
								} catch (_) {
									entry.decodeFailed = true;
								}
							}
						}

						if (cancelToken && cancelToken.cancelled) return Promise.resolve();

						// Fallback engine: Unlocked HTML5 audio element
						const audioEl = typeof getSharedEdgeAudio === "function" ? getSharedEdgeAudio() : new Audio();
						const mimeType = entry.contentType || "audio/mpeg";
						const blob = new Blob([entry.arrayBuffer], { type: mimeType });
						const blobUrl = URL.createObjectURL(blob);
						audioEl._isActivelyPlaying = true;
						audioEl.src = blobUrl;

						return await new Promise((resolve, reject) => {
							let hasEnded = false;
							const finish = () => {
								if (hasEnded) return;
								hasEnded = true;
								clearTimeout(safetyTimer);
								audioEl._isActivelyPlaying = false;
								audioEl.onended = null;
								audioEl.onerror = null;
								try { URL.revokeObjectURL(blobUrl); } catch (_) {}
								resolve();
							};
							const fail = (err) => {
								if (hasEnded) return;
								hasEnded = true;
								clearTimeout(safetyTimer);
								audioEl._isActivelyPlaying = false;
								audioEl.onended = null;
								audioEl.onerror = null;
								try { URL.revokeObjectURL(blobUrl); } catch (_) {}
								reject(err);
							};
							const safetyTimer = setTimeout(finish, 15000);

							audioEl.onended = finish;
							audioEl.onerror = () => fail(new Error("HTMLAudioElement playback error"));

							const playPromise = audioEl.play();
							if (playPromise && typeof playPromise.catch === "function") {
								playPromise.catch((err) => fail(err));
							}

							currentAudio = {
								paused: false,
								src: blobUrl,
								pause: function() {
									this.paused = true;
									try { audioEl.pause(); } catch (_) {}
									finish();
								}
							};
						});
					} catch (e) {
						console.warn("Server TTS error, attempting Web Speech API fallback:", e);
						if (typeof window !== "undefined" && "speechSynthesis" in window) {
							try {
								await new Promise((resolve) => {
									try {
										window.speechSynthesis.cancel();
										const utterance = new SpeechSynthesisUtterance(text);
										const lowerVoice = (voice || "").toLowerCase();
										utterance.lang = lowerVoice.startsWith("km")
											? "km-KH"
											: lowerVoice.startsWith("zh-tw")
											? "zh-TW"
											: lowerVoice.startsWith("zh-hk")
											? "zh-HK"
											: "zh-CN";
										let done = false;
										const finish = () => {
											if (done) return;
											done = true;
											resolve();
										};
										utterance.onend = finish;
										utterance.onerror = finish;
										setTimeout(finish, 4000);
										window.speechSynthesis.speak(utterance);
									} catch (_) {
										resolve();
									}
								});
								return;
							} catch (synthErr) {
								console.warn("Web Speech API fallback failed:", synthErr);
							}
						}
						return Promise.reject(e);
					}
				}

				async function processSpeechQueue() {
					if (!isProcessingQueue && 0 !== speechQueue.length) {
						for (isProcessingQueue = !0; speechQueue.length;) {
							const { text: e, voice: t, rate: n } = speechQueue.shift();
							try {
								await callEdgeTTS(e, t, n);
								await new Promise((e => setTimeout(e, 0)));
							} catch (e) {
								console.warn(e);
							}
						}
						isProcessingQueue = !1;
					}
				}

				function enqueueSpeech(e, t, n = null) {
					if (e) {
						if (typeof unlockMobileAudio === "function") unlockMobileAudio();
						speechQueue.push({ text: e, voice: t, rate: n });
						processSpeechQueue();
					}
				}

				function speakChineseEdge(e) {
					if (!e) return;
					if (typeof unlockMobileAudio === "function") unlockMobileAudio();
					const t = document.getElementById("zhVoiceSelect").value;
					const n = document.getElementById("zhRateSlider");
					let o = n ? parseInt(n.value) : 0;
					enqueueSpeech(e, t, 0 === o ? "0%" : o > 0 ? "+" + o + "%" : o + "%");
				}

				function getKmRateStr() {
					const s = document.getElementById("kmRateSlider");
					const r = s ? (parseInt(s.value) || 0) : 0;
					return r === 0 ? "0%" : (r > 0 ? "+" + r + "%" : r + "%");
				}

				function getActiveVocabItemFallback() {
					if (typeof sidebarIndices !== "undefined" && sidebarIndices.length > 0 &&
						typeof sidebarFocusIdx !== "undefined" && sidebarFocusIdx >= 0 && sidebarFocusIdx < sidebarIndices.length) {
						return vocabList[sidebarIndices[sidebarFocusIdx]] || null;
					}
					if (typeof normalCurrentIdx !== "undefined" && vocabList[normalCurrentIdx]) {
						return vocabList[normalCurrentIdx];
					}
					return null;
				}

				function speakKhmerEdge(e) {
					if (!e) return;
					if (typeof unlockMobileAudio === "function") unlockMobileAudio();
					enqueueSpeech(e, document.getElementById("kmVoiceSelect").value, getKmRateStr());
				}

				function speakChineseFromMain() {
					if (typeof unlockMobileAudio === "function") unlockMobileAudio();
					const e = document.getElementById("chineseWord");
					let t = ((e && e.getAttribute("data-plain")) || "").trim();
					if (!t) {
						const activeItem = getActiveVocabItemFallback();
						t = activeItem ? (activeItem.chinese || activeItem.khmer || "").trim() : "";
					}
					if (!t) return;

					if (autoTimer) {
						clearTimeout(autoTimer);
						autoTimer = null;
					}
					killAllSpeech();
					const token = { cancelled: false };
					_speechCancelToken = token;

					const reps = Math.max(1, parseInt(document.getElementById("zhReps").value) || 1);
					const voice = document.getElementById("zhVoiceSelect").value;
					const rateSlider = document.getElementById("zhRateSlider");
					let rate = rateSlider ? (parseInt(rateSlider.value) || 0) : 0;
					let rateStr = rate === 0 ? "0%" : (rate > 0 ? "+" + rate + "%" : rate + "%");

					(async () => {
						for (let i = 0; i < reps; i++) {
							if (token.cancelled) break;
							try {
								await callEdgeTTS(t, voice, rateStr, token);
							} catch (err) {
								if (!token.cancelled) console.warn("ZH TTS error:", err);
							}
							if (token.cancelled) break;
							if (i < reps - 1) {
								await new Promise(r => setTimeout(r, 40));
							}
						}
						if (!token.cancelled && autoActive) {
							startAutoCycle();
						}
					})();
				}

				function speakKhmerFromMain() {
					if (typeof unlockMobileAudio === "function") unlockMobileAudio();
					const e = document.getElementById("khmerWord");
					let t = (e ? e.innerText : "").trim();
					if (!t) {
						const activeItem = getActiveVocabItemFallback();
						t = activeItem ? (activeItem.khmer || "").trim() : "";
					}
					if (!t) return;

					if (autoTimer) {
						clearTimeout(autoTimer);
						autoTimer = null;
					}
					killAllSpeech();
					const token = { cancelled: false };
					_speechCancelToken = token;

					const reps = Math.max(1, parseInt(document.getElementById("kmReps").value) || 1);
					const voice = document.getElementById("kmVoiceSelect").value;
					const rateStr = getKmRateStr();

					(async () => {
						for (let i = 0; i < reps; i++) {
							if (token.cancelled) break;
							try {
								await callEdgeTTS(t, voice, rateStr, token);
							} catch (err) {
								if (!token.cancelled) console.warn("KM TTS error:", err);
							}
							if (token.cancelled) break;
							if (i < reps - 1) {
								await new Promise(r => setTimeout(r, 40));
							}
						}
						if (!token.cancelled && autoActive) {
							startAutoCycle();
						}
					})();
				}

				let speechOrder = 'zh_first';

				function getSpeechOrder() {
					const stored = safeGetItem('speechOrder', 'zh_first');
					if (stored === 'zh_first' || stored === 'km_first') {
						speechOrder = stored;
					}
					return speechOrder;
				}

				function toggleSpeechOrder() {
					speechOrder = (speechOrder === 'zh_first') ? 'km_first' : 'zh_first';
					safeSetItem('speechOrder', speechOrder);
					const btn = document.getElementById('speechOrderToggle');
					btn.textContent = speechOrder === 'zh_first' ? 'ZH → KM' : 'KM → ZH';
					showToast(`Speech order: ${speechOrder === 'zh_first' ? 'Chinese first' : 'Khmer first'}`);
				}

				function getBottomScaleFactor(len) {
			if (len <= 1)      return 1.00;
			if (len === 2)     return 0.95;
			if (len === 3)     return 0.85;
			if (len === 4)     return 0.70;
			if (len === 5)     return 0.55;
			if (len === 6)     return 0.45;
			if (len <= 8)      return 0.35;
			if (len <= 11)     return 0.25;
			if (len <= 14)     return 0.18;
			return 0.12;
		}

				function applyBottomAutoScale() {
					const e = document.getElementById("chineseWord");
					if (!e) return;
					const t = getBottomScaleFactor((e.getAttribute("data-plain") || "").length),
						n = Math.max(12, Math.min(120, Math.round(userSetBottomFontSize * t)));
					e.querySelectorAll(".chinese-bottom").forEach((e => e.style.fontSize = n + "px"))
				}

			 function shrinkChineseToFit() {
			const e = document.getElementById("chineseWord");
			if (!e) return;
			const t = .93 * document.getElementById("displayArea").getBoundingClientRect().width;
			if (t <= 0) return;

			const n = e.style.transform;
			const o = e.style.position;
			const i = e.style.left;
			const a = e.style.top;

			// Save current pinyin/bottom sizes before measuring
			e.style.position  = "absolute";
			e.style.left      = "0";
			e.style.top       = "0";
			e.style.transform = "none";
			e.style.fontSize  = userSetChineseFontSize + "vh";
			e.offsetHeight;

			let r = userSetChineseFontSize;
			if (e.scrollWidth > t) {
				let lo = 2, hi = userSetChineseFontSize, best = lo;
				for (let k = 0; k < 12 && !(lo > hi); k++) {
					const mid = (lo + hi) / 2;
					e.style.fontSize = mid + "vh";
					e.offsetHeight;
					if (e.scrollWidth <= t) { best = mid; lo = mid + .5; } else { hi = mid - .5; }
				}
				r = best;
			}
			e.style.fontSize  = r + "vh";
			e.style.position  = o || "absolute";
			e.style.left      = i || chineseX + "%";
			e.style.top       = a || chineseY + "%";
			e.style.transform = n || "translate(-50%, -50%)";

			document.getElementById("mZhSizeVal").innerText = Math.round(r) + "vh";

			// ✅ Pinyin sizing is now handled ENTIRELY by applyPinyinStyles()
			applyPinyinStyles();
			applyBottomAutoScale();
			applyLayerTransforms();
		}

				function shrinkKhmerToFit() {
					const e = document.getElementById("khmerWord");
					if (!e) return;
					const t = .93 * document.getElementById("displayArea").getBoundingClientRect().width;
					if (t <= 0) return;
					const n = e.style.transform,
						o = e.style.position,
						i = e.style.left,
						a = e.style.top;
					e.style.position = "absolute", e.style.left = "0", e.style.top = "0", e.style.transform = "none", e.style
						.fontSize = userSetKhmerFontSize + "vh", e.offsetHeight;
					let r = userSetKhmerFontSize;
					if (e.scrollWidth > t) { let n = 2,
							o = userSetKhmerFontSize,
							i = n; for (let a = 0; a < 12 && !(n > o); a++) { const a = (n + o) / 2;
							e.style.fontSize = a + "vh", e.offsetHeight, e.scrollWidth <= t ? (i = a, n = a + .5) : o = a - .5 }
						r = i }
					e.style.fontSize = r + "vh", e.style.position = o || "absolute", e.style.left = i || khmerX + "%", e.style
						.top = a || khmerY + "%", e.style.transform = n || "translate(-50%, -50%)", document.getElementById(
							"mKmSizeVal").innerText = Math.round(r) + "vh"
				}

				let _forceShrinkTimer = null;
				function forceShrink() {
					if (_forceShrinkTimer) clearTimeout(_forceShrinkTimer);
					_forceShrinkTimer = setTimeout(() => {
						_forceShrinkTimer = null;
						shrinkChineseToFit();
						shrinkKhmerToFit();
					}, 40);
				}
				let resizeDebounce, topPinyinVisible = !0,
					bottomCharVisible = !0;

				function updateChineseDisplay(e) {
					const t = document.getElementById("chineseWord");
					t && (t.innerHTML = getTripleHTML(e), t.setAttribute("data-plain", e), applyChineseMainStyle(),
						applyPinyinStyles(), applyBottomStyles(), applyLayerTransforms(), applyTextVisibility(), forceShrink(),
						applyBottomAutoScale())
				}

				function applyTextVisibility() {
					const e = document.getElementById("chineseWord");
					e && (e.querySelectorAll(".pinyin-top").forEach((e => e.style.display = topPinyinVisible ? "" : "none")),
						e.querySelectorAll(".chinese-bottom").forEach((e => e.style.display = bottomCharVisible ? "" :
						"none")))
				}

					   function applyChineseMainStyle() {
					const e = document.getElementById("chineseWord");
					if (!e) return;
					const t = document.getElementById("mZhFont").value,
						n = document.getElementById("mZhColor").value,
						o = document.getElementById("mZhBold").classList.contains("active"),
						i = parseFloat(document.getElementById("mZhSize").value);
					userSetChineseFontSize = i;
					e.style.fontSize = userSetChineseFontSize + "vh";

					// ✅ Reset baseline whenever user changes main size
					baselineFontSizePx = null;

					e.querySelectorAll(".chinese-main").forEach((el) => {
						el.style.fontFamily = t;
						el.style.color = n;
						el.style.fontWeight = o ? "bold" : "500";
					});
					document.getElementById("mZhSizeVal").innerText = userSetChineseFontSize + "vh";
					applyShadow();
					forceShrink();
				}

				function setChineseFontSize(e) {
					e = Math.max(2, Math.min(150, e)), userSetChineseFontSize = e, document.getElementById("chineseWord")
						.style.fontSize = userSetChineseFontSize + "vh", document.getElementById("mZhSize").value =
						userSetChineseFontSize, document.getElementById("mZhSizeVal").innerText =
						userSetChineseFontSize + "vh", saveAllData(), forceShrink()
				}

				function setKhmerFontSize(e) {
					e = Math.max(2, Math.min(150, e)), userSetKhmerFontSize = e;
					const t = document.getElementById("khmerWord");
					t && (t.style.fontSize = userSetKhmerFontSize + "vh"), document.getElementById("mKmSize").value =
						userSetKhmerFontSize, document.getElementById("mKmSizeVal").innerText =
						userSetKhmerFontSize + "vh", applyShadow(), saveAllData(), forceShrink()
				}

				function applyPinyinStyles() {
			const pinyinFont    = document.getElementById("pinyinFont").value;
			const pinyinColor   = document.getElementById("pinyinColor").value;
			const pinyinBold    = document.getElementById("pinyinBold").classList.contains("active");
			const userSpacing   = parseFloat(document.getElementById("pinyinSpacing").value);
			const userPinyinPx  = parseInt(document.getElementById("pinyinSizePx").value);
			userSetPinyinFontSize = userPinyinPx;

			const wordEl = document.getElementById("chineseWord");
			const plain  = wordEl ? (wordEl.getAttribute("data-plain") || "") : "";
			const len    = plain.length;

			// ── Compute pinyin font size from user setting × length factor ONLY ──
			// DO NOT depend on baselineFontSizePx or computed main size.
			let lenFactor;
			if (len <= 1)      lenFactor = 0.85;
			else if (len === 2) lenFactor = 0.85;
			else if (len === 3) lenFactor = 0.85;
			else if (len === 4) lenFactor = 0.70;
			else if (len === 5) lenFactor = 0.55;
			else if (len === 6) lenFactor = 0.45;
			else if (len <= 8)  lenFactor = 0.35;
			else if (len <= 11) lenFactor = 0.25;
			else if (len <= 14) lenFactor = 0.18;
			else                lenFactor = 0.12;

			const pinyinPx = Math.max(10, Math.min(120, Math.round(userPinyinPx * lenFactor)));

			// ── Compute gap from user spacing × length factor ──
			let gapFactor;
			if (len <= 3)       gapFactor = 0.8;
			else if (len <= 5)  gapFactor = 0.8;
			else if (len <= 8)  gapFactor = 0.5;
			else if (len <= 11) gapFactor = 0.3;
			else                gapFactor = 0.15;

			const scaledGap    = Math.max(0, userSpacing * gapFactor);
			const scaledRowGap = Math.max(2, 8 * gapFactor);

			// ── Apply to ALL pinyin-top elements ──
			wordEl.querySelectorAll(".pinyin-top").forEach(el => {
				if (pinyinFont !== "inherit") el.style.fontFamily = pinyinFont;
				el.style.color      = pinyinColor;
				el.style.fontWeight = pinyinBold ? "bold" : "normal";
				el.style.fontSize   = pinyinPx + "px";
			});

			// ── Apply gap to the word container ──
			wordEl.style.gap = `${scaledRowGap}px ${scaledGap}px`;

			document.getElementById("pinyinSizeVal").innerText    = userPinyinPx + "px";
			document.getElementById("pinyinSpacingVal").innerText = userSpacing + "px";

			saveAllData();
		}

						function applyBottomStyles() {
					const e = document.getElementById("chineseWord");
					if (!e) return;
					const t = document.getElementById("bottomFont").value,
						n = document.getElementById("bottomCharColor").value,
						o = document.getElementById("bottomBold").classList.contains("active");
					userSetBottomFontSize = parseInt(document.getElementById("bottomSizePx").value);
					e.querySelectorAll(".chinese-bottom").forEach((el) => {
						el.style.fontFamily = t;
						el.style.color = n;
						el.style.fontWeight = o ? "bold" : "normal";
					});
					document.getElementById("bottomSizeVal").innerText = userSetBottomFontSize + "px";
					applyBottomAutoScale();
					saveAllData();
					// ❌ REMOVED: forceShrink() — caller handles it
				}

				function updateKhmerDisplay(e) {
					const t = document.getElementById("khmerWord");
					t && (t.innerText = e, setKhmerFontSize(userSetKhmerFontSize), forceShrink())
				}

				function updateDisplay() {
					if (!sidebarIndices.length) return;
					const e = sidebarIndices[sidebarFocusIdx];
					if (void 0 === e || pendingDeletions.has(e) || softDeletedIndices.has(e)) {
						const newIdx = sidebarIndices.find(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
						if (newIdx !== undefined) {
							sidebarFocusIdx = sidebarIndices.indexOf(newIdx);
							return updateDisplay();
						}
						updateChineseDisplay("");
						document.getElementById("khmerWord").innerText = "";
						return;
					}
					const t = vocabList[e];
					updateChineseDisplay(t.chinese || t.khmer), document.getElementById("khmerWord").innerText = t.khmer ||
						"", document.querySelectorAll(".vocab-item").forEach(((e, t) => e.classList.toggle("active", t ===
						sidebarFocusIdx))), applyStyles(), forceShrink(), applyBottomAutoScale(),
						setTimeout(() => { if (typeof prefetchCurrentAndNextVocabAudio === "function") prefetchCurrentAndNextVocabAudio(); }, 0);
				}

			 let _sidebarStyleCacheKey = null;

		function applySidebarStyles() {
			const zhFont  = document.getElementById("sZhFont").value;
			const zhColor = document.getElementById("sZhColor").value;
			const zhSize  = document.getElementById("sZhSize").value;
			const kmFont  = document.getElementById("sKmFont").value;
			const kmColor = document.getElementById("sKmColor").value;
			const kmSize  = document.getElementById("sKmSize").value;

			const cacheKey = `${zhFont}|${zhColor}|${zhSize}|${kmFont}|${kmColor}|${kmSize}`;
			if (_sidebarStyleCacheKey === cacheKey) return;
			_sidebarStyleCacheKey = cacheKey;

			const root = document.documentElement.style;
			root.setProperty('--side-zh-font',  zhFont);
			root.setProperty('--side-zh-color', zhColor);
			root.setProperty('--side-zh-size',  zhSize + 'rem');
			root.setProperty('--side-km-font',  kmFont);
			root.setProperty('--side-km-color', kmColor);
			root.setProperty('--side-km-size',  kmSize + 'rem');

			applyInputFontStyle();
		}

		function applyInputFontStyle() {
			var font = document.getElementById("sZhFont") ? document.getElementById("sZhFont").value : "'XHeiPinyin'";
			["addChineseInput", "editChineseInput"].forEach(function(id) {
				var el = document.getElementById(id);
				if (el) el.style.setProperty("font-family", font + ", 'PingFang SC', 'Microsoft YaHei', sans-serif", "important");
			});
		}

				function applyStyles() {
					const e = document.getElementById("khmerWord");
					e && (e.style.fontFamily = document.getElementById("mKmFont").value, e.style.color = document
						.getElementById("mKmColor").value, e.style.fontWeight = document.getElementById("mKmBold")
						.classList.contains("active") ? "bold" : "500"), applySidebarStyles(), document.getElementById(
							"delayVal").innerText = document.getElementById("autoDelay").value + "s", document
						.getElementById("repVal").innerText = document.getElementById("zhReps").value, document
						.getElementById("kmRepVal").innerText = document.getElementById("kmReps").value,
						document.getElementById("zhRateVal") && document.getElementById("zhRateSlider") && (document.getElementById("zhRateVal").innerText = (parseInt(document.getElementById("zhRateSlider").value) > 0 ? "+" : "") + document.getElementById("zhRateSlider").value + "%"),
						document.getElementById("kmRateVal") && document.getElementById("kmRateSlider") && (document.getElementById("kmRateVal").innerText = (parseInt(document.getElementById("kmRateSlider").value) > 0 ? "+" : "") + document.getElementById("kmRateSlider").value + "%"),
						applyChineseMainStyle(), applyPinyinStyles(), applyBottomStyles(), applyShadow(), saveAllData(),
						forceShrink()
				}

				function applyShadow() {
					const e = document.getElementById("shadowSlider").value,
						t = Math.round(e);
					document.getElementById("shadowVal").innerText = t + "%";
					const n = .2 * t,
						o = `${n}px ${n}px ${.4*t}px rgba(0,0,0,${Math.min(.5,t/40)})`;
					document.querySelectorAll(".chinese-main").forEach((e => e.style.textShadow = o));
					const i = document.getElementById("khmerWord");
					i && (i.style.textShadow = o), saveAllData()
				}

		// ======================================================================
		// FIXED: Debounced saveAllData with smart vocabList change detection
		// ======================================================================
		let _saveAllDataTimer = null;
		let _lastSavedVocabSignature = '';

		function _computeVocabSignature() {
			if (!vocabList || vocabList.length === 0) return '0';
			const first = vocabList[0];
			const last = vocabList[vocabList.length - 1];
			return `${vocabList.length}|${softDeletedIndices.size}|${first ? first.chinese + first.khmer + first.group : ''}|${last ? last.chinese + last.khmer + last.group : ''}`;
		}

		function saveAllData(forceVocabSave = false) {
			if (_saveAllDataTimer) {
				clearTimeout(_saveAllDataTimer);
				_saveAllDataTimer = null;
			}
			if (forceVocabSave) {
				_lastSavedVocabSignature = '';
				_flushSaveAllData();
				return;
			}
			_saveAllDataTimer = setTimeout(_flushSaveAllData, 120);
		}
		window.addEventListener('pagehide', () => {
			if (_saveAllDataTimer) {
				clearTimeout(_saveAllDataTimer);
				_flushSaveAllData();
			}
		});

		async function _flushSaveAllData() {
			_saveAllDataTimer = null;
			// ===== 1. ALWAYS save settings (tiny, ~1KB) =====
			const settings = {
				mZhSize: userSetChineseFontSize,
				mKmSize: userSetKhmerFontSize,
				mZhColor: document.getElementById("mZhColor").value,
				mKmColor: document.getElementById("mKmColor").value,
				zhReps: document.getElementById("zhReps").value,
				kmReps: document.getElementById("kmReps").value,
				autoDelay: document.getElementById("autoDelay").value,
				sidebarVisible: sidebarVisible,
				sZhFont: document.getElementById("sZhFont").value,
				sKmFont: document.getElementById("sKmFont").value,
				sZhSize: document.getElementById("sZhSize").value,
				sKmSize: document.getElementById("sKmSize").value,
				sZhColor: document.getElementById("sZhColor").value,
				sKmColor: document.getElementById("sKmColor").value,
				vocabSpacing: document.getElementById("sVocabSpacing").value,
				zhVoice: document.getElementById("zhVoiceSelect").value,
				kmVoice: document.getElementById("kmVoiceSelect").value,
				zhRate: document.getElementById("zhRateSlider").value,
				kmRate: document.getElementById("kmRateSlider") ? document.getElementById("kmRateSlider").value : "0",
				pinyinFont: document.getElementById("pinyinFont").value,
				pinyinColor: document.getElementById("pinyinColor").value,
				pinyinBold: document.getElementById("pinyinBold").classList.contains("active"),
				pinyinSizePx: document.getElementById("pinyinSizePx").value,
				pinyinSpacing: document.getElementById("pinyinSpacing").value,
				bottomFont: document.getElementById("bottomFont").value,
				bottomCharColor: document.getElementById("bottomCharColor").value,
				bottomBold: document.getElementById("bottomBold").classList.contains("active"),
				bottomSizePx: userSetBottomFontSize,
				topPinyinVisible: topPinyinVisible,
				bottomCharVisible: bottomCharVisible,
				appMode: appMode,
				normalCurrentIdx: normalCurrentIdx,
				normalCurrentPage: normalCurrentPage,
				shadow: document.getElementById("shadowSlider").value,
				groupFilter: groupFilter
			};
			safeSetItem("vocabMaster_Settings", JSON.stringify(settings));
			safeSetItem('groupFilter', groupFilter);

			// ===== 2. Only re-serialize & write big vocab list if it actually changed =====
			const currentSig = _computeVocabSignature();
			if (currentSig === _lastSavedVocabSignature) {
				return;
			}
			_lastSavedVocabSignature = currentSig;

			safeSetItem("vocabMaster_SoftDeleted", JSON.stringify(Array.from(softDeletedIndices)));
			const softDataObj = {};
			for (let [k, v] of softDeletedData) softDataObj[k] = v;
			safeSetItem("vocabMaster_SoftData", JSON.stringify(softDataObj));

			// ===== 3. Save big vocab list (both localStorage and IndexedDB backup) =====
			if (vocabList.length > 0) {
				const compressed = compressVocabList(vocabList);
				const jsonStr = JSON.stringify(compressed);

				let success = false;

				if (!isIOS) {
					success = safeSetItem("vocabMaster_List_Compressed", jsonStr);
					if (!success && currentSheetId) {
						// Free up any legacy duplicate fastVocabCache_ keys and retry once
						try {
							for (const k of Object.keys(localStorage)) {
								if (k.startsWith('fastVocabCache_')) localStorage.removeItem(k);
							}
							resetQuotaState();
							success = safeSetItem("vocabMaster_List_Compressed", jsonStr);
						} catch (e) {}
					}
				}

				// Always mirror to IndexedDB asynchronously so reopen has a fast, quota-free fallback
				try {
					const stored = await storeVocabListInIndexedDB(compressed);
					if (stored) {
						if (!success) {
							try { localStorage.setItem('vocabMaster_List_StoredInIndexedDB', 'true'); } catch (e) {}
							try { localStorage.removeItem("vocabMaster_List_Compressed"); } catch (e) {}
						}
						const warn = document.getElementById('cacheWarning');
						if (warn) warn.style.display = 'none';
						storageQuotaExceeded = false;
						_quotaToastShown = false;
					} else if (!success && !isIOS) {
						const warn = document.getElementById('cacheWarning');
						if (warn) warn.style.display = 'block';
					}
				} catch (idbError) {
					console.warn('IndexedDB store error:', idbError);
					if (!success && !isIOS) {
						const warn = document.getElementById('cacheWarning');
						if (warn) warn.style.display = 'block';
					}
				}
			} else {
				try { localStorage.removeItem("vocabMaster_List_Compressed"); } catch (e) {}
				try { localStorage.removeItem('vocabMaster_List_StoredInIndexedDB'); } catch (e) {}
				try { await clearVocabListFromIndexedDB(); } catch (e) {}
			}
		}

		function restoreSoftDeletedState() {
			softDeletedIndices.clear();
			softDeletedData.clear();
			try {
				const softDeletedStr = safeGetItem("vocabMaster_SoftDeleted", "[]");
				const softArr = JSON.parse(softDeletedStr);
				if (Array.isArray(softArr)) {
					for (const idx of softArr) {
						if (idx >= 0 && idx < vocabList.length) {
							softDeletedIndices.add(idx);
						}
					}
				}
			} catch (e) { console.warn("Soft-deleted parse error:", e); }

			try {
				const softDataStr = safeGetItem("vocabMaster_SoftData", "{}");
				const softDataObj = JSON.parse(softDataStr);
				if (softDataObj && typeof softDataObj === 'object') {
					for (let [k, v] of Object.entries(softDataObj)) {
						const idx = parseInt(k);
						if (!isNaN(idx) && idx >= 0 && idx < vocabList.length) {
							softDeletedData.set(idx, v);
						}
					}
				}
			} catch (e) { console.warn("Soft-data parse error:", e); }
		}

			   // ======================================================================
		// FIXED: loadSettings with IndexedDB fallback
		// ======================================================================
		function loadSettings() {
			const settingsStr = safeGetItem("vocabMaster_Settings", null);
			if (settingsStr) {
				try {
					const t = JSON.parse(settingsStr);
					userSetChineseFontSize = t.mZhSize || 42;
					userSetKhmerFontSize = t.mKmSize || 42;
					document.getElementById("mZhSize").value = userSetChineseFontSize;
					document.getElementById("mKmSize").value = userSetKhmerFontSize;
					document.getElementById("mZhColor").value = t.mZhColor || "#000000";
					document.getElementById("mKmColor").value = t.mKmColor || "#000000";
					document.getElementById("zhReps").value = t.zhReps || 1;
					document.getElementById("kmReps").value = t.kmReps || 1;
					let n = void 0 !== t.autoDelay ? t.autoDelay : 0;
					document.getElementById("autoDelay").value = n;
					document.getElementById("delayVal").innerText = n + "s";
					if (void 0 !== t.shadow) document.getElementById("shadowSlider").value = t.shadow;
					if (t.sZhFont) document.getElementById("sZhFont").value = t.sZhFont;
					if (t.sKmFont) document.getElementById("sKmFont").value = t.sKmFont;
					if (t.sZhSize) document.getElementById("sZhSize").value = t.sZhSize;
					if (t.sKmSize) document.getElementById("sKmSize").value = t.sKmSize;
					if (t.sZhColor) document.getElementById("sZhColor").value = t.sZhColor || "#000000";
					if (t.sKmColor) document.getElementById("sKmColor").value = t.sKmColor || "#000000";
					document.getElementById("sVocabSpacing").value = t.vocabSpacing || 8;
					document.body.style.setProperty("--vocab-spacing", (t.vocabSpacing || 8) + "px");
					document.getElementById("vocabSpacingVal").innerText = (t.vocabSpacing || 8) + "px";
					const zhSelect = document.getElementById("zhVoiceSelect");
					if (zhSelect) {
						if (t.zhVoice && Array.from(zhSelect.options).some(opt => opt.value === t.zhVoice)) {
							zhSelect.value = t.zhVoice;
						} else {
							zhSelect.value = "zh-TW-HsiaoChenNeural";
						}
					}
					const kmSelect = document.getElementById("kmVoiceSelect");
					if (kmSelect) {
						let targetKmVoice = t.kmVoice;
						if (targetKmVoice === "km-KH-MMS-Local") targetKmVoice = "km-KH-MMS-Neural";
						if (targetKmVoice === "km-KH-gTTS-Slow") targetKmVoice = "km-KH-gTTS";
						if (targetKmVoice && Array.from(kmSelect.options).some(opt => opt.value === targetKmVoice)) {
							kmSelect.value = targetKmVoice;
						} else {
							kmSelect.value = "km-KH-SreymomNeural";
						}
					}
					const rateVal = void 0 !== t.zhRate ? t.zhRate : -15;
					document.getElementById("zhRateSlider").value = rateVal;
					document.getElementById("zhRateVal").innerText = (parseInt(rateVal) > 0 ? "+" : "") + rateVal + "%";
					const kmRateSlider = document.getElementById("kmRateSlider");
					const kmRateLabel = document.getElementById("kmRateVal");
					const kmRateVal = void 0 !== t.kmRate ? t.kmRate : 0;
					if (kmRateSlider) kmRateSlider.value = kmRateVal;
					if (kmRateLabel) kmRateLabel.innerText = (parseInt(kmRateVal) > 0 ? "+" : "") + kmRateVal + "%";
					if (t.pinyinFont) {
						document.getElementById("pinyinFont").value = (t.pinyinFont === "inherit" || t.pinyinFont === "normal") ? "'Baguette Simplified'" : t.pinyinFont;
						if (!document.getElementById("pinyinFont").value) document.getElementById("pinyinFont").value = "'Baguette Simplified'";
					}
					if (t.pinyinColor) {
			const legacyThemeColor = (safeGetItem("vocabMaster_NightMode", "false") === "true") ? "#ffffff" : "#000000";
			document.getElementById("pinyinColor").value = (t.pinyinColor === "#fbbf24" || t.pinyinColor === "#f59e0b" || t.pinyinColor === "#ffbf00") ? legacyThemeColor : t.pinyinColor;
		}
					if (void 0 !== t.pinyinBold) {
						const e = document.getElementById("pinyinBold");
						t.pinyinBold ? e.classList.add("active") : e.classList.remove("active");
					}
					if (t.pinyinSizePx) {
						document.getElementById("pinyinSizePx").value = t.pinyinSizePx;
						userSetPinyinFontSize = parseInt(t.pinyinSizePx);
					}
					if (t.pinyinSpacing) document.getElementById("pinyinSpacing").value = t.pinyinSpacing;
					if (t.bottomFont) {
						document.getElementById("bottomFont").value = t.bottomFont;
						if (!document.getElementById("bottomFont").value) document.getElementById("bottomFont").value = "'SingKhmer'";
					}
				   if (t.bottomCharColor) {
			const legacyThemeColor = (safeGetItem("vocabMaster_NightMode", "false") === "true") ? "#ffffff" : "#000000";
			document.getElementById("bottomCharColor").value = (t.bottomCharColor === "#60a5fa" || t.bottomCharColor === "#3b82f6" || t.bottomCharColor === "#0000ff") ? legacyThemeColor : t.bottomCharColor;
		}
					if (void 0 !== t.bottomBold) {
						const e = document.getElementById("bottomBold");
						t.bottomBold ? e.classList.add("active") : e.classList.remove("active");
					}
					if (t.bottomSizePx) {
						document.getElementById("bottomSizePx").value = t.bottomSizePx;
						userSetBottomFontSize = parseInt(t.bottomSizePx);
					}
					if (void 0 !== t.topPinyinVisible) topPinyinVisible = t.topPinyinVisible;
					bottomCharVisible = void 0 === t.bottomCharVisible || t.bottomCharVisible;
					if ("sequential" === t.appMode) {
						appMode = "sequential";
						document.getElementById("modeToggleBtn").innerText = "SEQUENTIAL";
						document.getElementById("modeToggleBtn").classList.remove("mode-random-active");
						document.getElementById("modeToggleBtn").classList.add("mode-sequential-active");
					} else {
						appMode = "random";
						document.getElementById("modeToggleBtn").innerText = "RANDOM";
						document.getElementById("modeToggleBtn").classList.remove("mode-sequential-active");
						document.getElementById("modeToggleBtn").classList.add("mode-random-active");
					}
					normalCurrentIdx = t.normalCurrentIdx || 0;
					normalCurrentPage = t.normalCurrentPage || 0;
					sidebarVisible = void 0 !== t.sidebarVisible && t.sidebarVisible;
					if (!sidebarVisible) {
						document.getElementById("rightSide").classList.add("hidden");
						document.getElementById("sidebarToggleBtn").innerText = "SHOW SIDEBAR";
					}
					if (t.groupFilter) {
						groupFilter = t.groupFilter;
					}
				} catch (e) { console.warn("Settings parse error:", e); }
		 } else {
			document.getElementById("pinyinFont").value = "'Baguette Simplified'";
			document.getElementById("pinyinColor").value = "#000000";
			document.getElementById("pinyinSizePx").value = "49";
			userSetPinyinFontSize = 49;
			document.getElementById("pinyinSpacing").value = "9";
			document.getElementById("bottomFont").value = "'SingKhmer'";
			document.getElementById("bottomSizePx").value = "55";
			userSetBottomFontSize = 55;
			document.getElementById("mZhColor").value = "#000000";
			document.getElementById("mKmColor").value = "#000000";
			document.getElementById("sZhColor").value = "#000000";
			document.getElementById("sKmColor").value = "#000000";
			document.getElementById("bottomCharColor").value = "#000000";
			document.getElementById("shadowSlider").value = "3";
			document.getElementById("autoDelay").value = "0";
			document.getElementById("delayVal").innerText = "0s";
			document.getElementById("zhVoiceSelect").value = "zh-CN-YunxiNeural";
			document.getElementById("zhRateSlider").value = "-15";
			document.getElementById("zhRateVal").innerText = "-15%";
			if (document.getElementById("kmRateSlider")) document.getElementById("kmRateSlider").value = "0";
			if (document.getElementById("kmRateVal")) document.getElementById("kmRateVal").innerText = "0%";
			sidebarVisible = false;
			document.getElementById("rightSide").classList.add("hidden");
			document.getElementById("sidebarToggleBtn").innerText = "SHOW SIDEBAR";
			bottomCharVisible = true;
			document.body.classList.remove("night-mode");
			const darkBtn = document.getElementById("dragDarkModeBtn");
			if (darkBtn) darkBtn.innerHTML = "🌙";
			groupFilter = safeGetItem('groupFilter', '__ALL__');
		}

			// One-time default migration for Chinese voice (Yunxi ♂), Speech Rate (-15%), Next Word Delay (0s), and Top Pinyin size 49px / spacing 9px
			if (safeGetItem("vocabMaster_Defaults_Yunxi_Pinyin49_Spacing9", "") !== "1") {
				const zhSelect = document.getElementById("zhVoiceSelect");
				if (zhSelect) zhSelect.value = "zh-CN-YunxiNeural";
				const rateSlider = document.getElementById("zhRateSlider");
				if (rateSlider) rateSlider.value = "-15";
				const rateLabel = document.getElementById("zhRateVal");
				if (rateLabel) rateLabel.innerText = "-15%";
				const delaySlider = document.getElementById("autoDelay");
				if (delaySlider) delaySlider.value = "0";
				const delayLabel = document.getElementById("delayVal");
				if (delayLabel) delayLabel.innerText = "0s";
				const pSize = document.getElementById("pinyinSizePx");
				if (pSize) { pSize.value = "49"; userSetPinyinFontSize = 49; }
				const pSpace = document.getElementById("pinyinSpacing");
				if (pSpace) pSpace.value = "9";
				safeSetItem("vocabMaster_Defaults_Yunxi_Pinyin49_Spacing9", "1");
			}

			// One-time migration to ensure Bottom Font is SingKhmer and Pinyin Font does not stay on removed Normal/inherit
			if (safeGetItem("vocabMaster_Defaults_BottomSingKhmer_PinyinNoNormal", "") !== "1") {
				const bFont = document.getElementById("bottomFont");
				if (bFont) bFont.value = "'SingKhmer'";
				const pFont = document.getElementById("pinyinFont");
				if (pFont && (pFont.value === "inherit" || pFont.value === "normal" || !pFont.value)) {
					pFont.value = "'Baguette Simplified'";
				}
				safeSetItem("vocabMaster_Defaults_BottomSingKhmer_PinyinNoNormal", "1");
			}

			// ===== RESTORE SHEET ID, API URL, AND PASSWORD FIRST =====
			let sheetId = safeGetItem("vocabMaster_SheetId", "");
			if (!sheetId && typeof DEFAULT_SHEET_ID !== "undefined" && DEFAULT_SHEET_ID) {
				sheetId = DEFAULT_SHEET_ID;
				safeSetItem("vocabMaster_SheetId", sheetId);
			}
			if ((sheetId === "1cWW8WTKANJrhmwFqo6Um1uMAqTXXsthnOvhAyJL-pxM" || sheetId === "1dn58fQpFy8ewh6ozrOIgvNFlq7FRfBvN_egm-RU6tBA") && typeof DEFAULT_SHEET_ID !== "undefined" && DEFAULT_SHEET_ID) {
				sheetId = DEFAULT_SHEET_ID;
				safeSetItem("vocabMaster_SheetId", sheetId);
				safeRemoveItem("vocabMaster_List_Compressed");
				safeRemoveItem("fastVocabCache_1cWW8WTKANJrhmwFqo6Um1uMAqTXXsthnOvhAyJL-pxM");
				safeRemoveItem("fastVocabCache_1dn58fQpFy8ewh6ozrOIgvNFlq7FRfBvN_egm-RU6tBA");
				safeRemoveItem("vocabMaster_LastContentHash");
				clearVocabListFromIndexedDB().catch(() => {});
			}
			if (sheetId) {
				currentSheetId = sheetId;
				currentSheetUrl = `https://docs.google.com/spreadsheets/d/${sheetId}`;
				let cachedTitle = safeGetItem('sheetName_' + sheetId, '');
				if (!cachedTitle && (sheetId === DEFAULT_SHEET_ID || sheetId === "1DDDP-Xjtb5kzTM_3HZxcoxtX4fGUtZJ2ARn1qaj5uMo")) {
					if (typeof DEFAULT_SHEET_NAME !== "undefined" && DEFAULT_SHEET_NAME) {
						cachedTitle = DEFAULT_SHEET_NAME;
						safeSetItem('sheetName_' + sheetId, cachedTitle);
					}
				}
				const titleEl = document.getElementById("studioTitleSpan");
				if (titleEl) {
					if (cachedTitle && !cachedTitle.startsWith('http')) {
						setMarqueeTitle(titleEl, cachedTitle);
					}
					// ⚡ Always auto-update live Google Sheet title in background
					autoUpdateSheetTitle(sheetId);
				}
			}

			const apiUrl = safeGetItem("vocabMaster_ApiUrl", "");
			if (apiUrl) {
				detectedApiUrl = apiUrl;
			}

			const password = safeGetItem("vocabMaster_Password", "");
			if (password) {
				dynamicPassword = password;
			}

			// ---- Load vocab list synchronously from localStorage (check both primary and legacy cache key) ----
			const compressedStr = safeGetItem("vocabMaster_List_Compressed", null) ||
				(currentSheetId ? safeGetItem("fastVocabCache_" + currentSheetId, null) : null);
			if (compressedStr) {
				try {
					const compressed = JSON.parse(compressedStr);
					if (Array.isArray(compressed) && compressed.length > 0) {
						vocabList = decompressVocabList(compressed);
						vocabularyData = vocabList;
						lastSheetDataHash = computeSheetHash(vocabList);
						_lastSavedVocabSignature = _computeVocabSignature();
						console.log('📦 Loaded vocab list synchronously from localStorage:', vocabList.length, 'words');
					}
				} catch (e) { console.warn("Vocab list parse error:", e); }
			}

			// ---- Restore soft-deleted data AFTER vocabList is populated ----
			if (vocabList.length > 0) {
				restoreSoftDeletedState();
				_lastSavedVocabSignature = _computeVocabSignature();
			}

			checkPasswordVerifiedSession();

			applyChineseMainStyle();
			applyPinyinStyles();
			applyBottomStyles();
			applyTextVisibility();
			setKhmerFontSize(userSetKhmerFontSize);
			applyShadow();
			applyBottomAutoScale();

			updateRecycleBinBadge();
			setTimeout(setupInsertSymbolLongPress, 200);
			
			
		 if (isIOS) {
				const warn = document.getElementById('cacheWarning');
				if (warn) warn.style.display = 'none';
			}
		}

				function toggleBold(e, t) {
					const n = document.getElementById(e);
					n && (n.classList.toggle("active"), t && "function" == typeof t ? t() : applyStyles())
				}

				function switchTab(e) {
					document.querySelectorAll(".tab-btn").forEach((e => e.classList.remove("active"))), document.getElementById(
							"tab" + e.charAt(0).toUpperCase() + e.slice(1)).classList.add("active"), document
						.querySelectorAll(".control-group").forEach((t => t.classList.toggle("active", t.id.startsWith(e)))),
						"side" !== e || sidebarVisible || toggleSidebar()
				}

				function setupBackgroundClick() {
					const area = document.getElementById("bgClickArea");
					let longPressTimer = null;
					let isLongPress = false;
					let hasMoved = false;
					let pressStartX = 0,
						pressStartY = 0;
					let tapProcessed = false;
					let touchInProgress = false;
					let lastTouchEndTime = 0;

					const shouldHandle = (target) => {
						return !target.closest('#floatingMenu') &&
							!target.closest('.chinese-word') &&
							!target.closest('.khmer-text') &&
							!target.closest('.emoji-container') &&
							!target.closest('.sidebar') &&
							!target.closest('.resizer') &&
							!target.closest('.modal-overlay') &&
							!target.closest('#minimizedTrigger');
					};

					const startPress = (e) => {
    if (e.type === 'mousedown' && Date.now() - lastTouchEndTime < 300) {
        return;
    }
    const touch = e.touches ? e.touches[0] : e;
    const target = e.target;
    if (!shouldHandle(target)) return;
    if (e.type === 'mousedown' && touchInProgress) return;
    tapProcessed = false;
    if (e.type === 'touchstart') {
        touchInProgress = true;
        // ⚡ NEW — kill any text selection immediately on background touch
        try {
            const sel = window.getSelection && window.getSelection();
            if (sel && sel.rangeCount > 0) sel.removeAllRanges();
        } catch (err) {}
    }
    pressStartX = touch.clientX;
    pressStartY = touch.clientY;
    hasMoved = false;
    isSwiping = false;
    isLongPress = false;
    if (longPressTimer) clearTimeout(longPressTimer);
    longPressTimer = setTimeout(() => {
        if (!hasMoved && !isSwiping && shouldHandle(target)) {
            // ⚡ NEW — clear selection again right before opening the modal
            try {
                const sel = window.getSelection && window.getSelection();
                if (sel && sel.rangeCount > 0) sel.removeAllRanges();
            } catch (err) {}
            requestAddNewVocab();
            isLongPress = true;
        }
        longPressTimer = null;
    }, 500);
};

					const movePress = (e) => {
						if (longPressTimer) {
							const touch = e.touches ? e.touches[0] : e;
							const dx = touch.clientX - pressStartX;
							const dy = touch.clientY - pressStartY;
							if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
								hasMoved = true;
								isSwiping = true;
								clearTimeout(longPressTimer);
								longPressTimer = null;
							}
						}
					};

					const endPress = (e) => {
						if (e.type === 'mouseup' && Date.now() - lastTouchEndTime < 300) {
							return;
						}
						if (tapProcessed) return;
						if (e.type === 'mouseup' && touchInProgress) {
							return;
						}
						if (longPressTimer) {
							clearTimeout(longPressTimer);
							longPressTimer = null;
						}
						if (isLongPress || isSwiping || hasMoved) {
							isLongPress = false;
							isSwiping = false;
							hasMoved = false;
							tapProcessed = true;
							if (e.type === 'touchend') {
								touchInProgress = false;
								lastTouchEndTime = Date.now();
							}
							return;
						}
						const target = e.target;
						if (!shouldHandle(target)) {
							tapProcessed = true;
							if (e.type === 'touchend') {
								touchInProgress = false;
								lastTouchEndTime = Date.now();
							}
							return;
						}
						const floatingMenu = document.getElementById('floatingMenu');
						const isMenuVisible = floatingMenu && floatingMenu.style.display !== 'none';
						if (isMenuVisible) {
							toggleMenu(true);
						} else {
							if (appMode === 'sequential') {
								goNextNormal();
							} else {
								pickRandom();
							}
						}
						if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement
								.tagName === 'TEXTAREA')) {
							document.activeElement.blur();
						}
						tapProcessed = true;
						if (e.type === 'touchend') {
							touchInProgress = false;
							lastTouchEndTime = Date.now();
						}
					};

					area.addEventListener('mousedown', startPress);
					area.addEventListener('touchstart', startPress, { passive: true });
					area.addEventListener('mousemove', movePress);
					area.addEventListener('touchmove', movePress, { passive: true });
										area.addEventListener('mouseup', endPress);
					area.addEventListener('touchend', endPress);
					area.addEventListener('wheel', (e) => {
						if (!e.ctrlKey) {
							if (e.deltaY < 0) {
								e.preventDefault();
								if (appMode === 'random') historyNext();
								else goNextNormal();
							} else if (e.deltaY > 0) {
								e.preventDefault();
								if (appMode === 'random') historyPrev();
								else goPrevNormal();
							}
							blurSearchInput();
						}
					}, { passive: false });

					// ⚡ Block native context menu (Select All / Paste bubble) on background
					area.addEventListener('contextmenu', function (e) {
						if (!shouldHandle(e.target)) return;
						e.preventDefault();
						try {
							const sel = window.getSelection && window.getSelection();
							if (sel && sel.rangeCount > 0) sel.removeAllRanges();
						} catch (err) {}
					});

					// ⚡ Global guard — wipe any selection that starts in the background
					if (!window._bgSelectionGuard) {
						window._bgSelectionGuard = true;
						document.addEventListener('selectionchange', function () {
							const sel = window.getSelection && window.getSelection();
							if (!sel || sel.rangeCount === 0) return;
							const anchor = sel.anchorNode;
							if (!anchor) return;
							const node = anchor.nodeType === 1 ? anchor : anchor.parentElement;
							if (!node || !node.closest) return;
							if (node.closest(
								'input, textarea, select, [contenteditable="true"], ' +
								'#floatingMenu, .modal-overlay, .sidebar, .vocab-item'
							)) return;
							if (node.closest('#bgClickArea')) {
								try { sel.removeAllRanges(); } catch (err) {}
							}
						});
					}
				}   // ← ⚡ THIS closes setupBackgroundClick() — the two new blocks must be ABOVE this line

				function setupSidebarWheelNavigation() {
					const e = document.getElementById("sidebarList");
					e && e.addEventListener("wheel", (function(e) {
						e.ctrlKey && (e.preventDefault(), e.deltaY < 0 ? moveSidebarFocus(-1) : e.deltaY > 0 &&
							moveSidebarFocus(1))
					}), { passive: !1 })
				}

				function toggleMenu(e) {
		const gear = document.getElementById("minimizedTrigger");
		const menu = document.getElementById("floatingMenu");

		if (e) {
			menu.style.display = "none";
			gear.style.display = "flex";
			// ⚡ Re-clamp gear position in case viewport changed
			if (typeof applyStoredGearPosition === 'function') {
				applyStoredGearPosition();
			}
		} else {
			menu.style.display = "block";
			gear.style.display = "none";
			applyStoredMenuPosition();
			// ⚡ Clamp menu into current viewport right after showing
			requestAnimationFrame(() => {
				if (typeof repositionFloatingUI === 'function') {
					repositionFloatingUI();
				}
			});
		}
	}
				window.toggleMenu = toggleMenu;
				window.addEventListener("resize", (() => { resizeDebounce && clearTimeout(resizeDebounce), resizeDebounce =
						setTimeout((() => { forceShrink(), applyBottomAutoScale() }), 150) })), window.addEventListener(
					"orientationchange", (() => { setTimeout((() => { forceShrink(), applyBottomAutoScale() }), 100) }));
				let chineseElement = null,
					khmerElement = null,
					chineseX = 50,
					chineseY = 40,
					khmerX = 50,
					khmerY = 70,
					topLayerX = 0,
					topLayerY = 0,
					bottomLayerX = 0,
					bottomLayerY = 0,
					dragActive = !1,
					dragType = null,
					dragStartMouseX = 0,
					dragStartMouseY = 0,
					dragStartLeft = 0,
					dragStartTop = 0,
					dragStartTopX = 0,
					dragStartTopY = 0,
					dragStartBottomX = 0,
					dragStartBottomY = 0,
					longPressTimer = null,
					pressStartX = 0,
					pressStartY = 0,
					hasMovedDuringPress = !1,
					isSwiping = !1;
				const canvas = document.getElementById("displayArea");
				let initialPinchDistance = 0,
					initialFontSize = 0,
					isPinching = !1;

				function getDistanceFromTouches(e) { const t = e[0].clientX - e[1].clientX,
						n = e[0].clientY - e[1].clientY; return Math.hypot(t, n) }

				function handlePinchStart(e, t) { 2 === e.touches.length && (e.preventDefault(), isPinching = !0,
						initialPinchDistance = getDistanceFromTouches(e.touches), initialFontSize = "chinese" === t ?
						userSetChineseFontSize : userSetKhmerFontSize) }

				function handlePinchMove(e, t) {
					if (isPinching && 2 === e.touches.length) { e.preventDefault(); const n = getDistanceFromTouches(e
							.touches); if (initialPinchDistance > 0) { let e = initialFontSize * (n / initialPinchDistance);
							e = Math.max(2, Math.min(150, e)), "chinese" === t ? setChineseFontSize(Math.round(e)) :
								setKhmerFontSize(Math.round(e)) } } }

				function handlePinchEnd() { isPinching = !1, initialPinchDistance = 0 }

				function saveAllDragPositions() {
					safeSetItem("drag_chineseX", chineseX);
					safeSetItem("drag_chineseY", chineseY);
					safeSetItem("drag_khmerX", khmerX);
					safeSetItem("drag_khmerY", khmerY);
					safeSetItem("drag_topX", topLayerX);
					safeSetItem("drag_topY", topLayerY);
					safeSetItem("drag_bottomX", bottomLayerX);
					safeSetItem("drag_bottomY", bottomLayerY);
					if (baselineFontSizePx !== null) {
						safeSetItem("drag_baselineFontSize", baselineFontSizePx);
					}
				}

				function loadAllDragPositions() {
					chineseX = parseFloat(safeGetItem("drag_chineseX", "50"));
					chineseY = parseFloat(safeGetItem("drag_chineseY", "40"));
					khmerX = parseFloat(safeGetItem("drag_khmerX", "50"));
					khmerY = parseFloat(safeGetItem("drag_khmerY", "70"));
					topLayerX = parseFloat(safeGetItem("drag_topX", "0"));
					topLayerY = parseFloat(safeGetItem("drag_topY", "0"));
					bottomLayerX = parseFloat(safeGetItem("drag_bottomX", "0"));
					bottomLayerY = parseFloat(safeGetItem("drag_bottomY", "0"));
					const bl = parseFloat(safeGetItem("drag_baselineFontSize", "null"));
					if (!isNaN(bl) && bl > 0) baselineFontSizePx = bl;
					if (chineseElement) {
						chineseElement.style.left = chineseX + "%";
						chineseElement.style.top = chineseY + "%";
					}
					if (khmerElement) {
						khmerElement.style.left = khmerX + "%";
						khmerElement.style.top = khmerY + "%";
					}
					applyLayerTransforms();
				}

				function resetChinesePosition() { chineseX = 50, chineseY = 40, chineseElement && (chineseElement.style.left =
						"50%", chineseElement.style.top = "40%"), saveAllDragPositions(), forceShrink() }

				function resetKhmerPosition() { khmerX = 50, khmerY = 70, khmerElement && (khmerElement.style.left = "50%",
						khmerElement.style.top = "70%"), saveAllDragPositions(), forceShrink() }

				function onChinesePointerDown(e) {
					e.preventDefault(), e.stopPropagation();
					const t = e.clientX ?? (e.touches ? e.touches[0].clientX : 0),
						n = e.clientY ?? (e.touches ? e.touches[0].clientY : 0);
					pressStartX = t, pressStartY = n, hasMovedDuringPress = !1;

					const target = e.target;
					const isPinyinTop = target && target.classList && target.classList.contains('pinyin-top');
					const isChineseBottom = target && target.classList && target.classList.contains('chinese-bottom');

					longPressTimer = setTimeout((async () => {
						if (!hasMovedDuringPress && !dragActive && !copyLocked) {
							if (isPinyinTop) {
								startLayerDrag("top", pressStartX, pressStartY);
								longPressTimer = null;
								return;
							} else if (isChineseBottom) {
								startLayerDrag("bottom", pressStartX, pressStartY);
								longPressTimer = null;
								return;
							} else {
								const e = chineseElement.getAttribute("data-plain") || "";
								e && (isIOS ? showCopyPopupWithButton(e, "Chinese") : await copyTextDirectly(e,
								"Chinese"));
								const t = await showLayerChoiceModal();
								"top" === t ? startLayerDrag("top", pressStartX, pressStartY) : "bottom" === t &&
									startLayerDrag("bottom", pressStartX, pressStartY);
							}
						}
						longPressTimer = null
					}), 250);

					window.addEventListener("mousemove", onPressMove), window.addEventListener("touchmove", onPressMove),
						window.addEventListener("mouseup", onPressEnd), window.addEventListener("touchend", onPressEnd)
				}

				function onKhmerPointerDown(e) {
					e.preventDefault(), e.stopPropagation();
					let t = null,
						n = !1;
					const o = () => { n = !0, t && clearTimeout(t) },
						i = () => { t && clearTimeout(t), window.removeEventListener("mousemove", o), window.removeEventListener(
								"touchmove", o), window.removeEventListener("mouseup", i), window.removeEventListener(
								"touchend", i) };
					t = setTimeout((async () => {
						if (!n && !copyLocked) { const e = khmerElement.innerText;
							e && (isIOS ? showCopyPopupWithButton(e, "Khmer") : await copyTextDirectly(e, "Khmer")) }
						i()
					}), 250), window.addEventListener("mousemove", o), window.addEventListener("touchmove", o), window
						.addEventListener("mouseup", i), window.addEventListener("touchend", i)
				}

				function onPressMove(e) {
					const t = e.clientX ?? (e.touches ? e.touches[0].clientX : 0),
						n = e.clientY ?? (e.touches ? e.touches[0].clientY : 0);
					(Math.abs(t - pressStartX) > 8 || Math.abs(n - pressStartY) > 8) && (hasMovedDuringPress = !0,
						longPressTimer && (clearTimeout(longPressTimer), longPressTimer = null), startWordDrag(
							pressStartX, pressStartY))
				}

				function onPressEnd(e) {
					const target = e && e.target;
					const isBottomElement = target && target.classList && target.classList.contains('chinese-bottom');

					if (longPressTimer !== null && !dragActive && !hasMovedDuringPress) {
						if (isBottomElement) {
							const touch = e && (e.clientX !== undefined ? e : (e.changedTouches ? e.changedTouches[0] :
							null));
							if (touch) {
								startLayerDrag("bottom", touch.clientX || pressStartX, touch.clientY || pressStartY);
							} else {
								startLayerDrag("bottom", pressStartX, pressStartY);
							}
						} else {
							speakChineseFromMain();
						}
					}

					if (longPressTimer) {
						clearTimeout(longPressTimer);
						longPressTimer = null;
					}
					window.removeEventListener("mousemove", onPressMove);
					window.removeEventListener("touchmove", onPressMove);
					window.removeEventListener("mouseup", onPressEnd);
					window.removeEventListener("touchend", onPressEnd);
				}

				function startWordDrag(e, t) {
					dragActive || (dragActive = !0, dragType = "word", dragStartMouseX = e, dragStartMouseY = t,
						dragStartLeft = chineseX, dragStartTop = chineseY, chineseElement.style.cursor = "grabbing",
						window.addEventListener("mousemove", onGlobalDragMove), window.addEventListener("mouseup",
							onGlobalDragEnd), window.addEventListener("touchmove", onGlobalDragMove, { passive: !1 }),
						window.addEventListener("touchend", onGlobalDragEnd))
				}

				function startLayerDrag(e, t, n) {
					dragActive || (dragActive = !0, dragType = e, dragStartMouseX = t, dragStartMouseY = n, "top" === e ? (
							dragStartTopX = topLayerX, dragStartTopY = topLayerY) : (dragStartBottomX = bottomLayerX,
							dragStartBottomY = bottomLayerY), chineseElement.style.opacity = "0.8", chineseElement.style
						.cursor = "grabbing", window.addEventListener("mousemove", onGlobalDragMove), window
						.addEventListener("mouseup", onGlobalDragEnd), window.addEventListener("touchmove",
							onGlobalDragMove, { passive: !1 }), window.addEventListener("touchend", onGlobalDragEnd))
				}

				function onGlobalDragMove(e) {
					if (!dragActive) return;
					e.preventDefault();
					const t = e.clientX ?? (e.touches ? e.touches[0].clientX : 0),
						n = e.clientY ?? (e.touches ? e.touches[0].clientY : 0),
						o = t - dragStartMouseX,
						i = n - dragStartMouseY;
					if ("word" === dragType) {
						const e = canvas.getBoundingClientRect();
						let t = dragStartLeft / 100 * e.width,
							n = dragStartTop / 100 * e.height + i;
						chineseX = (t + o) / e.width * 100, chineseY = n / e.height * 100, chineseElement.style.left =
							chineseX + "%", chineseElement.style.top = chineseY + "%";
						applyLayerTransforms();
					} else if ("top" === dragType) {
						topLayerX = dragStartTopX + o, topLayerY = dragStartTopY + i;
						applyLayerTransforms();
					} else if ("bottom" === dragType) {
						bottomLayerX = dragStartBottomX + o, bottomLayerY = dragStartBottomY + i;
						applyLayerTransforms();
					}
				}

				function onGlobalDragEnd() {
					dragActive && ("word" === dragType ? chineseElement.style.cursor = "grab" : chineseElement.style
						.opacity = "", saveAllDragPositions(), dragActive = !1, dragType = null, window
						.removeEventListener("mousemove", onGlobalDragMove), window.removeEventListener("mouseup",
							onGlobalDragEnd), window.removeEventListener("touchmove", onGlobalDragMove), window
						.removeEventListener("touchend", onGlobalDragEnd), forceShrink())
				}

				function initChineseDrag() {
					chineseElement = document.getElementById("chineseWord");
					if (!chineseElement) return;
					chineseElement.style.position = "absolute";
					chineseElement.style.left = chineseX + "%";
					chineseElement.style.top = chineseY + "%";
					chineseElement.style.transform = "translate(-50%, -50%)";
					chineseElement.style.cursor = "grab";
					chineseElement.addEventListener("mousedown", onChinesePointerDown);
					chineseElement.addEventListener("touchstart", onChinesePointerDown, { passive: false });
					chineseElement.addEventListener("touchstart", (e => handlePinchStart(e, "chinese")), { passive: false });
					chineseElement.addEventListener("touchmove", (e => handlePinchMove(e, "chinese")), { passive: false });
					chineseElement.addEventListener("touchend", handlePinchEnd);
					chineseElement.addEventListener("wheel", (function(e) {
						if (e.ctrlKey) {
							e.preventDefault();
							const t = e.deltaY > 0 ? -1 : 1;
							let n = userSetChineseFontSize + t;
							n = Math.max(10, Math.min(150, n));
							setChineseFontSize(n);
						}
					}), { passive: false });
				}

				function initKhmerDrag() {
					khmerElement = document.getElementById("khmerWord");
					if (!khmerElement) return;
					let khmerLongPressTriggered = false;

					const newOnKhmerPointerDown = function(e) {
			// Prevent default to stop text selection on long press
			if (e.type === 'mousedown') {
				e.preventDefault();
				e.stopPropagation();
			}
			let timer = null;
			let moved = false;
			let longPressTriggered = false;
			
			// Clear any existing text selection
			if (window.getSelection) {
				const sel = window.getSelection();
				if (sel) sel.removeAllRanges();
			}
			
			const onMove = (ev) => {
				moved = true;
				if (timer) clearTimeout(timer);
			};
			const onEnd = (ev) => {
				if (timer) clearTimeout(timer);
				// Prevent any default text selection behavior
				if (ev && ev.preventDefault && longPressTriggered) {
					ev.preventDefault();
				}
				setTimeout(() => {
					khmerLongPressTriggered = false;
					longPressTriggered = false;
				}, 150);
				window.removeEventListener("mousemove", onMove);
				window.removeEventListener("touchmove", onMove);
				window.removeEventListener("mouseup", onEnd);
				window.removeEventListener("touchend", onEnd);
				window.removeEventListener("contextmenu", preventContextMenu);
			};
			
			const preventContextMenu = (ev) => {
				ev.preventDefault();
				return false;
			};
			
			// Add contextmenu prevention for mobile long-press
			window.addEventListener("contextmenu", preventContextMenu);
			
			timer = setTimeout(async () => {
				if (!moved && !copyLocked) {
					const text = khmerElement.innerText;
					if (text) {
						khmerLongPressTriggered = true;
						longPressTriggered = true;
						// Clear any text selection that may have occurred
						if (window.getSelection) {
							const sel = window.getSelection();
							if (sel) sel.removeAllRanges();
						}
						if (isIOS) {
							showCopyPopupWithButton(text, "Khmer");
						} else {
							await copyTextDirectly(text, "Khmer");
						}
					}
				}
				onEnd();
			}, 500);
			
			if (e.type === 'touchstart') {
				window.addEventListener("touchmove", onMove);
				window.addEventListener("touchend", onEnd);
			} else {
				window.addEventListener("mousemove", onMove);
				window.addEventListener("mouseup", onEnd);
			}
		};

					let lastKhmerSpeakTs = 0;
					const triggerKhmerTapSpeak = () => {
						const now = Date.now();
						if (now - lastKhmerSpeakTs < 350) return;
						lastKhmerSpeakTs = now;
						speakKhmerFromMain();
					};

					khmerElement.style.position = "absolute";
					khmerElement.style.left = khmerX + "%";
					khmerElement.style.top = khmerY + "%";
					khmerElement.style.transform = "translate(-50%, -50%)";
					khmerElement.style.cursor = "grab";

					khmerElement.addEventListener("click", (e => {
						e.stopPropagation();
						if (khmerLongPressTriggered) {
							khmerLongPressTriggered = false;
							return;
						}
						if (copyLocked) {
							return;
						}
						triggerKhmerTapSpeak();
					}));

					khmerElement.addEventListener("mousedown", newOnKhmerPointerDown);
					khmerElement.addEventListener("touchstart", newOnKhmerPointerDown, { passive: true });

					khmerElement.addEventListener("touchstart", (e => handlePinchStart(e, "khmer")), { passive: false });
					khmerElement.addEventListener("touchmove", (e => handlePinchMove(e, "khmer")), { passive: false });
					khmerElement.addEventListener("touchend", handlePinchEnd);

					khmerElement.addEventListener("wheel", (function(e) {
						if (e.ctrlKey) {
							e.preventDefault();
							const t = e.deltaY > 0 ? -1 : 1;
							let n = userSetKhmerFontSize + t;
							n = Math.max(10, Math.min(150, n));
							setKhmerFontSize(n);
						}
					}), { passive: false });

					let dragActiveLocal = false;
					let startXLocal = 0,
						startYLocal = 0;
					let startLeftLocal = 0,
						startTopLocal = 0;
					let hasMovedLocal = false;

					const onKhmerDragStart = (ev) => {
						if (ev.touches && ev.touches.length > 1) return;
						const touch = ev.clientX !== undefined ? ev : (ev.touches ? ev.touches[0] : null);
						if (!touch) return;
						const cx = touch.clientX || 0;
						const cy = touch.clientY || 0;
						startXLocal = cx;
						startYLocal = cy;
						startLeftLocal = khmerX;
						startTopLocal = khmerY;
						hasMovedLocal = false;
						dragActiveLocal = true;
						khmerElement.style.cursor = "grabbing";

						const onMove = (ev2) => {
							if (!dragActiveLocal) return;
							if (ev2.touches && ev2.touches.length > 1) {
								dragActiveLocal = false;
								return;
							}
							const t2 = ev2.clientX !== undefined ? ev2 : (ev2.touches ? ev2.touches[0] : null);
							if (!t2) return;
							const cx2 = t2.clientX || 0;
							const cy2 = t2.clientY || 0;
							const dx = cx2 - startXLocal;
							const dy = cy2 - startYLocal;
							if (!hasMovedLocal && Math.abs(dx) <= 10 && Math.abs(dy) <= 10) {
								return;
							}
							hasMovedLocal = true;
							if (ev2.cancelable) ev2.preventDefault();
							const areaRect = canvas.getBoundingClientRect();
							let newX = startLeftLocal + (dx / areaRect.width) * 100;
							let newY = startTopLocal + (dy / areaRect.height) * 100;
							khmerX = newX;
							khmerY = newY;
							khmerElement.style.left = khmerX + "%";
							khmerElement.style.top = khmerY + "%";
						};

						const onEnd = (evEnd) => {
							const wasTap = dragActiveLocal && !hasMovedLocal && !khmerLongPressTriggered && !copyLocked && !isPinching;
							dragActiveLocal = false;
							khmerElement.style.cursor = "grab";
							if (hasMovedLocal) {
								saveAllDragPositions();
								forceShrink();
							} else if (wasTap && evEnd && evEnd.type === "touchend") {
								triggerKhmerTapSpeak();
							}
							window.removeEventListener("mousemove", onMove);
							window.removeEventListener("mouseup", onEnd);
							window.removeEventListener("touchmove", onMove);
							window.removeEventListener("touchend", onEnd);
						};

						window.addEventListener("mousemove", onMove);
						window.addEventListener("mouseup", onEnd);
						window.addEventListener("touchmove", onMove, { passive: false });
						window.addEventListener("touchend", onEnd);
					};

					khmerElement.addEventListener("mousedown", onKhmerDragStart);
					khmerElement.addEventListener("touchstart", onKhmerDragStart, { passive: true });
				}

				function initFloatingMenuDrag() {
			const handle = document.getElementById("dragHandle");
			const menu = document.getElementById("floatingMenu");
			if (!handle || !menu) return;

			let dragging = false;
			let startMouseX = 0;
			let startMouseY = 0;
			let startLeft = 0;
			let startTop = 0;

			// Drag start
			const onDragStart = (ev) => {
				ev.preventDefault();
				ev.stopPropagation();
				dragging = true;

				const cx = ev.clientX ?? (ev.touches ? ev.touches[0].clientX : 0);
				const cy = ev.clientY ?? (ev.touches ? ev.touches[0].clientY : 0);

				startMouseX = cx;
				startMouseY = cy;

				const rect = menu.getBoundingClientRect();
				startLeft = rect.left;
				startTop = rect.top;

				menu.style.transition = "none";
				menu.style.transform = "none";          // ⚡ remove centering transform
				menu.style.left = startLeft + "px";     // ⚡ pin to pixel pos
				menu.style.top  = startTop  + "px";
				menu.style.right = "auto";
				menu.style.bottom = "auto";
			};

			// Drag move
			const onDragMove = (ev) => {
				if (!dragging) return;
				ev.preventDefault();

				const cx = ev.clientX ?? (ev.touches ? ev.touches[0].clientX : 0);
				const cy = ev.clientY ?? (ev.touches ? ev.touches[0].clientY : 0);

				let newLeft = startLeft + (cx - startMouseX);
				let newTop  = startTop  + (cy - startMouseY);

				newLeft = Math.max(0, Math.min(window.innerWidth  - menu.offsetWidth,  newLeft));
				newTop  = Math.max(0, Math.min(window.innerHeight - menu.offsetHeight, newTop));

				menu.style.left = newLeft + "px";
				menu.style.top  = newTop  + "px";
			};

			// Drag end
			const onDragEnd = () => {
				if (!dragging) return;
				dragging = false;
				menu.style.transition = "";

				const left = parseFloat(menu.style.left);
	const top  = parseFloat(menu.style.top);
	if (!isNaN(left) && !isNaN(top)) {
		safeSetItem("floatingMenuLeft", left);
		safeSetItem("floatingMenuTop", top);
		// ⚡ Save as % too
		safeSetItem("floatingMenuLeftPct", (left / window.innerWidth)  * 100);
		safeSetItem("floatingMenuTopPct",  (top  / window.innerHeight) * 100);
	}
			};

			// ⚡ Restore position (or center on first launch)
			const restorePosition = () => {
		// ⚡ Prefer % (survives rotation)
		const pctLeft = parseFloat(safeGetItem("floatingMenuLeftPct", "NaN"));
		const pctTop  = parseFloat(safeGetItem("floatingMenuTopPct",  "NaN"));
		const savedLeft = safeGetItem("floatingMenuLeft", null);
		const savedTop  = safeGetItem("floatingMenuTop",  null);

		let leftPx, topPx;
		if (!isNaN(pctLeft) && !isNaN(pctTop)) {
			leftPx = (pctLeft / 100) * window.innerWidth;
			topPx  = (pctTop  / 100) * window.innerHeight;
		} else if (savedLeft !== null && savedTop !== null) {
			leftPx = parseFloat(savedLeft);
			topPx  = parseFloat(savedTop);
		} else {
			// First launch — top-left, lower
			menu.style.left = "20px";
			menu.style.top  = "80px";
			menu.style.transform = "none";
			menu.style.right = "auto";
			menu.style.bottom = "auto";
			return;
		}

		const clampedLeft = Math.max(4, Math.min(window.innerWidth  - menu.offsetWidth,  leftPx));
		const clampedTop  = Math.max(4, Math.min(window.innerHeight - menu.offsetHeight, topPx));

		menu.style.left = clampedLeft + "px";
		menu.style.top  = clampedTop  + "px";
		menu.style.right = "auto";
		menu.style.bottom = "auto";
		menu.style.transform = "none";
	};

			handle.addEventListener("mousedown", onDragStart);
			handle.addEventListener("touchstart", onDragStart, { passive: false });

			window.addEventListener("mousemove", onDragMove);
			window.addEventListener("mouseup", onDragEnd);

			window.addEventListener("touchmove", onDragMove, { passive: false });
			window.addEventListener("touchend", onDragEnd);

			restorePosition();

	// ⚡ Run once on first layout (global repositionFloatingUI handles rotation)
	setTimeout(() => {
		if (typeof repositionFloatingUI === 'function') {
			repositionFloatingUI();
		}
	}, 200);
		}   // ← ⚡ ADD THIS CLOSING BRACE — closes initFloatingMenuDrag

				function initSidebarResizer() {
					const sidebar = document.getElementById("rightSide");
					const resizer = document.getElementById("dragResizer");
					const closeBtn = document.getElementById("sidebarCloseBtn");
					if (!sidebar || !resizer || !closeBtn) return;
					let startX = 0,
						startWidth = 0,
						isDragging = false;
					let longPressTimer = null,
						didMove = false;

					function setSidebarWidth(width) {
						let newWidth = Math.min(window.innerWidth * 0.7, Math.max(200, width));
						document.documentElement.style.setProperty("--sidebar-width", newWidth + "px");
						sidebar.style.width = "var(--sidebar-width)";
						safeSetItem("sidebarWidth", newWidth);
						forceShrink();
					}

					function onPointerStart(e) {
						e.preventDefault();
						e.stopPropagation();
						startX = e.clientX ?? (e.touches ? e.touches[0].clientX : 0);
						startWidth = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sidebar-width"));
						isDragging = false;
						didMove = false;
						longPressTimer = setTimeout(() => {
							if (!didMove) {
								isDragging = true;
								didMove = true;
								closeBtn.style.transform = "scale(0.95)";
								window.addEventListener("mousemove", onPointerMove);
								window.addEventListener("mouseup", onPointerEnd);
								window.addEventListener("touchmove", onPointerMove, { passive: false });
								window.addEventListener("touchend", onPointerEnd);
							}
						}, 150);
						window.addEventListener("mousemove", onPointerMoveTemp);
						window.addEventListener("touchmove", onPointerMoveTemp, { passive: false });
						window.addEventListener("mouseup", onPointerEndTemp);
						window.addEventListener("touchend", onPointerEndTemp);
					}

					function onPointerMoveTemp(e) {
						const currentX = e.clientX ?? (e.touches ? e.touches[0].clientX : 0);
						const delta = startX - currentX;
						if (Math.abs(delta) > 8 && !didMove) {
							if (longPressTimer) clearTimeout(longPressTimer);
							isDragging = true;
							didMove = true;
							closeBtn.style.transform = "scale(0.95)";
							window.addEventListener("mousemove", onPointerMove);
							window.addEventListener("mouseup", onPointerEnd);
							window.addEventListener("touchmove", onPointerMove, { passive: false });
							window.addEventListener("touchend", onPointerEnd);
						}
					}

					function onPointerMove(e) {
						if (!isDragging) return;
						e.preventDefault();
						const currentX = e.clientX ?? (e.touches ? e.touches[0].clientX : 0);
						let newWidth = startWidth + (startX - currentX);
						newWidth = Math.min(window.innerWidth * 0.7, Math.max(200, newWidth));
						setSidebarWidth(newWidth);
					}

					function onPointerEndTemp(e) {
						if (longPressTimer) clearTimeout(longPressTimer);
						window.removeEventListener("mousemove", onPointerMoveTemp);
						window.removeEventListener("touchmove", onPointerMoveTemp);
						window.removeEventListener("mouseup", onPointerEndTemp);
						window.removeEventListener("touchend", onPointerEndTemp);
						if (!didMove) {
							toggleSidebar();
						}
						closeBtn.style.transform = "";
					}

					function onPointerEnd(e) {
						isDragging = false;
						closeBtn.style.transform = "";
						window.removeEventListener("mousemove", onPointerMove);
						window.removeEventListener("mouseup", onPointerEnd);
						window.removeEventListener("touchmove", onPointerMove);
						window.removeEventListener("touchend", onPointerEnd);
						forceShrink();
					}

					closeBtn.addEventListener("mousedown", onPointerStart);
					closeBtn.addEventListener("touchstart", onPointerStart, { passive: false });
					let resizerActive = false,
						resizerStartX = 0,
						resizerStartWidth = 0;

					function onResizerStart(e) {
						e.preventDefault();
						resizerStartX = e.clientX ?? (e.touches ? e.touches[0].clientX : 0);
						resizerStartWidth = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(
							"--sidebar-width"));
						resizerActive = true;
						window.addEventListener("mousemove", onResizerMove);
						window.addEventListener("mouseup", onResizerEnd);
						window.addEventListener("touchmove", onResizerMove, { passive: false });
						window.addEventListener("touchend", onResizerEnd);
					}

					function onResizerMove(e) {
						if (!resizerActive) return;
						const currentX = e.clientX ?? (e.touches ? e.touches[0].clientX : 0);
						let newWidth = resizerStartWidth + (resizerStartX - currentX);
						newWidth = Math.min(window.innerWidth * 0.7, Math.max(200, newWidth));
						setSidebarWidth(newWidth);
					}

					function onResizerEnd() {
						resizerActive = false;
						window.removeEventListener("mousemove", onResizerMove);
						window.removeEventListener("mouseup", onResizerEnd);
						window.removeEventListener("touchmove", onResizerMove);
						window.removeEventListener("touchend", onResizerEnd);
						forceShrink();
					}
					resizer.addEventListener("mousedown", onResizerStart);
					resizer.addEventListener("touchstart", onResizerStart, { passive: false });

					let savedWidth = safeGetItem("sidebarWidth", null);
					if (savedWidth && !sidebar.classList.contains("hidden")) {
						setSidebarWidth(parseFloat(savedWidth));
					} else {
						setSidebarWidth(400);
					}
				}

			   function initSwipeNavigation() {
			const area = document.getElementById("displayArea");
			if (!area) return;
			let startY = 0, startX = 0, moved = false;

			const isDraggableElement = (target) => {
				return target.closest('.khmer-text') ||
					target.closest('.chinese-word') ||
					target.closest('.emoji-container');
			};

			area.addEventListener("touchstart", function(e) {
				if (isDraggableElement(e.target)) {
					startY = 0; startX = 0; moved = false;
					return;
				}
				const touch = e.touches[0];
				if (window.innerHeight - touch.clientY < 80) {
					startY = 0; startX = 0; moved = false;
					return;
				}
				startY = touch.clientY;
				startX = touch.clientX;
				moved = false;
				isSwiping = false;
			}, { passive: true, capture: true });

			area.addEventListener("touchmove", function(e) {
				if (isDraggableElement(e.target)) {
					return;
				}
				if (!startX && !startY) return;
				const touch = e.touches[0];
				const deltaY = touch.clientY - startY;
				const deltaX = touch.clientX - startX;
				
				// Horizontal swipe (left/right) → move sidebar focus
				if (Math.abs(deltaX) > 30 && !moved && Math.abs(deltaX) > Math.abs(deltaY)) {
					moved = true;
					isSwiping = true;
					if (deltaX > 0) {
						// Swipe right → move sidebar focus forward
						moveSidebarFocus(1);
					} else {
						// Swipe left → move sidebar focus back
						moveSidebarFocus(-1);
					}
					e.preventDefault();
				}
				// Vertical swipe (up/down) → next/prev word (keep original behavior)
				else if (Math.abs(deltaY) > 30 && !moved) {
					moved = true;
					isSwiping = true;
					if (deltaY > 0) {
						if (appMode === "random") historyNext();
						else goNextNormal();
					} else {
						if (appMode === "random") historyPrev();
						else goPrevNormal();
					}
					e.preventDefault();
				}
			}, { passive: false });

			area.addEventListener("touchend", function() {
				startY = 0; startX = 0; moved = false;
				setTimeout(() => { isSwiping = false; }, 100);
			});
		}

				function addLog(e, t = !1) { console.log(e), t && showToast(`⚠️ ${e.substring(0,80)}`) }
				let longPressTriggered = !1;

				function initGearLongPress() {
					const e = document.getElementById("minimizedTrigger");
					if (!e) return;
					let t = null,
						n = !1;
					const o = () => { t && (clearTimeout(t), t = null) },
						i = e => {
							e.preventDefault(), e.stopPropagation(), n = !1, longPressTriggered = !1, t = setTimeout((
								() => { longPressTriggered = !0, toggleSidebar(), showToast("📚 Sidebar toggled"),
									t = null }), 300)
						},
						a = () => { n = !0, o() },
						r = () => { o(), n = !1, setTimeout((() => { longPressTriggered = !1 }), 100) };
					e.addEventListener("mousedown", i), e.addEventListener("touchstart", i, { passive: !1 }), window
						.addEventListener("mousemove", a), window.addEventListener("touchmove", a, { passive: !1 }),
						window.addEventListener("mouseup", r), window.addEventListener("touchend", r)
				}

				function initGearDrag() {
					applyStoredGearPosition();
					let e = !1,
						t = 0,
						n = 0,
						o = 0,
						i = 0,
						a = !1;

					function r(r) {
						r.preventDefault(), r.stopPropagation(), e = !0, a = !1;
						const s = r.clientX ?? (r.touches ? r.touches[0].clientX : 0),
							l = r.clientY ?? (r.touches ? r.touches[0].clientY : 0);
						if (isNaN(gearLeft) || isNaN(gearTop) || gearLeft === 0) {
							applyStoredGearPosition();
						}
						t = s, n = l, o = gearLeft, i = gearTop;
					}

					function s(r) {
						if (!e) return;
						r.preventDefault();
						const s = r.clientX ?? (r.touches ? r.touches[0].clientX : 0),
							l = r.clientY ?? (r.touches ? r.touches[0].clientY : 0);
						(Math.abs(s - t) > 5 || Math.abs(l - n) > 5) && (a = !0);
						const GEAR_SIZE = 45;
						const maxLeft = Math.max(5, window.innerWidth - GEAR_SIZE - 5);
						const maxTop  = Math.max(5, window.innerHeight - GEAR_SIZE - 5);
						let c = Math.min(Math.max(5, o + (s - t)), maxLeft),
							m = Math.min(Math.max(5, i + (l - n)), maxTop);
						gearLeft = c;
						gearTop = m;
						d.style.left = c + "px";
						d.style.top = m + "px";
						d.style.right = "auto";
						d.style.bottom = "auto";
					}

					function l() {
						if (e) {
							e = !1;
							if (a) {
								// Only save position if user actually dragged the gear icon
								saveGearPosition();
							} else if (!longPressTriggered) {
								// Tapped/clicked to toggle menu — do not overwrite gear position
								if ("none" !== document.getElementById("floatingMenu").style.display) {
									toggleMenu(!0);
								} else {
									toggleMenu(!1);
									currentMenuTransform = { x: 0, y: 0 };
									floatingMenuDiv.style.transform = "translate3d(0px, 0px, 0)";
									saveMenuPosition();
								}
							}
						}
					}
					const d = document.getElementById("minimizedTrigger");
					d.addEventListener("mousedown", r);
					window.addEventListener("mousemove", s);
					window.addEventListener("mouseup", l);
					d.addEventListener("touchstart", r, { passive: !1 });
					window.addEventListener("touchmove", s, { passive: !1 });
					window.addEventListener("touchend", l);
				}
				let gearLeft = Math.max(5, (typeof window !== "undefined" ? window.innerWidth : 400) - 61),
					gearTop = Math.max(5, (typeof window !== "undefined" ? window.innerHeight : 600) - 103),
					currentMenuTransform = { x: 0, y: 0 };
				const floatingMenuDiv = document.getElementById("floatingMenu"),
					gearElemDrag = document.getElementById("minimizedTrigger");

				function applyStoredMenuPosition() {
			const x = parseFloat(safeGetItem("menuPosX", "0")) || 0;
			const y = parseFloat(safeGetItem("menuPosY", "0")) || 0;

			// ⚡ If nothing has been dragged yet, keep centered
			const neverMoved = (x === 0 && y === 0)
				&& safeGetItem("floatingMenuLeft", null) === null;

				 if (neverMoved) {
				floatingMenuDiv.style.left = "20px";
				floatingMenuDiv.style.top  = "80px";
				floatingMenuDiv.style.transform = "none";
				return;
			}

			currentMenuTransform.x = x;
			currentMenuTransform.y = y;
			floatingMenuDiv.style.transform = `translate3d(${x}px, ${y}px, 0)`;
		}

				function saveMenuPosition() {
					safeSetItem("menuPosX", currentMenuTransform.x);
					safeSetItem("menuPosY", currentMenuTransform.y);
				}

				function saveGearPosition() {
					if (!isNaN(gearLeft) && !isNaN(gearTop) && gearLeft > 0 && gearTop > 0) {
						// ⚡ Save as PERCENT of viewport so rotation/resize keeps relative position
						const pctLeft = (gearLeft / window.innerWidth)  * 100;
						const pctTop  = (gearTop / window.innerHeight) * 100;
						safeSetItem("gearPosLeftPct", pctLeft);
						safeSetItem("gearPosTopPct",  pctTop);
						// Also keep px as fallback
						safeSetItem("gearPosLeft", gearLeft);
						safeSetItem("gearPosTop", gearTop);
					}
				}

				function applyStoredGearPosition() {
					const GEAR_SIZE = 45;
					const maxLeft = Math.max(5, window.innerWidth - GEAR_SIZE - 5);
					const maxTop  = Math.max(5, window.innerHeight - GEAR_SIZE - 5);

					// Compute default position: bottom-right, right above mmsCounter
					const counter = document.getElementById("bottomRightCounter") || document.getElementById("mmsCounter")?.parentElement;
					let counterTop = window.innerHeight - 48;
					let counterLeft = window.innerWidth - 110;
					if (counter && counter.offsetParent !== null) {
						const rect = counter.getBoundingClientRect();
						if (rect.top > 0) counterTop = rect.top;
						if (rect.left > 0) counterLeft = rect.left;
					}

					// Sits 10px directly above mmsCounter, aligned with right edge (16px margin)
					const defaultTop  = Math.max(5, counterTop - GEAR_SIZE - 10);
					const defaultLeft = Math.max(5, window.innerWidth - GEAR_SIZE - 16);

					const rawPctLeft = safeGetItem("gearPosLeftPct", null);
					const rawPctTop  = safeGetItem("gearPosTopPct", null);

					let e = NaN, t = NaN;
					if (rawPctLeft !== null && rawPctTop !== null) {
						const pctLeft = parseFloat(rawPctLeft);
						const pctTop  = parseFloat(rawPctTop);
						// Must be > 0.5% to discard corrupted 0 values from previous bug
						if (!isNaN(pctLeft) && !isNaN(pctTop) && pctLeft > 0.5 && pctTop > 0.5) {
							e = (pctLeft / 100) * window.innerWidth;
							t = (pctTop  / 100) * window.innerHeight;
						}
					}

					if (isNaN(e) || isNaN(t)) {
						const rawPxLeft = safeGetItem("gearPosLeft", null);
						const rawPxTop  = safeGetItem("gearPosTop", null);
						if (rawPxLeft !== null && rawPxTop !== null) {
							const pxLeft = parseFloat(rawPxLeft);
							const pxTop  = parseFloat(rawPxTop);
							if (!isNaN(pxLeft) && !isNaN(pxTop) && pxLeft > 5 && pxTop > 5) {
								e = pxLeft;
								t = pxTop;
							}
						}
					}

					// If no valid stored position, or if stored position overlaps mmsCounter (old default):
					if (isNaN(e) || isNaN(t) || (e >= counterLeft - 10 && t >= counterTop - 15)) {
						e = defaultLeft;
						t = defaultTop;
					} else {
						e = Math.min(Math.max(5, e), maxLeft);
						t = Math.min(Math.max(5, t), maxTop);
					}

					gearLeft = e;
					gearTop  = t;
					const el = gearElemDrag || document.getElementById("minimizedTrigger");
					if (el) {
						el.style.left = e + "px";
						el.style.top  = t + "px";
						el.style.right = "auto";
						el.style.bottom = "auto";
					}
				}

				function initNightMode() {
					const isNight = safeGetItem("vocabMaster_NightMode", "false") === "true";
					if (isNight) {
						document.body.classList.add("night-mode");
					} else {
						document.body.classList.remove("night-mode");
					}
					const e = document.getElementById("dragDarkModeBtn");
					e && e.innerHTML && (e.innerHTML = document.body.classList.contains("night-mode") ? "☀️" : "🌙");
				}

				function toggleNightMode() {
			document.body.classList.toggle('night-mode');
			safeSetItem('vocabMaster_NightMode', document.body.classList.contains('night-mode'));
			const e = document.getElementById('dragDarkModeBtn');
			e && (e.innerHTML = document.body.classList.contains('night-mode') ? "☀️" : "🌙");

			const isNight = document.body.classList.contains('night-mode');
			const color = isNight ? '#ffffff' : '#000000';

			document.getElementById('mZhColor').value = color;
			document.getElementById('mKmColor').value = color;
			document.getElementById('sZhColor').value = color;
			document.getElementById('sKmColor').value = color;

			// ⚡ Pinyin + Bottom Char: black in light, white in dark
			document.getElementById('pinyinColor').value = color;
			document.getElementById('bottomCharColor').value = color;

			applyStyles();
			renderSidebarUI();
		}

				function setupQRPopup() {
		const overlay = document.getElementById("qrPopupOverlay");
		const closeBtn = document.getElementById("qrCloseBtn");
		if (!overlay) return;

		// Close button — works every time (delegated, not just once)
		if (closeBtn && !closeBtn._qrCloseBound) {
			closeBtn._qrCloseBound = true;
			const closeHandler = function (ev) {
				ev.preventDefault();
				ev.stopPropagation();
				overlay.style.display = "none";
			};
			closeBtn.addEventListener("click", closeHandler);
			closeBtn.addEventListener("touchstart", closeHandler, { passive: false });
		}

		// Click outside card to close
		if (!overlay._qrOutsideBound) {
			overlay._qrOutsideBound = true;
			overlay.addEventListener("click", function (ev) {
				if (ev.target === overlay) overlay.style.display = "none";
			});
		}

		const qrImg = document.querySelector('#qrPopupOverlay .qr-card img');
		if (qrImg && !qrImg._qrImgBound) {
			qrImg._qrImgBound = true;
			let holdTimer = null;
			const startHold = async function (ev) {
				ev.preventDefault();
				ev.stopPropagation();
				holdTimer = setTimeout(async () => {
					overlay.style.display = 'none';
					toggleMenu(true);
					const sheetId = DEFAULT_SHEET_ID;
					currentSheetId = sheetId;
					currentSheetUrl = `https://docs.google.com/spreadsheets/d/${sheetId}`;
					addSheetToHistory(sheetId);
					showToast(`📥 Loading default sheet...`);
					await loadSheetData(true);
				}, 300);
			};
			const endHold = function () {
				if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
			};
			qrImg.addEventListener('mousedown', startHold);
			qrImg.addEventListener('mouseup', endHold);
			qrImg.addEventListener('mouseleave', endHold);
			qrImg.addEventListener('touchstart', startHold, { passive: false });
			qrImg.addEventListener('touchend', endHold);
			qrImg.addEventListener('touchcancel', endHold);
		}
	}

				function applyRateDisplay() {
					const e = document.getElementById("zhRateSlider"),
						t = document.getElementById("zhRateVal");
					e && t && (t.innerText = (parseInt(e.value) > 0 ? "+" : "") + e.value + "%"), saveAllData()
				}

				function applyKmRateDisplay() {
					const e = document.getElementById("kmRateSlider"),
						t = document.getElementById("kmRateVal");
					e && t && (t.innerText = (parseInt(e.value) > 0 ? "+" : "") + e.value + "%"), saveAllData()
				}

				function moveSidebarFocus(e) {
					const validIndices = sidebarIndices.filter(idx => !pendingDeletions.has(idx) && !softDeletedIndices.has(idx));
					if (!validIndices.length) return;
					let t = validIndices.indexOf(sidebarIndices[sidebarFocusIdx]);
					if (t === -1) t = 0;
					t = (t + e + validIndices.length) % validIndices.length;
					const newIdx = validIndices[t];
					const actualPos = sidebarIndices.indexOf(newIdx);
					if (actualPos !== -1) {
						sidebarFocusIdx = actualPos;
						updateDisplay();
						const word = vocabList[sidebarIndices[sidebarFocusIdx]];
						if (word && !softDeletedIndices.has(sidebarIndices[sidebarFocusIdx])) {
							speakAutoSequence(word.chinese, word.khmer);
						}
						scrollToActiveSidebarItem();
					}
				}

				function extractSheetIdFromUrl(e) {
					if (!e) return null;
					if (e.match(/^[a-zA-Z0-9_-]{30,50}$/)) return e;
					const t = e.match(/\/d\/([a-zA-Z0-9_-]+)/);
					if (t) return t[1];
					const n = e.match(/\/d\/e\/([a-zA-Z0-9_-]+)/);
					return n ? n[1] : null
				}

				async function getSheetName(sheetId) {
					try {
						// 1. Try server live update first
						const live = await autoUpdateSheetTitle(sheetId);
						if (live) return live;

						const cachedName = safeGetItem('sheetName_' + sheetId, '');
						if (cachedName && !cachedName.startsWith('http')) {
							console.log('✅ Using cached sheet name:', cachedName);
							return cachedName;
						}

						// 2. Check default sheet ID fallback
						if ((sheetId === DEFAULT_SHEET_ID || sheetId === "1DDDP-Xjtb5kzTM_3HZxcoxtX4fGUtZJ2ARn1qaj5uMo") &&
							typeof DEFAULT_SHEET_NAME !== "undefined" && DEFAULT_SHEET_NAME) {
							return DEFAULT_SHEET_NAME;
						}

						const apiUrl = safeGetItem('vocabMaster_ApiUrl', '');
						if (apiUrl && apiUrl.startsWith('http')) {
							try {
								console.log('🔍 Fetching sheet name from API...');
								const response = await fetch(apiUrl, {
									method: "POST",
									headers: { "Content-Type": "text/plain" },
									body: JSON.stringify({
										action: "getFileName",
										sheetId: sheetId,
										sheetName: "Sheet1"
									})
								});
								if (response.ok) {
									const data = await response.json();
									console.log('📥 API Response:', data);
									if (data.result === "success" && data.fileName) {
										if (!data.fileName.startsWith('http://') &&
											!data.fileName.startsWith('https://') &&
											!data.fileName.includes('docs.google.com')) {
											safeSetItem('sheetName_' + sheetId, data.fileName);
											console.log('✅ Saved sheet name:', data.fileName);
											return data.fileName;
										} else {
											console.warn('⚠️ API returned URL instead of filename:', data.fileName);
										}
									}
								}
							} catch (e) {
								console.warn('⚠️ API fetch failed:', e);
							}
						}

						if (currentSheetId === sheetId && vocabList.length > 0) {
							const sheetName = safeGetItem('sheetName_' + sheetId, '');
							if (sheetName) {
								return sheetName;
							}
						}

						let displayName = sheetId;
						if (sheetId.length > 25) {
							displayName = sheetId.substring(0, 12) + '...' + sheetId.substring(sheetId.length - 8);
						} else if (sheetId.length > 15) {
							displayName = sheetId.substring(0, 10) + '...' + sheetId.substring(sheetId.length - 5);
						}
						console.log('📛 Using fallback name:', displayName);
						return displayName;
					} catch (err) {
						console.warn('⚠️ Could not fetch sheet name:', err);
						if (sheetId.length > 25) {
							return sheetId.substring(0, 12) + '...' + sheetId.substring(sheetId.length - 8);
						}
						return sheetId;
					}
				}

				async function initializeSheet() {
					currentSheetId = DEFAULT_SHEET_ID;
					currentSheetUrl = `https://docs.google.com/spreadsheets/d/${currentSheetId}`;
					await loadSheetData(true);
					await loadApiAndPasswordFromSheet();  // ← Add this to refresh password
				}

				function refreshAllStyles() {
					applyChineseMainStyle();
					applyPinyinStyles();
					applyBottomStyles();
					applyStyles();
					applySidebarStyles();
					forceShrink();
					applyLayerTransforms();
				}

				function getFontScaleFactor() {
					return 1;
				}

				// ============================================================
				// CHINESE VOICE LOADER (curated 14 voices)
				// ============================================================
				const CURATED_CHINESE_VOICES = [
					{ value: 'zh-CN-XiaoxiaoNeural', label: 'Xiaoxiao ♀' },
					{ value: 'zh-CN-XiaoyiNeural', label: 'Xiaoyi ♀' },
					{ value: 'zh-CN-liaoning-XiaobeiNeural', label: 'Xiaobei - Liaoning ♀' },
					{ value: 'zh-CN-shaanxi-XiaoniNeural', label: 'Xiaoni - Shaanxi ♀' },
					{ value: 'zh-CN-YunjianNeural', label: 'Yunjian ♂' },
					{ value: 'zh-CN-YunxiNeural', label: 'Yunxi ♂' },
					{ value: 'zh-CN-YunxiaNeural', label: 'Yunxia ♂' },
					{ value: 'zh-CN-YunyangNeural', label: 'Yunyang ♂' },
					{ value: 'zh-HK-HiuGaaiNeural', label: 'HiuGaai - Hong Kong ♀' },
					{ value: 'zh-HK-HiuMaanNeural', label: 'HiuMaan - Hong Kong ♀' },
					{ value: 'zh-HK-WanLungNeural', label: 'WanLung - Hong Kong ♂' },
					{ value: 'zh-TW-HsiaoChenNeural', label: 'HsiaoChen - Taiwan ♀' },
					{ value: 'zh-TW-HsiaoYuNeural', label: 'HsiaoYu - Taiwan ♀' },
					{ value: 'zh-TW-YunJheNeural', label: 'YunJhe - Taiwan ♂' }
				];

				async function loadChineseVoices() {
					applyVoicesToSelect(CURATED_CHINESE_VOICES);
				}

				function applyVoicesToSelect(voiceList = CURATED_CHINESE_VOICES) {
					const select = document.getElementById('zhVoiceSelect');
					if (!select) return;
					const currentValue = select.value;
					select.innerHTML = '';
					CURATED_CHINESE_VOICES.forEach(({ value, label }) => {
						const opt = document.createElement('option');
						opt.value = value;
						opt.textContent = label;
						select.appendChild(opt);
					});
					if (currentValue && CURATED_CHINESE_VOICES.some(v => v.value === currentValue)) {
						select.value = currentValue;
					} else {
						select.value = 'zh-TW-HsiaoChenNeural';
					}
				}
				// ============================================================

		  // 👇 PASTE HERE 👇
			   // 👇 PASTE HERE 👇
				function createGroupFilterUI() {
					// Already handled by renderSidebarUI
				}  
			  // ⚡ Removed: old styleInputs array + listener loop.
			  //     Input/change events are now handled by the delegated listener
			  //     on #floatingMenu (see initAppOnReady). Keeping both caused
			  //     double-firing of refreshAllStyles() and forceShrink() re-entry.

				const boldBtns = ["mZhBold", "mKmBold", "pinyinBold", "bottomBold"];
				boldBtns.forEach(id => {
					const btn = document.getElementById(id);
					if (btn) {
						btn.addEventListener("click", refreshAllStyles);
					}
				});
				window.historyPrev = historyPrev, window.historyNext = historyNext, window.moveSidebarFocus =
					moveSidebarFocus, window.toggleAuto = toggleAuto, window.toggleSidebar = toggleSidebar, window
					.switchTab = switchTab, window.toggleMenu = toggleMenu, window.pickRandom = pickRandom, window
					.loadWordByMode = loadWordByMode, window.toggleBold = toggleBold, window
					.openSheetAndActivateCell = openSheetAndActivateCell, window.openSheetToKhmerColumn =
					openSheetToKhmerColumn, window.showPasswordModal = showPasswordModal, window.goPrevNormal =
					goPrevNormal, window.goNextNormal = goNextNormal, window.requestEditModal = requestEditModal,
					window.requestOpenSheetRow = requestOpenSheetRow, window.requestAddNewVocab =
					requestAddNewVocab;
				window.addEventListener("keydown", (function(e) {
					const t = document.activeElement;
					!t || "INPUT" !== t.tagName && "TEXTAREA" !== t.tagName || " " !== e.key && "Space" !== e.key &&
						"ArrowLeft" !== e.key && "ArrowRight" !== e.key && "ArrowUp" !== e.key && "ArrowDown" !== e
						.key ? "Space" === e.code ? (e.preventDefault(), appMode === 'sequential' ? goNextNormal() :
							pickRandom()) : "ArrowLeft" === e.code ? (e.preventDefault(), historyPrev()) :
						"ArrowRight" === e.code ? (e.preventDefault(), historyNext()) : "ArrowDown" === e.code ?
						(e.preventDefault(), moveSidebarFocus(1)) : "ArrowUp" === e.code && (e.preventDefault(),
							moveSidebarFocus(-1)) : e.stopPropagation()
				}));
				let _appInitDone = false;
				function initAppOnReady() {
					if (_appInitDone) return;
					_appInitDone = true;

			// ===== 1. RUN ALL SYNCHRONOUS INIT & LOCAL CACHE RESTORE FIRST =====
			try {
				if (localStorage.getItem('groupMapData')) {
					localStorage.removeItem('groupMapData');
				}
			} catch (e) {}

			initCopyPopup();
			emojiContainer = document.getElementById("emojiContainer");
			if (emojiContainer) {
				emojiContainer.addEventListener("touchstart", handleEmojiPinchStart, { passive: false });
				emojiContainer.addEventListener("touchmove", handleEmojiPinchMove, { passive: false });
				emojiContainer.addEventListener("touchend", handleEmojiPinchEnd);
				emojiContainer.addEventListener("wheel", handleEmojiWheel, { passive: false });
				initEmojiDrag();
				loadEmojiPosition();
			}

			loadSettings();
			resetQuotaState();
			if (isIOS) {
				const warn = document.getElementById('cacheWarning');
				if (warn) warn.style.display = 'none';
			}
			loadSheetHistory();

			// ⚡ Bind this FIRST so the button always works even if later init throws
			const _insertBtn = document.getElementById("insertDataBtn");
			if (_insertBtn) {
				_insertBtn.onclick = () => showLoadVocabularyModal();
			}

			function renderInitialVocabState() {
				if (vocabList.length > 0) {
					buildFirstCharCache();
					buildGroupMap();
					const savedFilter = safeGetItem('groupFilter', '__ALL__');
					groupFilter = (savedFilter && groupMap.has(savedFilter)) ? savedFilter : '__ALL__';
					applyGroupFilter();

					if (appMode === "random") {
						if (history.length === 0 && filteredList.length > 0) {
							const randIdx = filteredList[Math.floor(Math.random() * filteredList.length)];
							history = [randIdx !== undefined ? randIdx : filteredList[0]];
							historyIndex = 0;
						}
						if (sidebarIndices.length === 0 && filteredList.length > 0) {
							renderRandomSidebar(history[0]);
						} else if (sidebarIndices.length > 0 && sidebarFocusIdx < sidebarIndices.length) {
							loadWordByMode(sidebarIndices[sidebarFocusIdx], true);
						} else if (filteredList.length > 0) {
							pickRandom();
						}
					} else {
						if (normalCurrentIdx >= vocabList.length) normalCurrentIdx = 0;
						renderNormalSidebar();
					}
					updateRecycleBinBadge();
					updateStatusBar();
					const titleEl = document.getElementById("studioTitleSpan");
					if (titleEl && !titleEl._marqueeText) {
						const sheetTitle = (currentSheetId && safeGetItem('sheetName_' + currentSheetId, '')) ||
							(typeof DEFAULT_SHEET_NAME !== "undefined" && DEFAULT_SHEET_NAME ? DEFAULT_SHEET_NAME : "Vocab Master");
						setMarqueeTitle(titleEl, sheetTitle);
					}
				} else {
					renderSidebarUI();
					updateChineseDisplay("");
					document.getElementById("khmerWord").innerText = "";
					const titleEl = document.getElementById("studioTitleSpan");
					if (titleEl) {
						const sheetTitle = (currentSheetId && safeGetItem('sheetName_' + currentSheetId, '')) ||
							(typeof DEFAULT_SHEET_NAME !== "undefined" && DEFAULT_SHEET_NAME ? DEFAULT_SHEET_NAME : "Vocab Master");
						setMarqueeTitle(titleEl, sheetTitle);
					}
				}
			}

			// ⚡ FAST PATH: If vocabList is ALREADY in localStorage on reopen, render immediately with ZERO loading screen!
			if (vocabList.length > 0) {
				renderInitialVocabState();
				loadChineseVoices().catch(err => console.warn('Voices load failed:', err));
				setTimeout(() => {
					if (typeof window.refreshMmsCounter === 'function') {
						window.refreshMmsCounter(true);
					}
				}, 1500);
			} else {
				// ⚡ SLOW/ASYNC PATH: Check IndexedDB first (~10ms); only show loadingOverlay if network fetch is required
				let loadingOverlay = null;
				const showLoadingOverlay = () => {
					if (loadingOverlay) return;
					loadingOverlay = document.createElement('div');
					loadingOverlay.id = 'loadingOverlay';
					loadingOverlay.style.cssText = `
						position: fixed; top: 0; left: 0; width: 100%; height: 100%;
						background: #0f172a; display: flex; flex-direction: column;
						align-items: center; justify-content: center; z-index: 99999;
						transition: opacity 0.15s ease;
					`;
					const style = document.createElement('style');
					style.textContent = `
						.loading-dots::after { content: ''; animation: dots 1.5s steps(4, end) infinite; }
						@keyframes dots { 0%{content:'';} 25%{content:'.';} 50%{content:'..';} 75%{content:'...';} 100%{content:'';} }
						.loading-dots { display: inline-block; min-width: 30px; }
					`;
					document.head.appendChild(style);
					loadingOverlay.innerHTML = `
						<img src="/static/ABAicon.png" alt="ABA Icon" decoding="async" style="width:80px;height:80px;border-radius:16px;margin-bottom:20px;box-shadow:0 8px 32px rgba(0,0,0,0.4);">
						<div style="color:white;font-size:1.4rem;font-weight:600;font-family:Inter,system-ui,sans-serif;margin-bottom:16px;">
							Loading<span class="loading-dots"></span>
						</div>
						<div style="display:flex;flex-direction:column;align-items:center;gap:6px;background:rgba(251,191,36,0.08);padding:12px 28px;border-radius:12px;border:1px solid rgba(251,191,36,0.15);">
							<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center;">
								<span style="color:#fbbf24;font-size:0.9rem;font-weight:500;font-family:Inter,system-ui,sans-serif;">⚠️ 本应用目前仅供测试。</span>
								<span style="color:rgba(251,191,36,0.5);font-size:0.8rem;">•</span>
								<span style="color:rgba(251,191,36,0.7);font-size:0.85rem;font-weight:400;font-family:'KHLazySmooth','Noto Sans Khmer',system-ui,sans-serif;">កម្មវិធីនេះកំពុងស្ថិតក្នុងការសាកល្បង។</span>
							</div>
						</div>
					`;
					document.body.appendChild(loadingOverlay);
				};

				const hideLoadingOverlay = () => {
					if (!loadingOverlay || !loadingOverlay.parentNode) return;
					loadingOverlay.style.opacity = '0';
					setTimeout(() => {
						if (loadingOverlay && loadingOverlay.parentNode) {
							loadingOverlay.parentNode.removeChild(loadingOverlay);
						}
					}, 150);
				};

				(async () => {
					try {
						// 1. Try IndexedDB first (resolves in ~10ms without any network wait)
						const idbCompressed = await loadVocabListFromIndexedDB();
						if (Array.isArray(idbCompressed) && idbCompressed.length > 0) {
							vocabList = decompressVocabList(idbCompressed);
							vocabularyData = vocabList;
							lastSheetDataHash = computeSheetHash(vocabList);
							restoreSoftDeletedState();
							_lastSavedVocabSignature = _computeVocabSignature();
							console.log('📦 Loaded vocab list from IndexedDB:', vocabList.length, 'words');
						}

						// 2. Only if both localStorage and IndexedDB are empty, show overlay and fetch from sheet
						if (vocabList.length === 0) {
							if (!currentSheetId && typeof DEFAULT_SHEET_ID !== "undefined" && DEFAULT_SHEET_ID) {
								currentSheetId = DEFAULT_SHEET_ID;
								currentSheetUrl = `https://docs.google.com/spreadsheets/d/${currentSheetId}`;
								safeSetItem("vocabMaster_SheetId", currentSheetId);
							}
							if (currentSheetId) {
								showLoadingOverlay();
								setTimeout(hideLoadingOverlay, 15000);
								await loadSheetData(true);
							}
						}

						renderInitialVocabState();
						hideLoadingOverlay();

						loadChineseVoices().catch(err => console.warn('Voices load failed:', err));
						setTimeout(() => {
							if (typeof window.refreshMmsCounter === 'function') {
								window.refreshMmsCounter(true);
							}
						}, 1500);
					} catch (err) {
						console.error('Background init error:', err);
						hideLoadingOverlay();
					}
				})();
			}

			// ===== 5. EVERYTHING ELSE (non-blocking, run immediately) =====
			const orderBtn = document.getElementById('speechOrderToggle');
			if (orderBtn) {
				const stored = safeGetItem('speechOrder', 'zh_first');
				speechOrder = (stored === 'km_first') ? 'km_first' : 'zh_first';
				orderBtn.textContent = speechOrder === 'zh_first' ? 'ZH → KM' : 'KM → ZH';
				orderBtn.addEventListener('click', toggleSpeechOrder);
			}

			if ('requestIdleCallback' in window) {
				requestIdleCallback(setupInsertSymbolLongPress, { timeout: 2000 });
			} else {
				setTimeout(setupInsertSymbolLongPress, 1000);
			}

			// Wake lock
			async function requestWakeLock() {
				try {
					if ('wakeLock' in navigator) {
						const wakeLock = await navigator.wakeLock.request('screen');
						window._wakeLock = wakeLock;
						const originalToggle = toggleAuto;
						toggleAuto = function() {
							if (autoActive) {
								if (window._wakeLock) { try { window._wakeLock.release(); window._wakeLock = null; } catch(e) {} }
							} else { requestWakeLock(); }
							originalToggle.call(this);
						};
					}
				} catch (err) { console.log('⚠️ Wake Lock not available:', err); }
			}
			requestWakeLock();

			initNightMode();
			applyStyles();
			initGearDrag();
			setupQRPopup();
			setupBackgroundClick();
			initChineseDrag();
			initKhmerDrag();
			loadAllDragPositions();
			initFloatingMenuDrag();
			initSidebarResizer();
			initSwipeNavigation();
			initGearLongPress();
			setupSidebarWheelNavigation();

			const trigger = document.getElementById("minimizedTrigger");
			if (trigger) {
				trigger.addEventListener("click", e => e.stopPropagation());
				trigger.addEventListener("touchstart", e => e.stopPropagation());
				trigger.addEventListener("mousedown", e => e.stopPropagation());
			}

			const closeBtn = document.getElementById("closeFloatingMenuBtn");
			if (closeBtn) {
				const newClose = closeBtn.cloneNode(true);
				closeBtn.parentNode.replaceChild(newClose, closeBtn);
				newClose.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); toggleMenu(true); });
				newClose.addEventListener("touchstart", e => { e.preventDefault(); e.stopPropagation(); toggleMenu(true); }, { passive: false });
			}

			const darkBtn = document.getElementById("dragDarkModeBtn");
			if (darkBtn) {
				const newDark = darkBtn.cloneNode(true);
				darkBtn.parentNode.replaceChild(newDark, darkBtn);
				newDark.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); toggleNightMode(); });
				newDark.addEventListener("touchstart", e => { e.preventDefault(); e.stopPropagation(); toggleNightMode(); }, { passive: false });
			}

			const abaIcon = document.getElementById("abaIconInline");
			if (abaIcon) {
				const newAba = abaIcon.cloneNode(true);
				abaIcon.parentNode.replaceChild(newAba, abaIcon);
				newAba.addEventListener("click", e => { e.preventDefault(); e.stopPropagation();
					const overlay = document.getElementById("qrPopupOverlay"); if (overlay) overlay.style.display = "flex"; });
				newAba.addEventListener("touchstart", e => { e.preventDefault(); e.stopPropagation();
					const overlay = document.getElementById("qrPopupOverlay"); if (overlay) overlay.style.display = "flex"; }, { passive: false });
			}

			// ⚡ Recycle Bin button — moved from 500 lines of inline logic to a function
			// Recycle Bin button — safe call (won't break if it fails)
			try {
				attachRecycleBinButtonHandlers();
			} catch (err) {
				console.warn('Recycle bin handler failed (non-fatal):', err);
			}

			if (!sidebarVisible) document.getElementById("sidebarControlsContainer")?.classList.add("sidebar-controls-hidden");

			// Top/Bottom pinyin visibility toggles
			const topSec = document.getElementById("topPinyinSection");
			const topToggle = document.getElementById("toggleTopPinyinSectionBtn");
			const bottomSec = document.getElementById("bottomSection");
			const bottomToggle = document.getElementById("toggleBottomSectionBtn");
			const topHidden = safeGetItem("topPinyinSectionHidden", "false") === "true";
			const bottomHidden = safeGetItem("bottomSectionHidden", "false") === "true";

			if (topHidden) { topSec.classList.add("hidden"); topToggle.innerText = "🫣"; topPinyinVisible = false; }
			else { topPinyinVisible = true; topToggle.innerText = "😱"; }
			if (bottomHidden) { bottomSec.classList.add("hidden"); bottomToggle.innerText = "🫣"; bottomCharVisible = false; }
			else { bottomCharVisible = true; bottomToggle.innerText = "😱"; }
			applyTextVisibility();

			topToggle.addEventListener("click", () => {
				topSec.classList.toggle("hidden");
				const hidden = topSec.classList.contains("hidden");
				topToggle.innerText = hidden ? "🫣" : "😱";
				topPinyinVisible = !hidden;
				applyTextVisibility();
				safeSetItem("topPinyinSectionHidden", hidden);
				saveAllData();
			});
			bottomToggle.addEventListener("click", () => {
				bottomSec.classList.toggle("hidden");
				const hidden = bottomSec.classList.contains("hidden");
				bottomToggle.innerText = hidden ? "🫣" : "😱";
				bottomCharVisible = !hidden;
				applyTextVisibility();
				safeSetItem("bottomSectionHidden", hidden);
				saveAllData();
			});

		  

			// ⚡ Delegated style listeners (see FIX 4)
			const styleContainer = document.getElementById('floatingMenu');
			if (styleContainer) {
					   styleContainer.addEventListener('input', function(e) {
					const id = e.target.id;
					if (!id) return;
					switch (id) {
						case 'mZhSize':
							setChineseFontSize(parseFloat(e.target.value));
							saveAllData();
							break;
						case 'mKmSize':
							setKhmerFontSize(parseFloat(e.target.value));
							saveAllData();
							break;
						case 'shadowSlider':
							applyShadow();
							saveAllData();
							break;
						case 'zhRateSlider':
							applyRateDisplay();
							saveAllData();
							break;
						case 'kmRateSlider':
							applyKmRateDisplay();
							saveAllData();
							break;
						case 'pinyinSizePx':
							applyPinyinStyles();
							forceShrink();
							saveAllData();
							break;
						case 'pinyinSpacing':
							applyPinyinStyles();
							forceShrink();
							break;
						case 'pinyinColor':
							applyPinyinStyles();
							break;
						case 'bottomCharColor':
							applyBottomStyles();
							break;
									   case 'bottomSizePx':
							userSetBottomFontSize = parseInt(e.target.value);
							document.getElementById("bottomSizeVal").innerText = userSetBottomFontSize + "px";
							applyBottomAutoScale();
							forceShrink();
							saveAllData();
							break;
						case 'sVocabSpacing':
							document.getElementById("vocabSpacingVal").innerText = e.target.value + "px";
							document.body.style.setProperty("--vocab-spacing", e.target.value + "px");
							saveAllData();
							break;
						case 'sZhColor': case 'sKmColor': case 'sZhSize': case 'sKmSize':
						case 'mZhColor': case 'mKmColor':
						case 'autoDelay': case 'zhReps': case 'kmReps':
							applyStyles();
							break;
					}
				});
				styleContainer.addEventListener('change', function(e) {
					const id = e.target.id;
					if (!id) return;
					switch (id) {
						case 'mZhFont': applyChineseMainStyle(); saveAllData(); break;
						case 'mKmFont': case 'sKmFont': applyStyles(); break;
						case 'sZhFont': applyStyles(); applyInputFontStyle(); break;
						case 'pinyinFont': applyPinyinStyles(); break;
						case 'bottomFont': applyBottomStyles(); break;
						case 'zhVoiceSelect':
							saveAllData();
							speakChineseFromMain();
							break;
						case 'kmVoiceSelect':
							saveAllData();
							speakKhmerFromMain();
							break;
					}
				});
			}

			document.addEventListener('visibilitychange', function() {
				if (!document.hidden && autoActive) {
					if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
					setTimeout(() => { if (autoActive) pickRandom(); }, 300);
				}
			});

			if (vocabList.length) updateDisplay();
			setTimeout(() => { loadAllDragPositions(); forceShrink(); applyBottomAutoScale(); }, 100);

			// (insertDataBtn binding moved to top of onload for reliability)

			document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') { e.preventDefault(); requestAddNewVocab(); }
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal-overlay');
        if (modals.length) { modals.forEach(m => m.remove()); showToast('Closed'); }
    }

    // ═══════════════════════════════════════════════════════════
    // ⚡ DELETE KEY SHORTCUT — soft-delete the currently displayed word
    // ═══════════════════════════════════════════════════════════
    if (e.key === 'Delete' || e.key === 'Del') {
        // Ignore if user is typing in an input/textarea/contenteditable
        const active = document.activeElement;
        if (active && (
            active.tagName === 'INPUT' ||
            active.tagName === 'TEXTAREA' ||
            active.isContentEditable
        )) return;

        // Ignore if a modal is open (user is likely editing)
        if (document.querySelector('.modal-overlay')) return;

        // Resolve the currently displayed word
        let idx = -1;
        if (typeof sidebarIndices !== 'undefined' && sidebarIndices.length > 0 &&
            typeof sidebarFocusIdx !== 'undefined' && sidebarFocusIdx < sidebarIndices.length) {
            idx = sidebarIndices[sidebarFocusIdx];
        } else if (typeof appMode !== 'undefined' && appMode === 'sequential' &&
                   typeof normalCurrentIdx !== 'undefined') {
            idx = normalCurrentIdx;
        }

        if (idx === undefined || idx < 0 || !vocabList[idx]) {
            showToast('⚠️ No word selected to delete');
            return;
        }
        if (softDeletedIndices.has(idx)) {
            showToast('⚠️ Already in recycle bin');
            return;
        }

        e.preventDefault();

        const item = vocabList[idx];
        const label = item.chinese || item.khmer || `#${getDisplayNumberFromArrayIndex(idx)}`;

        // Use in-app confirm (iOS-safe, works in standalone PWA)
        const overlay = document.createElement("div");
        overlay.className = "modal-overlay";
        overlay.style.zIndex = "35000";
        overlay.innerHTML = `
            <div class="choice-modal" style="max-width:420px; background:#1e293b;" onclick="event.stopPropagation()">
                <h3>🗑️ Delete Word?</h3>
                <p style="color:#cbd5e1; margin:16px 0; font-size:0.95rem; line-height:1.5;">
                    Move <strong style="color:#fff;">${escapeHtml(label)}</strong><br>
                    to the recycle bin?
                </p>
                <div class="edit-group-buttons" style="gap:12px;">
                    <button id="delYesBtn" style="background:#ef4444; color:#fff; flex:1; border:none; border-radius:40px; padding:12px; font-weight:700; cursor:pointer;">🗑️ Delete</button>
                    <button id="delNoBtn"  style="background:#475569; color:#fff; flex:1; border:none; border-radius:40px; padding:12px; font-weight:700; cursor:pointer;">✕ Cancel</button>
                </div>
                <div style="color:#64748b; font-size:0.7rem; margin-top:12px; text-align:center;">
                    Press <strong style="color:#94a3b8;">Enter</strong> to confirm · <strong style="color:#94a3b8;">Esc</strong> to cancel
                </div>
            </div>`;
        document.body.appendChild(overlay);

        const yesBtn = overlay.querySelector("#delYesBtn");
        const noBtn  = overlay.querySelector("#delNoBtn");

        const cleanup = () => {
            document.removeEventListener('keydown', keyHandler, true);
            overlay.remove();
        };

        const keyHandler = (ev) => {
            if (!document.body.contains(overlay)) {
                document.removeEventListener('keydown', keyHandler, true);
                return;
            }
            if (ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); yesBtn.click(); }
            else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); noBtn.click(); }
        };
        document.addEventListener('keydown', keyHandler, true);

        yesBtn.onclick = (ev) => {
            ev.stopPropagation();
            cleanup();
            softDeleteVocab(idx, item.sheetRow);
        };
        noBtn.onclick = (ev) => {
            ev.stopPropagation();
            cleanup();
        };
        overlay.onclick = (ev) => {
            if (ev.target === overlay) cleanup();
        };

        setTimeout(() => { try { yesBtn.focus(); } catch (e) {} }, 50);
    }
});

			updateRecycleBinBadge();
			createGroupFilterUI();

			// Group edit button (event delegation)
			document.addEventListener('click', function(e) {
				if (e.target.id === 'editGroupNameBtn' || e.target.closest('#editGroupNameBtn')) {
					e.stopPropagation();
					showEditGroupModal();
				}
			});
		}
		(window.__vocabCssReady || Promise.resolve()).then(function () {
			if (document.readyState === 'loading') {
				document.addEventListener('DOMContentLoaded', initAppOnReady);
			} else {
				initAppOnReady();
			}
		});
		window.onload = initAppOnReady;
		(function () {
			const el = document.getElementById('mmsCounter');
			let lastFetch = 0;
			let cachedSheetCount = null;
			let lastRenderedSidebar = -1;
			let lastReloadTime = 0;
			let isReloading = false;
			let isCheckInProgress = false;
			let lastKnownModified = 0;   // ⚡ Track sheet edit time
			let lastKnownHash = localStorage.getItem('vocabMaster_LastContentHash') || null; // ⚡ Persist across reopens
			let pendingSelfWriteSync = false;
			let lastSelfEditHash = null;   // remembers the hash we created ourselves
			const MIN_INTERVAL = 3500;     // safe interval between API calls
			const RELOAD_COOLDOWN = 15000; // 15s cooldown strictly prevents duplicate second reload after sheet edit
			// ---- Sidebar count (excluding soft-deleted) ----
			function getSidebarCount() {
				try {
					if (typeof vocabList === 'undefined' || !Array.isArray(vocabList)) return 0;
					// ⚡ Exclude soft-deleted items — they still exist in the sheet but are marked for deletion
					if (typeof softDeletedIndices !== 'undefined' && softDeletedIndices && softDeletedIndices.size) {
						return Math.max(0, vocabList.length - softDeletedIndices.size);
					}
					return vocabList.length;
				} catch (e) { return 0; }
			}

			function getTotalSidebarCount() {
				const activeSidebar = getSidebarCount();
				const softDeletedCount = (typeof softDeletedIndices !== 'undefined' && softDeletedIndices)
					? softDeletedIndices.size : 0;
				return activeSidebar + softDeletedCount;
			}

			// ---- Render: [API+1] / [Sidebar+1] ----
			function render() {
				const sidebar = getSidebarCount();
				const apiPlus = (cachedSheetCount === null ? '—' : (cachedSheetCount + 1));
				const sidebarPlus = sidebar + 1;  // match sheet row count (active sidebar excluding recycle bin)
				el.textContent = apiPlus + ' / ' + sidebarPlus;
				lastRenderedSidebar = sidebar;
			}

			// ---- Fetch TOTAL rows in Google Sheet ----
			async function fetchSheetCount() {
				const apiUrl = (typeof detectedApiUrl !== 'undefined' && detectedApiUrl)
					? detectedApiUrl
					: localStorage.getItem('vocabMaster_ApiUrl');
				const sheetId = (typeof currentSheetId !== 'undefined' && currentSheetId)
					? currentSheetId
					: localStorage.getItem('vocabMaster_SheetId');

				if (!apiUrl || !sheetId) return null;

				try {
					const res = await fetch(apiUrl, {
						method: 'POST',
						headers: { 'Content-Type': 'text/plain' },
						body: JSON.stringify({
							action: 'countColumnE',
							sheetId: sheetId,
							sheetName: 'Sheet1'
						})
					});

					const text = await res.text();
					let data;
					try { data = JSON.parse(text); }
					catch (e) { return null; }

					if (data && data.result === 'success' && typeof data.count === 'number') {
						return data.count;
					}
					return null;
				} catch (err) {
					return null;
				}
			}

			// ---- Re-prime contentHash & count after our own write or full sheet load (NEVER triggers reload) ----
			async function primeSyncStateAfterWrite() {
				const totalSidebar = getTotalSidebarCount();
				if (totalSidebar > 0) {
					cachedSheetCount = totalSidebar;
					render();
				}
				if (!detectedApiUrl || !currentSheetId) return;
				try {
					const syncRes = await fetch(detectedApiUrl, {
						method: 'POST',
						headers: { 'Content-Type': 'text/plain' },
						body: JSON.stringify({
							action: 'syncCheck',
							sheetId: currentSheetId,
							sheetName: 'Sheet1'
						})
					});
					const syncData = await syncRes.json();
					if (syncData && syncData.result === 'success') {
						const currentTotal = getTotalSidebarCount();
						if (currentTotal > 0) {
							cachedSheetCount = currentTotal;
						} else if (typeof syncData.count === 'number') {
							cachedSheetCount = syncData.count;
						}
						if (syncData.lastUpdated) {
							lastKnownModified = syncData.lastUpdated;
						}
						if (syncData.contentHash) {
							lastKnownHash = syncData.contentHash;
							lastSelfEditHash = syncData.contentHash;
							try { localStorage.setItem('vocabMaster_LastContentHash', lastKnownHash); } catch (e) {}
						}
						pendingSelfWriteSync = false;
						lastFetch = Date.now();
						lastReloadTime = Date.now();
						render();
						console.log('🔄 Primed sync state after local change:', { count: cachedSheetCount, hash: lastKnownHash });
					}
				} catch (e) { /* ignore network hiccup */ }
			}

			window.primeMmsCounterAfterLoad = function () {
				const totalSidebar = getTotalSidebarCount();
				if (totalSidebar > 0) {
					cachedSheetCount = totalSidebar;
					render();
				}
			};

			// ---- Single combined syncCheck + count check ----
			async function checkAndReload() {
				if (isCheckInProgress) return;
				if (typeof __writeInProgress !== 'undefined' && __writeInProgress) {
					return;
				}
				if (typeof __writeInProgressUntil !== 'undefined' && Date.now() < __writeInProgressUntil) {
					return;
				}

				const now = Date.now();
				if (now - lastReloadTime < RELOAD_COOLDOWN) return;
				if (isReloading) return;

				if (getTotalSidebarCount() === 0) return;

				isCheckInProgress = true;
				try {
					const startVersion = window.__localStateVersion || 0;
					let contentChanged = false;
					let gotSyncCount = false;
					let fetchedCount = null;
					let fetchedHash = null;
					try {
						const syncRes = await fetch(detectedApiUrl, {
							method: 'POST',
							headers: { 'Content-Type': 'text/plain' },
							body: JSON.stringify({
								action: 'syncCheck',
								sheetId: currentSheetId,
								sheetName: 'Sheet1'
							})
						});
						const syncData = await syncRes.json();
						if (syncData && syncData.result === 'success') {
							if (typeof syncData.count === 'number') {
								fetchedCount = syncData.count;
								gotSyncCount = true;
							}
							if (syncData.contentHash) {
								fetchedHash = syncData.contentHash;
							}
						}
					} catch (e) {
						// Network hiccup — ignore
					}

					// ⚡ Abort if any local action (soft delete, restore, permanent delete, add, edit) happened while fetch was in flight
					if ((window.__localStateVersion || 0) !== startVersion) {
						render();
						return;
					}
					if (typeof __writeInProgress !== 'undefined' && __writeInProgress) {
						render();
						return;
					}
					if (typeof __writeInProgressUntil !== 'undefined' && Date.now() < __writeInProgressUntil) {
						render();
						return;
					}

					// ⚡ STOP resync/reload when edit/update/add vocab was done in HTML!
					const isRecentLocalWrite = pendingSelfWriteSync ||
						(typeof window.__lastSelfWriteTime === 'number' &&
						(Date.now() - window.__lastSelfWriteTime < 60000));

					const sidebarCount = getSidebarCount();
					const softDeletedCount = (typeof softDeletedIndices !== 'undefined' && softDeletedIndices)
						? softDeletedIndices.size : 0;
					const effectiveSidebarCount = sidebarCount + softDeletedCount;

					// If an edit/update/add happened in HTML within 60s, NEVER auto-reload; trust local state completely!
					if (isRecentLocalWrite) {
						cachedSheetCount = effectiveSidebarCount;
						pendingSelfWriteSync = false;
						if (fetchedHash) {
							lastKnownHash = fetchedHash;
							lastSelfEditHash = fetchedHash;
							try { localStorage.setItem('vocabMaster_LastContentHash', lastKnownHash); } catch (e) {}
						}
						render();
						return; // STOP! Never resync/reload on local edit/update in HTML
					}

					// For external Google Sheet edits: update cachedSheetCount safely without jumping to stale count
					const timeSinceReload = Date.now() - lastReloadTime;
					if (gotSyncCount && fetchedCount !== null) {
						if (timeSinceReload >= RELOAD_COOLDOWN) {
							cachedSheetCount = fetchedCount;
						} else {
							// Recently reloaded: lock cached count to the freshly loaded sidebar count so api NEVER jumps back to old count!
							cachedSheetCount = effectiveSidebarCount;
						}
					}

					if (fetchedHash) {
						if (lastKnownHash && fetchedHash !== lastKnownHash) {
							if (lastSelfEditHash && fetchedHash === lastSelfEditHash) {
								pendingSelfWriteSync = false;
							} else {
								contentChanged = true;
								console.log('⚠️ Sheet CONTENT changed externally:', lastKnownHash, '→', fetchedHash);
							}
						}
						lastKnownHash = fetchedHash;
						try { localStorage.setItem('vocabMaster_LastContentHash', lastKnownHash); } catch (e) {}
					}

					if (!gotSyncCount && cachedSheetCount === null) {
						const sheetCount = await fetchSheetCount();
						if ((window.__localStateVersion || 0) !== startVersion) {
							render();
							return;
						}
						if (sheetCount !== null) {
							if (Date.now() - lastReloadTime >= RELOAD_COOLDOWN) {
								cachedSheetCount = sheetCount;
							} else {
								cachedSheetCount = effectiveSidebarCount;
							}
						}
					}
					render();

					if (cachedSheetCount === null) return;

					// Do NOT trigger reload if we are still within reload cooldown (prevents 2nd reload)
					if (Date.now() - lastReloadTime < RELOAD_COOLDOWN) return;

					if (effectiveSidebarCount !== cachedSheetCount || contentChanged) {
						isReloading = true;
						lastReloadTime = Date.now();

						try {
							if (typeof showToast === 'function') showToast(`🔄 Syncing...`);
							if (typeof loadSheetData === 'function' && currentSheetId) {
								try {
									localStorage.removeItem('fastVocabCache_' + currentSheetId);
									localStorage.removeItem('fastVocabCacheTime_' + currentSheetId);
								} catch (e) {}
								await loadSheetData(true);
								const freshTotal = getTotalSidebarCount();
								cachedSheetCount = freshTotal;
								if (fetchedHash) {
									lastKnownHash = fetchedHash;
									lastSelfEditHash = fetchedHash;
									try { localStorage.setItem('vocabMaster_LastContentHash', lastKnownHash); } catch (e) {}
								}
								render();
							}
						} catch (err) {
							console.error('❌ Reload failed:', err);
						} finally {
							isReloading = false;
							lastReloadTime = Date.now(); // Reset cooldown to strictly block duplicate second reload!
						}
					}
				} finally {
					isCheckInProgress = false;
				}
			}

			async function refresh(forceApi) {
				render();

				if (typeof __writeInProgress !== 'undefined' && __writeInProgress) {
					return;
				}

				const now = Date.now();
				if (!forceApi && now - lastFetch < MIN_INTERVAL) return;
				lastFetch = now;
				await checkAndReload();
			}

			window.refreshMmsCounter = refresh;

			// ---- Wrap local navigation & soft-delete functions to update counter DOM locally (0 network calls!) ----
			function wrapLocalRenderOnly(name) {
				const orig = window[name];
				if (typeof orig !== 'function') return;
				window[name] = function () {
					const result = orig.apply(this, arguments);
					if (result && typeof result.then === 'function') {
						result.then(() => render()).catch(() => render());
					} else {
						render();
					}
					return result;
				};
			}

			// Navigation & purely local recycle-bin actions only update local counter DOM (no network lag)
			wrapLocalRenderOnly('pickRandom');
			wrapLocalRenderOnly('loadWordByMode');
			wrapLocalRenderOnly('historyNext');
			wrapLocalRenderOnly('historyPrev');
			wrapLocalRenderOnly('goNextNormal');
			wrapLocalRenderOnly('goPrevNormal');
			wrapLocalRenderOnly('moveSidebarFocus');
			wrapLocalRenderOnly('toggleAppMode');
			wrapLocalRenderOnly('setGroupFilter');
			wrapLocalRenderOnly('softDeleteVocab');
			wrapLocalRenderOnly('restoreSoftDeleted');
			wrapLocalRenderOnly('restoreAllSoftDeletedAndClose');

			// ⚡ Wrap sheet-writing functions to re-prime contentHash & count WITHOUT triggering a reload
			function wrapWrite(name) {
				const orig = window[name];
				if (typeof orig !== 'function') return;
				window[name] = function () {
					pendingSelfWriteSync = true;
					window.__lastSelfWriteTime = Date.now();
					window.__localStateVersion = (window.__localStateVersion || 0) + 1;
					const result = orig.apply(this, arguments);
					const totalNow = getTotalSidebarCount();
					if (totalNow > 0) cachedSheetCount = totalNow;
					render();
					if (result && typeof result.then === 'function') {
						result.then(() => {
							pendingSelfWriteSync = true;
							window.__lastSelfWriteTime = Date.now();
							window.__localStateVersion = (window.__localStateVersion || 0) + 1;
							const totalAfter = getTotalSidebarCount();
							if (totalAfter > 0) cachedSheetCount = totalAfter;
							render();
							setTimeout(async () => {
								await primeSyncStateAfterWrite();
								lastSelfEditHash = lastKnownHash;
							}, 600);
							setTimeout(primeSyncStateAfterWrite, 2500);
						}).catch(() => {
							render();
						});
					} else {
						window.__lastSelfWriteTime = Date.now();
						setTimeout(() => primeSyncStateAfterWrite(), 600);
					}
					return result;
				};
			}

			// Sheet-changing actions — use wrapWrite to prime hash instead of triggering checkAndReload
			wrapWrite('addVocabToSheet');
			wrapWrite('updateVocabByRow');
			wrapWrite('deleteVocabByRow');
			wrapWrite('deleteMultipleVocab');
			wrapWrite('editGroupName');
			wrapWrite('permanentlyDeleteSoftDeleted');
			wrapWrite('permanentlyDeleteAllSoftDeletedAndClose');

			// Fast watcher - only update DOM if active sidebar count changed (no network)
			setInterval(() => {
				const c = getSidebarCount();
				if (c !== lastRenderedSidebar) render();
			}, 3000);

			// Fallback refresh - poll less often
			let fallbackTimer = null;
			function startFallback() {
				if (fallbackTimer) clearInterval(fallbackTimer);
				fallbackTimer = setInterval(() => refresh(false), 4500);
			}
			function stopFallback() {
				if (fallbackTimer) { clearInterval(fallbackTimer); fallbackTimer = null; }
			}
			startFallback();

			document.addEventListener('visibilitychange', function () {
				if (document.hidden) {
					stopFallback();
				} else {
					refresh(true);
					startFallback();
				}
			});
		})();

			   // ═══════════════════════════════════════════════════════════════
			//  LONG-PRESS HANDLER — Hold counter 2s to reset positions + reload sheet
			// ═══════════════════════════════════════════════════════════════
			(function setupCounterLongPress() {
				const counterEl = document.getElementById('bottomRightCounter');
				if (!counterEl) {
					console.warn('⚠️ Counter element not found');
					return;
				}

				let holdTimer = null;
				let holdStartTime = 0;
				let isHolding = false;
				let isCompleted = false;
				const HOLD_DURATION = 1000;   // 2 seconds

				// Visual feedback during hold
				const updateHoldProgress = () => {
					if (!isHolding) return;
					const elapsed = Date.now() - holdStartTime;
					const progress = Math.min(elapsed / HOLD_DURATION, 1);

					// Update border to show progress
					counterEl.style.borderColor = `rgba(59, 130, 246, ${progress})`;
					counterEl.style.background = `rgba(37, 99, 235, ${progress * 0.6})`;

					if (elapsed < HOLD_DURATION) {
						requestAnimationFrame(updateHoldProgress);
					}
				};

				const resetVisuals = () => {
					counterEl.style.borderColor = 'rgba(255,255,255,0.12)';
					counterEl.style.background = 'rgba(0,0,0,0.55)';
				};

				const startHold = (ev) => {
					// Prevent default to avoid text selection
					if (ev && ev.preventDefault) ev.preventDefault();

					isHolding = true;
					isCompleted = false;
					holdStartTime = Date.now();

					// Start visual progress
					requestAnimationFrame(updateHoldProgress);

					// Clear existing timer
					if (holdTimer) {
						clearTimeout(holdTimer);
						holdTimer = null;
					}

					// Show initial toast feedback
					if (typeof showToast === 'function') {
						showToast('⏳ Hold 2s to reload...');
					}

					// Set the 2-second timer
					holdTimer = setTimeout(async () => {
						if (!isHolding) return;
						isCompleted = true;
						isHolding = false;

						// Visual completion flash
						counterEl.style.borderColor = 'rgba(34, 197, 94, 1)';
						counterEl.style.background = 'rgba(34, 197, 94, 0.6)';

						console.log('🔄 Long-press complete — resetting positions & forcing sheet reload');

						if (typeof showToast === 'function') {
							showToast('🔄 Resetting positions & reloading sheet...');
						}

						// ⚡ STEP 1 — Reset Chinese + Khmer block positions to default
						try {
							if (typeof chineseX !== 'undefined') chineseX = 50;
							if (typeof chineseY !== 'undefined') chineseY = 40;
							if (typeof khmerX !== 'undefined')   khmerX = 50;
							if (typeof khmerY !== 'undefined')   khmerY = 70;

							if (typeof chineseElement !== 'undefined' && chineseElement) {
								chineseElement.style.left = '50%';
								chineseElement.style.top  = '40%';
							}
							if (typeof khmerElement !== 'undefined' && khmerElement) {
								khmerElement.style.left = '50%';
								khmerElement.style.top  = '70%';
							}

							if (typeof saveAllDragPositions === 'function') saveAllDragPositions();
							if (typeof forceShrink === 'function') forceShrink();
							if (typeof applyBottomAutoScale === 'function') applyBottomAutoScale();
							console.log('✅ Chinese + Khmer positions reset to default');
						} catch (err) {
							console.warn('Position reset failed (non-fatal):', err);
						}

						// ⚡ STEP 2 — Force reload the sheet (bypass local cache)
						try {
							if (typeof loadSheetData === 'function') {
								// Clear local cache to force fresh fetch
								try {
									const cacheKey = 'fastVocabCache_' + currentSheetId;
									const cacheTimeKey = 'fastVocabCacheTime_' + currentSheetId;
									localStorage.removeItem(cacheKey);
									localStorage.removeItem(cacheTimeKey);
									console.log('🗑️ Local cache cleared for fresh reload');
								} catch (e) {
									console.warn('Could not clear cache:', e);
								}

								await loadSheetData(true);

								// Refresh the counter after reload
								if (typeof window.refreshMmsCounter === 'function') {
									setTimeout(() => window.refreshMmsCounter(true), 800);
								}

								if (typeof showToast === 'function') {
									showToast('✅ Sheet reloaded & positions reset');
								}
							} else {
								console.warn('⚠️ loadSheetData not available');
							}
						} catch (err) {
							console.error('❌ Reload failed:', err);
							if (typeof showToast === 'function') {
								showToast('❌ Reload failed: ' + (err.message || 'Unknown error'));
							}
						} finally {
							// Reset visuals after short delay
							setTimeout(resetVisuals, 300);
							holdTimer = null;
						}
					}, HOLD_DURATION);
				};

				const cancelHold = () => {
					isHolding = false;
					if (holdTimer) {
						clearTimeout(holdTimer);
						holdTimer = null;
					}
					// If not completed, just reset visuals silently
					if (!isCompleted) {
						resetVisuals();
					}
					setTimeout(() => {
						isCompleted = false;
					}, 300);
				};

				// Mouse events
				counterEl.addEventListener('mousedown', startHold);
				counterEl.addEventListener('mouseup', cancelHold);
				counterEl.addEventListener('mouseleave', cancelHold);

				// Touch events
				counterEl.addEventListener('touchstart', startHold, { passive: false });
				counterEl.addEventListener('touchend', cancelHold);
				counterEl.addEventListener('touchcancel', cancelHold);

				// Prevent text selection on long-press
				counterEl.addEventListener('contextmenu', (e) => e.preventDefault());
				counterEl.addEventListener('selectstart', (e) => e.preventDefault());

				console.log('✅ Counter long-press handler installed (2s: reset positions + reload)');
			})();
