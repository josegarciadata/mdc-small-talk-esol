/* MDC Small Talk – shared helpers.
 * Plain JS, no build step, no framework. Written for older phones too
 * (no optional chaining, no Array.flat, no replaceChildren).
 */
(function () {
  'use strict';

  /* ---------- DOM ---------- */
  function flatten(list, out) {
    out = out || [];
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (Array.isArray(c)) flatten(c, out);
      else out.push(c);
    }
    return out;
  }

  function append(el, kids) {
    flatten(kids).forEach((c) => {
      if (c == null || c === false) return;
      el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    });
    return el;
  }

  function h(tag, props) {
    const el = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach((k) => {
        const v = props[k];
        if (v == null || v === false) return;
        if (k === 'class') el.className = v;
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else el.setAttribute(k, v === true ? '' : String(v));
      });
    }
    return append(el, Array.prototype.slice.call(arguments, 2));
  }

  function setKids(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
    return append(el, Array.prototype.slice.call(arguments, 1));
  }

  /* ---------- Safe storage (works even if localStorage is blocked) ---------- */
  const PREFIX = 'mdcst:';
  const mem = {};
  const Store = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(PREFIX + key);
        if (raw != null) return JSON.parse(raw);
      } catch (e) { /* private mode or blocked */ }
      return Object.prototype.hasOwnProperty.call(mem, key) ? mem[key] : fallback;
    },
    set(key, value) {
      mem[key] = value;
      try { window.localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    },
    remove(key) {
      delete mem[key];
      try { window.localStorage.removeItem(PREFIX + key); } catch (e) { /* ignore */ }
    }
  };

  /* ---------- Text ---------- */
  // Inline markup inside English text:
  //   *bold*   [[swap word|hint label]]   ___ (a blank to complete)
  let EMOJI_RE = null;
  try {
    EMOJI_RE = new RegExp('[\\p{Extended_Pictographic}\\u{FE0F}\\u{200D}\\u{1F3FB}-\\u{1F3FF}]', 'gu');
  } catch (e) { EMOJI_RE = null; }

  // Text for the speech engine: no markup, no emoji.
  function plain(text) {
    let s = String(text == null ? '' : text)
      .replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, '$1')
      .replace(/\*/g, '')
      .replace(/_{2,}/g, '…');
    if (EMOJI_RE) s = s.replace(EMOJI_RE, '');
    return s.replace(/\s{2,}/g, ' ').trim();
  }

  function rich(text) {
    const frag = document.createDocumentFragment();
    const s = String(text == null ? '' : text);
    const re = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\*([^*]+)\*|_{2,}/g;
    let last = 0;
    let m;
    while ((m = re.exec(s))) {
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      if (m[1] !== undefined) {
        frag.appendChild(h('mark', { class: 'swap' },
          h('span', { class: 'swap-orig' }, m[1]),
          h('span', { class: 'swap-label' }, m[2] || 'your idea')));
      } else if (m[3] !== undefined) {
        frag.appendChild(h('strong', null, m[3]));
      } else {
        frag.appendChild(h('span', { class: 'blank', 'aria-label': 'blank' }, ' '));
      }
      last = re.lastIndex;
    }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    return frag;
  }

  // English text of a "string | {en, es}" field.
  function en(t) {
    if (t == null) return '';
    return typeof t === 'string' ? t : (t.en || '');
  }

  // Bilingual element: English always, Spanish only when the ES toggle is on.
  function bi(t, tag, cls) {
    if (t == null) return null;
    tag = tag || 'p';
    if (typeof t === 'string') return h(tag, { class: cls }, rich(t));
    return h(tag, { class: cls },
      h('span', { class: 'en' }, rich(t.en)),
      t.es ? h('span', { class: 'es', lang: 'es' }, t.es) : null);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function formatDate(iso) {
    try {
      const d = new Date(iso + 'T12:00:00');
      return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    } catch (e) { return iso; }
  }

  /* ---------- Speech (Web Speech API, en-US) ---------- */
  const Speech = {
    supported: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    voice: null,
    pickVoice() {
      if (!this.supported) return;
      const voices = window.speechSynthesis.getVoices() || [];
      const us = voices.filter((v) => /^en[-_]US/i.test(v.lang));
      const preferred = ['Samantha', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Ava', 'Allison'];
      let found = null;
      for (let i = 0; i < preferred.length && !found; i++) {
        found = us.find((v) => v.name.indexOf(preferred[i]) !== -1) || null;
      }
      this.voice = found || us.find((v) => v.localService) || us[0] ||
        voices.find((v) => /^en/i.test(v.lang)) || null;
    },
    // items: [{ text, rate, pitch, onstart, onend }]
    queue(items) {
      if (!this.supported) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      if (!this.voice) this.pickVoice();
      items.forEach((it) => {
        const u = new SpeechSynthesisUtterance(plain(it.text));
        u.lang = 'en-US';
        if (this.voice) u.voice = this.voice;
        u.rate = it.rate || 0.9;
        u.pitch = it.pitch || 1;
        if (it.onstart) u.onstart = it.onstart;
        if (it.onend) u.onend = it.onend;
        synth.speak(u);
      });
    },
    say(text, opts) {
      this.queue([Object.assign({ text: text }, opts || {})]);
    },
    stop() {
      if (this.supported) window.speechSynthesis.cancel();
    }
  };
  if (Speech.supported) {
    Speech.pickVoice();
    window.speechSynthesis.onvoiceschanged = () => Speech.pickVoice();
  }

  // 🔊 button. `text` can be a string or a function returning the text.
  function speakBtn(text, opts) {
    opts = opts || {};
    if (!Speech.supported) return null;
    const label = opts.slow ? 'Listen slowly' : 'Listen';
    return h('button', {
      type: 'button',
      class: 'btn btn-icon btn-audio' + (opts.small ? ' btn-sm' : ''),
      'aria-label': label,
      title: label,
      onclick: (e) => {
        e.stopPropagation();
        const t = typeof text === 'function' ? text() : text;
        Speech.say(t, { rate: opts.slow ? 0.6 : (opts.rate || 0.9), pitch: opts.pitch || 1 });
      }
    }, opts.slow ? '🐢' : '🔊');
  }

  // "Useful sentences" box with sentence frames.
  function framesBox(list, title) {
    if (!list || !list.length) return null;
    return h('div', { class: 'frames' },
      h('h4', null, title || 'Useful sentences'),
      h('ul', null, list.map((f) => h('li', null,
        bi(f, 'span', 'frame-text'),
        speakBtn(en(f), { small: true })))));
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) {
      t = h('div', { id: 'toast', class: 'toast', role: 'status', 'aria-live': 'polite' });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    const ta = h('textarea', { style: { position: 'fixed', top: '0', opacity: '0' } }, text);
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  /* ---------- Modes: Spanish help + teacher mode ---------- */
  // Teacher mode is enabled once with ?teacher=1 (and turned off with ?teacher=0),
  // so students never see the teacher button.
  const Modes = {
    init() {
      const p = new URLSearchParams(window.location.search).get('teacher');
      if (p === '1') { Store.set('teacherEnabled', true); Store.set('teacher', true); }
      if (p === '0') { Store.set('teacherEnabled', false); Store.set('teacher', false); }
      this.apply();
    },
    get es() { return !!Store.get('es', false); },
    get teacherEnabled() { return !!Store.get('teacherEnabled', false); },
    get teacher() { return this.teacherEnabled && !!Store.get('teacher', false); },
    setEs(v) { Store.set('es', !!v); this.apply(); },
    setTeacher(v) { Store.set('teacher', !!v); this.apply(); },
    apply() {
      document.body.classList.toggle('show-es', this.es);
      document.body.classList.toggle('teacher-mode', this.teacher);
      document.dispatchEvent(new CustomEvent('modes:change'));
    }
  };

  function wireToggles() {
    const es = document.getElementById('esToggle');
    const t = document.getElementById('teacherToggle');
    const sync = () => {
      if (es) es.setAttribute('aria-pressed', String(Modes.es));
      if (t) {
        t.hidden = !Modes.teacherEnabled;
        t.setAttribute('aria-pressed', String(Modes.teacher));
      }
    };
    if (es) es.addEventListener('click', () => Modes.setEs(!Modes.es));
    if (t) {
      t.addEventListener('click', () => {
        Modes.setTeacher(!Modes.teacher);
        toast(Modes.teacher ? 'Modo profesor: ON' : 'Modo profesor: OFF');
      });
    }
    document.addEventListener('modes:change', sync);
    sync();
  }

  /* ---------- Teacher timer ---------- */
  const Timer = {
    el: null, display: null, label: null, startBtn: null,
    total: 0, remaining: 0, endAt: 0, running: false, tick: null, ctx: null, wake: null,
    mount() {
      if (this.el) return;
      this.display = h('span', { class: 'timer-time' }, '00:00');
      this.label = h('span', { class: 'timer-label' }, '');
      this.startBtn = h('button', { type: 'button', class: 'tbtn tbtn-main', 'aria-label': 'Start timer', onclick: () => this.toggle() }, '▶');
      this.el = h('div', { class: 'timer-bar teacher-only', role: 'region', 'aria-label': 'Teacher timer' },
        h('span', { class: 'timer-icon', 'aria-hidden': 'true' }, '⏱'),
        this.display,
        this.startBtn,
        h('button', { type: 'button', class: 'tbtn', 'aria-label': 'Reset timer', onclick: () => this.reset() }, '↺'),
        h('button', { type: 'button', class: 'tbtn', 'aria-label': 'Add one minute', onclick: () => this.add(60) }, '+1'),
        this.label);
      document.body.appendChild(this.el);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && this.running) {
          this.update();
          this.keepAwake(true);
        }
      });
    },
    preset(minutes, label) {
      this.total = Math.round((minutes || 0) * 60);
      this.remaining = this.total;
      this.label.textContent = label || '';
      this.el.classList.remove('done');
      this.render();
    },
    toggle() { if (this.running) this.pause(); else this.start(); },
    start() {
      if (this.remaining <= 0) this.remaining = this.total;
      if (this.remaining <= 0) return;
      this.unlockAudio();
      this.endAt = Date.now() + this.remaining * 1000;
      this.running = true;
      this.startBtn.textContent = '⏸';
      this.startBtn.setAttribute('aria-label', 'Pause timer');
      this.el.classList.remove('done');
      this.el.classList.add('running');
      clearInterval(this.tick);
      this.tick = setInterval(() => this.update(), 250);
      this.update();
      this.keepAwake(true);
    },
    pause() {
      if (this.running) this.remaining = Math.max(0, Math.round((this.endAt - Date.now()) / 1000));
      this.running = false;
      clearInterval(this.tick);
      this.startBtn.textContent = '▶';
      this.startBtn.setAttribute('aria-label', 'Start timer');
      this.el.classList.remove('running');
      this.render();
      this.keepAwake(false);
    },
    reset() {
      this.pause();
      this.remaining = this.total;
      this.el.classList.remove('done');
      this.render();
    },
    add(sec) {
      if (this.running) this.endAt += sec * 1000;
      else this.remaining += sec;
      this.el.classList.remove('done');
      this.update();
      this.render();
    },
    update() {
      if (!this.running) return;
      this.remaining = Math.max(0, Math.round((this.endAt - Date.now()) / 1000));
      this.render();
      if (this.remaining <= 0) this.finish();
    },
    finish() {
      this.pause();
      this.el.classList.add('done');
      this.alarm();
    },
    render() {
      const r = Math.max(0, this.remaining);
      const m = Math.floor(r / 60);
      const s = r % 60;
      this.display.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    },
    unlockAudio() {
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (AC) this.ctx = new AC();
        }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      } catch (e) { this.ctx = null; }
    },
    alarm() {
      try { if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]); } catch (e) { /* ignore */ }
      const ctx = this.ctx;
      if (!ctx) return;
      try {
        const t0 = ctx.currentTime;
        [0, 0.4, 0.8].forEach((dt) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'sine';
          o.frequency.value = 880;
          o.connect(g);
          g.connect(ctx.destination);
          g.gain.setValueAtTime(0.0001, t0 + dt);
          g.gain.exponentialRampToValueAtTime(0.5, t0 + dt + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + dt + 0.3);
          o.start(t0 + dt);
          o.stop(t0 + dt + 0.32);
        });
      } catch (e) { /* ignore */ }
    },
    keepAwake(on) {
      try {
        if (on && 'wakeLock' in navigator) {
          navigator.wakeLock.request('screen').then((w) => { this.wake = w; }, () => {});
        } else if (!on && this.wake) {
          this.wake.release().then(() => {}, () => {});
          this.wake = null;
        }
      } catch (e) { /* ignore */ }
    }
  };

  /* ---------- QR code dialog ---------- */
  function showQR(url, title) {
    let dlg = document.getElementById('qrDialog');
    if (!dlg) {
      dlg = h('dialog', { id: 'qrDialog', class: 'sheet qr-sheet', 'aria-labelledby': 'qrTitle' });
      dlg.addEventListener('click', (e) => {
        if (e.target !== dlg) return;
        const r = dlg.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (!inside) dlg.close();
      });
      document.body.appendChild(dlg);
    }
    const box = h('div', { class: 'qr-box' });
    setKids(dlg,
      h('p', { class: 'eyebrow' }, 'Scan with your phone camera'),
      h('h2', { id: 'qrTitle', class: 'sheet-title' }, title || 'Open the class'),
      box,
      h('p', { class: 'qr-url' }, url.replace(/^https?:\/\//, '')),
      h('div', { class: 'sheet-actions' },
        h('button', {
          type: 'button', class: 'btn',
          onclick: () => copyText(url).then((ok) => toast(ok ? 'Link copied ✓' : 'Could not copy'))
        }, '📋 Copy link'),
        h('button', { type: 'button', class: 'btn btn-primary', onclick: () => dlg.close() }, 'Close')));
    if (window.QRCode) {
      try {
        // eslint-disable-next-line no-new
        new window.QRCode(box, {
          text: url, width: 240, height: 240,
          colorDark: '#000000', colorLight: '#ffffff',
          correctLevel: window.QRCode.CorrectLevel.M
        });
      } catch (e) { box.textContent = 'QR not available. Share the link below.'; }
    } else {
      box.textContent = 'QR not available offline. Share the link below.';
    }
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else window.prompt('Open this link:', url);
  }

  window.App = {
    h, setKids, Store, plain, rich, en, bi, shuffle, formatDate,
    Speech, speakBtn, framesBox, toast, copyText, Modes, wireToggles, Timer, showQR,
    activities: {}
  };
})();
