// 台灣中文（zh-TW）語音導讀與同步字幕引擎
(function () {
  let currentRate = 1.0;
  let speakingQueue = [];
  let queueIndex = 0;
  let isSpeaking = false;

  function pickTaiwanVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find(v => /zh[-_]?TW/i.test(v.lang) && /Meijia|HsiaoChen|HsiaoYu|Taiwan|Google/i.test(v.name)) ||
      voices.find(v => /zh[-_]?TW/i.test(v.lang)) ||
      voices.find(v => /zh[-_]?HK|zh[-_]?CN|zh/i.test(v.lang)) ||
      null
    );
  }

  if ("speechSynthesis" in window && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
    window.speechSynthesis.onvoiceschanged = pickTaiwanVoice;
  }

  function updateBanner(visible, title, subtitle) {
    const banner = document.getElementById("voiceBanner");
    const stopTop = document.getElementById("voiceStopGlobalBtn");
    const titleEl = document.getElementById("voiceBannerTitle");
    const subEl = document.getElementById("voiceSubtitleText");
    const rateBtn = document.getElementById("voiceRateBtn");
    if (!banner) return;
    banner.style.display = visible ? "flex" : "none";
    if (stopTop) stopTop.style.display = visible ? "inline-flex" : "none";
    if (title && titleEl) titleEl.textContent = `🔊 ${title}`;
    if (subtitle && subEl) subEl.textContent = subtitle;
    if (rateBtn) rateBtn.textContent = `${currentRate.toFixed(1)}x`;
  }

  function splitSentences(text) {
    return String(text || "")
      .split(/(?<=[。！？；\n])/)
      .map(s => s.trim())
      .filter(Boolean);
  }

  function speakNext(title) {
    if (!isSpeaking || queueIndex >= speakingQueue.length) {
      stop();
      return;
    }
    const line = speakingQueue[queueIndex];
    updateBanner(true, title, line);

    const utter = new SpeechSynthesisUtterance(line);
    const voice = pickTaiwanVoice();
    if (voice) utter.voice = voice;
    utter.lang = "zh-TW";
    utter.rate = currentRate;
    utter.pitch = 1.02;

    utter.onend = () => {
      if (!isSpeaking) return;
      queueIndex += 1;
      speakNext(title);
    };
    utter.onerror = () => {
      stop();
    };
    window.speechSynthesis.speak(utter);
  }

  function speak(text, title = "物理直覺語音講解") {
    if (!("speechSynthesis" in window)) {
      alert("您的瀏覽器目前不支援 Web Speech 語音合成功能。");
      return;
    }
    window.speechSynthesis.cancel();
    speakingQueue = splitSentences(text);
    if (!speakingQueue.length) return;
    queueIndex = 0;
    isSpeaking = true;
    speakNext(title);
  }

  function stop() {
    isSpeaking = false;
    speakingQueue = [];
    queueIndex = 0;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    updateBanner(false);
  }

  function cycleRate() {
    const rates = [1.0, 1.2, 1.4, 0.9];
    const idx = rates.indexOf(currentRate);
    currentRate = rates[(idx + 1) % rates.length];
    const rateBtn = document.getElementById("voiceRateBtn");
    if (rateBtn) rateBtn.textContent = `${currentRate.toFixed(1)}x`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const closeBtn = document.getElementById("voiceCloseBtn");
    const stopGlobal = document.getElementById("voiceStopGlobalBtn");
    const rateBtn = document.getElementById("voiceRateBtn");
    if (closeBtn) closeBtn.addEventListener("click", stop);
    if (stopGlobal) stopGlobal.addEventListener("click", stop);
    if (rateBtn) rateBtn.addEventListener("click", cycleRate);
  });

  window.ThermoVoice = {
    speak,
    stop,
    cycleRate
  };
})();
