(() => {
  'use strict';
  const GREETING = 'እንኳን ወደ እነዋሪ ከተማ አስተዳደር የዲጂታል አገልግሎት በደህና መጡ።';
  const TTS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxg1oVaq5-VtzoWP3pj3_HRVheA9Qk9pnWEk2OWkaW30eSQewwDm8B_MCZFUurx8Hw6fQ/exec';
  let audio = null;
  let objectUrl = null;
  let button = null;
  let prepared = false;

  function addControl(label) {
    if (!button) {
      button = document.createElement('button');
      button.type = 'button';
      button.id = 'ekaWelcomeVoiceButton';
      button.setAttribute('aria-label', 'የእንኳን ደህና መጡ ድምፅን አጫውት');
      Object.assign(button.style, {
        position: 'fixed', right: '16px', bottom: '82px', zIndex: '950',
        border: '1px solid #c8dff2', borderRadius: '24px',
        padding: '10px 15px', background: '#fff', color: '#0757a6',
        boxShadow: '0 5px 20px #063d7a25', font: '700 13px inherit',
        cursor: 'pointer'
      });
      document.body.appendChild(button);
      button.addEventListener('click', play);
    }
    button.textContent = label;
    button.hidden = false;
  }

  async function prepareAudio() {
    if (prepared) return;
    prepared = true;
    const response = await fetch(TTS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'tts', text: GREETING })
    });
    if (!response.ok) throw new Error('Voice service unavailable');
    const data = await response.json();
    if (!data.audioBase64) throw new Error(data.error || 'No audio returned');
    const raw = atob(data.audioBase64);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
    objectUrl = URL.createObjectURL(blob);
    audio = new Audio(objectUrl);
    audio.preload = 'auto';
    audio.addEventListener('ended', () => {
      if (button) button.textContent = '🔊 ድምፁን እንደገና አጫውት';
    });
  }

  async function play() {
    try {
      await prepareAudio();
      await audio.play();
      if (button) button.hidden = true;
    } catch (error) {
      console.warn('EKA welcome voice could not autoplay:', error);
      addControl('🔊 ድምፅ አብራ / እንደገና አጫውት');
    }
  }

  function start() {
    try {
      if (sessionStorage.getItem('ekaWelcomeVoiceAttempted') === '1') return;
      sessionStorage.setItem('ekaWelcomeVoiceAttempted', '1');
    } catch (_) {}
    // Try immediately. Browsers that block autoplay get a visible one-tap fallback.
    play();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
  window.addEventListener('pagehide', () => {
    if (audio) audio.pause();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }, { once: true });
})();
