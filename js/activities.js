/* Activity renderers. Each one takes (activity data, ctx) and returns an element.
 * ctx = { lesson, section, sectionIndex, key }  (key is unique per activity, for saved state)
 * The data format for every type is documented in lessons/01-holidays-traditions.js.
 */
(function () {
  'use strict';
  const App = window.App;
  const h = App.h, setKids = App.setKids, bi = App.bi, en = App.en, rich = App.rich;
  const Store = App.Store, Speech = App.Speech, speakBtn = App.speakBtn;
  const shuffle = App.shuffle, framesBox = App.framesBox, toast = App.toast;

  function instructions(a) {
    if (!a.instructions) return null;
    return h('div', { class: 'instructions' },
      h('span', { class: 'instr-icon', 'aria-hidden': 'true' }, '👉'),
      bi(a.instructions, 'div'));
  }

  function card(cls) {
    return h('div', { class: 'card ' + (cls || '') }, Array.prototype.slice.call(arguments, 1));
  }

  function restartAnim(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth; // reflow so the animation plays again
    el.classList.add(cls);
  }

  function confetti() {
    const pieces = ['🎉', '✨', '🎊', '⭐', '🎄', '🎁'];
    const layer = h('div', { class: 'confetti', 'aria-hidden': 'true' });
    for (let i = 0; i < 26; i++) {
      layer.appendChild(h('span', {
        style: {
          left: Math.round(Math.random() * 100) + '%',
          animationDelay: (Math.random() * 0.6).toFixed(2) + 's',
          fontSize: (18 + Math.round(Math.random() * 18)) + 'px'
        }
      }, pieces[i % pieces.length]));
    }
    document.body.appendChild(layer);
    setTimeout(() => { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 2600);
  }

  const A = App.activities;

  /* ---------- prompt: a question or task for the group (+ sentence frames) ---------- */
  A.prompt = function (a) {
    return card('prompt-card' + (a.big ? ' closing' : ''),
      a.label ? h('p', { class: 'eyebrow' }, a.label) : null,
      h('div', { class: 'prompt-row' }, bi(a.text, 'p', 'prompt-text'), speakBtn(en(a.text))),
      instructions(a),
      framesBox(a.frames, a.framesTitle));
  };

  /* ---------- emojiGuess: tap the emoji card to reveal the answer ---------- */
  A.emojiGuess = function (a) {
    const cards = a.items.map((it, i) => {
      const btn = h('button', { type: 'button', class: 'emoji-card', 'aria-expanded': 'false', 'aria-label': 'Card ' + (i + 1) },
        h('span', { class: 'emoji-num', 'aria-hidden': 'true' }, String(i + 1)),
        h('span', { class: 'emoji-big', 'aria-hidden': 'true' }, it.emoji),
        h('span', { class: 'emoji-q' }, a.cardPrompt || 'What is it?'),
        h('span', { class: 'emoji-a' },
          h('strong', null, it.answer),
          it.es ? h('span', { class: 'es', lang: 'es' }, it.es) : null,
          it.fact ? h('small', null, it.fact) : null));
      btn.addEventListener('click', () => {
        const open = btn.classList.toggle('revealed');
        btn.setAttribute('aria-expanded', String(open));
        if (open) Speech.say(it.answer);
      });
      return btn;
    });
    const hideAll = h('button', {
      type: 'button', class: 'btn btn-ghost btn-sm',
      onclick: () => cards.forEach((c) => { c.classList.remove('revealed'); c.setAttribute('aria-expanded', 'false'); })
    }, '↺ Hide all');
    return card('', instructions(a), h('div', { class: 'emoji-grid' }, cards), h('div', { class: 'row-end' }, hideAll));
  };

  /* ---------- flashcards: emoji + word + audio + example ---------- */
  A.flashcards = function (a) {
    let order = a.words.map((_, i) => i);
    let idx = 0;
    let flipped = false;
    let quiz = false;

    const emoji = h('div', { class: 'fc-emoji', 'aria-hidden': 'true' });
    const word = h('div', { class: 'fc-word' });
    const wordEs = h('div', { class: 'es fc-es', lang: 'es' });
    const example = h('p', { class: 'fc-example' });
    const hint = h('p', { class: 'fc-hint' });
    const fc = h('div', { class: 'fc-card', role: 'button', tabindex: '0', 'aria-label': 'Flip card' },
      emoji, word, wordEs, h('div', { class: 'fc-back' }, example), hint);
    const counter = h('span', { class: 'fc-count', 'aria-live': 'polite' });

    const cur = () => a.words[order[idx]];
    const sayWord = () => cur().say || cur().word;

    function render() {
      const w = cur();
      emoji.textContent = w.emoji;
      word.textContent = quiz && !flipped ? '?' : w.word;
      wordEs.textContent = w.es || '';
      setKids(example, rich(w.example));
      fc.classList.toggle('flipped', flipped);
      fc.classList.toggle('quiz', quiz && !flipped);
      hint.textContent = flipped ? '' : (quiz ? 'What’s the word? Tap to check.' : 'Tap the card to see an example.');
      counter.textContent = (idx + 1) + ' / ' + order.length;
    }
    function go(d) {
      idx = (idx + d + order.length) % order.length;
      flipped = false;
      render();
      if (!quiz) Speech.say(sayWord());
      restartAnim(fc, 'pop');
    }

    fc.addEventListener('click', () => {
      flipped = !flipped;
      render();
      if (flipped) Speech.say(quiz ? sayWord() : cur().example);
    });
    fc.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fc.click(); }
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    });
    let x0 = null;
    fc.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    fc.addEventListener('touchend', (e) => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    });

    const quizBtn = h('button', { type: 'button', class: 'btn btn-sm', 'aria-pressed': 'false' }, '🙈 Quiz me');
    quizBtn.addEventListener('click', () => {
      quiz = !quiz;
      flipped = false;
      quizBtn.setAttribute('aria-pressed', String(quiz));
      render();
    });
    const shuffleBtn = h('button', {
      type: 'button', class: 'btn btn-sm',
      onclick: () => { order = shuffle(order); idx = 0; flipped = false; render(); toast('Shuffled 🔀'); }
    }, '🔀 Shuffle');

    const list = h('ul', { class: 'word-list', hidden: true }, a.words.map((w) => h('li', null,
      h('span', { class: 'wl-emoji', 'aria-hidden': 'true' }, w.emoji),
      h('span', { class: 'wl-text' }, h('strong', null, w.word), w.es ? h('span', { class: 'es', lang: 'es' }, w.es) : null),
      speakBtn(w.say || w.word, { small: true }))));
    const deck = h('div', { class: 'fc-deck' },
      fc,
      h('div', { class: 'fc-nav' },
        h('button', { type: 'button', class: 'btn btn-icon', 'aria-label': 'Previous word', onclick: () => go(-1) }, '‹'),
        counter,
        h('button', { type: 'button', class: 'btn btn-icon', 'aria-label': 'Next word', onclick: () => go(1) }, '›')),
      h('div', { class: 'fc-audio' },
        speakBtn(sayWord),
        speakBtn(sayWord, { slow: true }),
        Speech.supported ? h('button', { type: 'button', class: 'btn btn-sm', onclick: () => Speech.say(cur().example) }, '🔊 Sentence') : null));
    const listBtn = h('button', { type: 'button', class: 'btn btn-sm', 'aria-pressed': 'false' }, '☰ All words');
    listBtn.addEventListener('click', () => {
      const showList = list.hidden;
      list.hidden = !showList;
      deck.hidden = showList;
      listBtn.setAttribute('aria-pressed', String(showList));
    });

    render();
    return card('', instructions(a), h('div', { class: 'toolbar' }, quizBtn, shuffleBtn, listBtn), deck, list);
  };

  /* ---------- quiz: multiple choice with instant feedback ---------- */
  A.quiz = function (a) {
    let firstTry = 0;
    let answered = 0;
    const total = a.questions.length;
    const score = h('p', { class: 'quiz-score', 'aria-live': 'polite' });
    const updateScore = () => {
      score.textContent = answered === total
        ? '🎉 ' + firstTry + ' / ' + total + ' correct on the first try!'
        : answered + ' / ' + total + ' done';
    };

    const items = a.questions.map((q) => {
      let tried = false;
      let done = false;
      const fb = h('p', { class: 'q-feedback', 'aria-live': 'polite' });
      const buttons = [];
      shuffle(q.options.map((o, i) => ({ o: o, i: i }))).forEach((opt) => {
        const b = h('button', { type: 'button', class: 'btn opt' }, opt.o);
        b.addEventListener('click', () => {
          if (done || b.classList.contains('wrong')) return;
          if (opt.i === q.answer) {
            done = true;
            answered++;
            if (!tried) firstTry++;
            b.classList.add('correct');
            fb.textContent = '✅ Correct!';
            Speech.say(en(q.q).replace(/_{2,}/, q.options[q.answer]));
            updateScore();
          } else {
            tried = true;
            b.classList.add('wrong');
            fb.textContent = '❌ Try again!';
            restartAnim(b, 'shake');
          }
        });
        buttons.push(b);
      });
      return h('li', { class: 'q' }, bi(q.q, 'p', 'q-text'), h('div', { class: 'opts' }, buttons), fb);
    });

    updateScore();
    const root = card('',
      instructions(a),
      h('ol', { class: 'quiz' }, items),
      h('div', { class: 'row-between' }, score,
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => root.parentNode.replaceChild(A.quiz(a), root) }, '↺ Again')));
    return root;
  };

  /* ---------- dialogue: chat bubbles, audio, "make it yours" ---------- */
  A.dialogue = function (a) {
    const speakers = a.speakers || {};
    const names = Object.keys(speakers);
    const rows = a.lines.map((ln) => {
      const sp = speakers[ln.who] || {};
      return h('div', { class: 'line' + (names.indexOf(ln.who) === 1 ? ' right' : '') },
        h('div', { class: 'avatar', 'aria-hidden': 'true' }, sp.emoji || '🙂'),
        h('div', { class: 'bubble' },
          h('div', { class: 'who' }, ln.who),
          bi({ en: ln.text, es: ln.es }, 'p', 'line-text')),
        speakBtn(ln.text, { small: true, pitch: sp.pitch }));
    });
    const body = h('div', { class: 'dialogue' }, rows);
    const highlight = (i) => rows.forEach((r, j) => r.classList.toggle('speaking', j === i));

    const play = h('button', {
      type: 'button', class: 'btn btn-primary btn-sm',
      onclick: () => {
        const last = a.lines.length - 1;
        Speech.queue(a.lines.map((ln, i) => ({
          text: ln.text,
          pitch: (speakers[ln.who] || {}).pitch || 1,
          onstart: () => highlight(i),
          onend: i === last ? () => highlight(-1) : null
        })));
      }
    }, '▶ Listen');
    const stop = h('button', { type: 'button', class: 'btn btn-sm', onclick: () => { Speech.stop(); highlight(-1); } }, '⏹ Stop');
    const mine = h('button', { type: 'button', class: 'btn btn-sm btn-gold', 'aria-pressed': 'false' }, '✏️ Make it yours');
    mine.addEventListener('click', () => {
      const on = body.classList.toggle('make-yours');
      mine.setAttribute('aria-pressed', String(on));
      if (on) toast('Change the yellow words with YOUR information!');
    });

    const phrases = a.phrases && a.phrases.length
      ? h('div', { class: 'phrases' },
          h('h4', null, 'Useful phrases'),
          h('div', { class: 'chips' }, a.phrases.map((p) => h('button', {
            type: 'button', class: 'chip', onclick: () => Speech.say(en(p))
          }, h('span', { class: 'en' }, en(p)), p.es ? h('span', { class: 'es', lang: 'es' }, p.es) : null))))
      : null;

    return card('',
      instructions(a),
      h('div', { class: 'toolbar' }, Speech.supported ? play : null, Speech.supported ? stop : null, mine),
      body,
      phrases);
  };

  /* ---------- questionDeck: draw random conversation cards ---------- */
  A.questionDeck = function (a) {
    let level = 'all';
    let pool = [];
    const filtered = () => a.cards.filter((c) => level === 'all' || String(c.level) === level);
    const refill = () => { pool = shuffle(filtered()); };
    refill();

    const box = h('div', { class: 'deck-card empty', 'aria-live': 'polite' },
      h('span', { class: 'deck-empty-icon', 'aria-hidden': 'true' }, '🃏'),
      h('p', null, 'Tap “Draw a card” to start'));
    const left = h('p', { class: 'deck-left' }, pool.length + ' cards');

    function draw() {
      if (!pool.length) { refill(); toast('New round! Cards shuffled 🔀'); }
      const c = pool.pop();
      box.className = 'deck-card level-' + c.level;
      setKids(box,
        h('span', { class: 'deck-level' }, String(c.level) === '2' ? '🟡 Challenge' : '🟢 Easy'),
        bi(c.q, 'p', 'deck-q'),
        speakBtn(en(c.q)));
      restartAnim(box, 'pop');
      left.textContent = pool.length + (pool.length === 1 ? ' card left' : ' cards left');
    }

    const segBtns = [['all', 'All'], ['1', '🟢 Easy'], ['2', '🟡 Challenge']].map((pair) => {
      const b = h('button', { type: 'button', 'aria-pressed': String(pair[0] === level) }, pair[1]);
      b.addEventListener('click', () => {
        level = pair[0];
        segBtns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        refill();
        left.textContent = pool.length + ' cards';
      });
      return b;
    });

    const follow = a.followUps && a.followUps.length
      ? h('div', { class: 'followups' },
          h('h4', null, 'Follow-up questions'),
          h('div', { class: 'chips' }, a.followUps.map((f) => h('button', {
            type: 'button', class: 'chip', onclick: () => Speech.say(en(f))
          }, en(f)))))
      : null;

    return card('',
      instructions(a),
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Card level' }, segBtns),
      box,
      h('button', { type: 'button', class: 'btn btn-primary btn-block', onclick: draw }, '🃏 Draw a card'),
      left,
      follow,
      framesBox(a.frames));
  };

  /* ---------- bingo: "Find someone who…" ---------- */
  A.bingo = function (a, ctx) {
    const key = 'bingo:' + ctx.key;
    const n = a.squares.length;
    let names = Store.get(key, null);
    if (!Array.isArray(names) || names.length !== n) names = a.squares.map(() => '');
    let prevLines = 0;
    let prevFull = false;

    const banner = h('div', { class: 'bingo-banner', 'aria-live': 'polite', hidden: true });
    const dlg = h('dialog', { class: 'sheet' });
    const cells = a.squares.map((sq, i) => {
      const c = h('button', { type: 'button', class: 'bingo-cell' });
      c.addEventListener('click', () => openCell(i));
      return c;
    });

    function countLines() {
      const size = Math.round(Math.sqrt(n));
      const f = (r, c) => !!names[r * size + c];
      let count = 0;
      for (let r = 0; r < size; r++) {
        let ok = true;
        for (let c = 0; c < size; c++) ok = ok && f(r, c);
        if (ok) count++;
      }
      for (let c = 0; c < size; c++) {
        let ok = true;
        for (let r = 0; r < size; r++) ok = ok && f(r, c);
        if (ok) count++;
      }
      let d1 = true;
      let d2 = true;
      for (let i = 0; i < size; i++) { d1 = d1 && f(i, i); d2 = d2 && f(i, size - 1 - i); }
      return count + (d1 ? 1 : 0) + (d2 ? 1 : 0);
    }

    function update(celebrate) {
      cells.forEach((c, i) => {
        const sq = a.squares[i];
        const name = names[i];
        c.classList.toggle('filled', !!name);
        setKids(c,
          h('span', { class: 'bingo-text' }, en(sq.text)),
          name ? h('span', { class: 'bingo-name' }, '✓ ' + name) : null);
        c.setAttribute('aria-label', en(sq.text) + (name ? ': ' + name : ''));
      });
      const lines = countLines();
      const full = names.every(Boolean);
      banner.hidden = lines === 0;
      banner.textContent = full ? '🏆 FULL CARD! Amazing!' : '🎉 BINGO! ' + lines + (lines > 1 ? ' lines' : ' line');
      if (celebrate && (lines > prevLines || (full && !prevFull))) {
        confetti();
        Speech.say(full ? 'Full card! Amazing!' : 'Bingo!');
      }
      prevLines = lines;
      prevFull = full;
      Store.set(key, names);
    }

    function close() { if (dlg.open) dlg.close(); }

    function openCell(i) {
      const sq = a.squares[i];
      if (typeof dlg.showModal !== 'function') {
        const v = window.prompt(sq.ask + '\nWho said “Yes”?', names[i] || '');
        if (v !== null) { names[i] = v.trim(); update(true); }
        return;
      }
      const input = h('input', {
        type: 'text', value: names[i] || '', placeholder: 'Name', autocomplete: 'off',
        autocapitalize: 'words', enterkeyhint: 'done', 'aria-label': 'Classmate name'
      });
      const warn = h('p', { class: 'warn', 'aria-live': 'polite' });
      input.addEventListener('input', () => {
        const v = input.value.trim().toLowerCase();
        const uses = v ? names.filter((x, j) => j !== i && x.trim().toLowerCase() === v).length : 0;
        warn.textContent = a.maxPerName && uses >= a.maxPerName
          ? '⚠️ ' + input.value.trim() + ' is already on your card ' + uses + ' times. Ask someone else!'
          : '';
      });
      const form = h('form', { method: 'dialog' },
        h('p', { class: 'eyebrow' }, 'Find someone who…'),
        h('p', { class: 'sheet-title' }, en(sq.text)),
        sq.text.es ? h('p', { class: 'es', lang: 'es' }, sq.text.es) : null,
        h('div', { class: 'ask' },
          h('div', null, h('span', { class: 'ask-label' }, 'Ask:'), h('p', { class: 'ask-q' }, sq.ask)),
          speakBtn(sq.ask)),
        sq.answer ? h('p', { class: 'answer-hint' }, '💬 ' + sq.answer) : null,
        h('label', { class: 'field' }, h('span', null, 'Who said “Yes”? Write the name:'), input),
        warn,
        h('div', { class: 'sheet-actions' },
          h('button', { type: 'button', class: 'btn', onclick: close }, 'Cancel'),
          names[i] ? h('button', { type: 'button', class: 'btn btn-ghost', onclick: () => { names[i] = ''; close(); update(false); } }, 'Clear') : null,
          h('button', { type: 'submit', class: 'btn btn-primary' }, 'Save ✓')));
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        names[i] = input.value.trim();
        close();
        update(true);
      });
      setKids(dlg, form);
      dlg.showModal();
      setTimeout(() => input.focus(), 60);
    }

    const resetBtn = h('button', {
      type: 'button', class: 'btn btn-ghost btn-sm',
      onclick: () => {
        if (!window.confirm('Start a new card? Your names will be deleted.')) return;
        names = a.squares.map(() => '');
        prevLines = 0;
        prevFull = false;
        update(false);
      }
    }, '🔄 New card');

    update(false);
    prevLines = countLines();
    prevFull = names.every(Boolean);

    return card('',
      instructions(a),
      a.answers ? framesBox(a.answers, 'Answers') : null,
      banner,
      h('div', { class: 'bingo' }, cells),
      h('div', { class: 'row-end' }, resetBtn),
      dlg);
  };

  /* ---------- wouldYouRather: choose A or B and explain ---------- */
  A.wouldYouRather = function (a) {
    let idx = 0;
    const area = h('div', { class: 'wyr' });
    const counter = h('span', { class: 'fc-count' });

    function render() {
      const it = a.items[idx];
      const result = h('div', { class: 'wyr-result', 'aria-live': 'polite' });
      const btns = [it.a, it.b].map((opt) => {
        const b = h('button', { type: 'button', class: 'wyr-opt', 'aria-pressed': 'false' },
          h('span', { class: 'wyr-emoji', 'aria-hidden': 'true' }, opt.emoji),
          h('span', { class: 'wyr-text' }, opt.en),
          opt.es ? h('span', { class: 'es', lang: 'es' }, opt.es) : null);
        b.addEventListener('click', () => {
          btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          setKids(result,
            h('p', { class: 'wyr-frame' }, rich('I’d rather *' + opt.en + '* because ___.')),
            speakBtn('I would rather ' + opt.en + ' because…', { small: true }));
        });
        return b;
      });
      setKids(area,
        h('div', { class: 'wyr-head' },
          h('p', { class: 'wyr-title' }, 'Would you rather…'),
          speakBtn('Would you rather ' + it.a.en + ', or ' + it.b.en + '?', { small: true })),
        btns[0], h('div', { class: 'wyr-or' }, 'or'), btns[1], result);
      counter.textContent = (idx + 1) + ' / ' + a.items.length;
    }
    function go(d) { idx = (idx + d + a.items.length) % a.items.length; render(); restartAnim(area, 'pop'); }

    render();
    return card('',
      instructions(a),
      area,
      h('div', { class: 'fc-nav' },
        h('button', { type: 'button', class: 'btn btn-icon', 'aria-label': 'Previous', onclick: () => go(-1) }, '‹'),
        counter,
        h('button', { type: 'button', class: 'btn btn-icon', 'aria-label': 'Next', onclick: () => go(1) }, '›')),
      framesBox(a.frames));
  };

  /* ---------- errorClinic: teacher notes errors, group fixes them ---------- */
  A.errorClinic = function (a, ctx) {
    const key = 'errors:' + ctx.lesson.id;
    const slots = a.slots || 3;
    let rows = Store.get(key, null);
    if (!Array.isArray(rows)) rows = [];
    while (rows.length < slots) rows.push({ wrong: '', right: '' });
    const save = () => Store.set(key, rows);
    const examples = a.examples || [];

    function input(i, field, label) {
      const ex = examples[i] && examples[i][field];
      const el = h('input', { type: 'text', value: rows[i][field] || '', placeholder: ex ? 'Ej.: ' + ex : '' });
      el.addEventListener('input', () => { rows[i][field] = el.value; save(); });
      return h('label', { class: 'field' }, h('span', null, label), el);
    }

    const teacherBox = h('div', { class: 'teacher-only teacher-box' },
      h('p', { class: 'tb-title' }, '🧑‍🏫 Tus notas (solo se guardan en tu celular)'),
      h('p', { class: 'tb-help' }, 'Durante la clase escribe aquí los errores que escuches. Al final léelos en voz alta, sin decir quién los dijo, y que el grupo los corrija.'),
      rows.slice(0, slots).map((_, i) => h('div', { class: 'ec-row' },
        input(i, 'wrong', '❌ Frase ' + (i + 1)),
        input(i, 'right', '✅ Corrección'))));

    return card('',
      h('div', { class: 'prompt-row' }, bi(a.text, 'p', 'prompt-text'), speakBtn(en(a.text))),
      instructions(a),
      framesBox(a.frames),
      teacherBox);
  };

  /* ---------- wordRecap: all the words from today's flashcards ---------- */
  A.wordRecap = function (a, ctx) {
    const words = [];
    ctx.lesson.sections.forEach((s) => (s.activities || []).forEach((act) => {
      if (act.type === 'flashcards') act.words.forEach((w) => words.push(w));
    }));
    return card('',
      h('div', { class: 'prompt-row' }, bi(a.text, 'p', 'prompt-text'), speakBtn(en(a.text))),
      instructions(a),
      h('div', { class: 'chips' }, words.map((w) => h('button', {
        type: 'button', class: 'chip', onclick: () => Speech.say(w.say || w.word)
      }, h('span', { 'aria-hidden': 'true' }, w.emoji + ' '), w.word))));
  };

  /* ---------- feedback: show of hands + teacher tally + copy summary ---------- */
  A.feedback = function (a, ctx) {
    const key = 'feedback:' + ctx.lesson.id;
    const favs = a.options || ctx.lesson.sections
      .filter((s) => s !== ctx.section)
      .map((s) => ({ en: s.title, emoji: s.icon }));
    const levels = a.levels || [
      { en: 'Too easy', emoji: '😴' },
      { en: 'Just right', emoji: '🙂' },
      { en: 'Too difficult', emoji: '😰' }
    ];
    const state = Store.get(key, null) || {};
    state.fav = state.fav || {};
    state.level = state.level || {};
    state.notes = state.notes || '';
    const save = () => Store.set(key, state);

    function row(group, o) {
      const label = en(o);
      const count = h('span', { class: 'tally-n' }, String(state[group][label] || 0));
      const set = (v) => { state[group][label] = Math.max(0, v); count.textContent = String(state[group][label]); save(); };
      return h('div', { class: 'tally-row' },
        h('span', { class: 'tally-label' }, (o.emoji ? o.emoji + ' ' : '') + label),
        h('span', { class: 'tally-ctl teacher-only' },
          h('button', { type: 'button', class: 'btn btn-icon btn-sm', 'aria-label': 'Minus: ' + label, onclick: () => set((state[group][label] || 0) - 1) }, '−'),
          count,
          h('button', { type: 'button', class: 'btn btn-icon btn-sm', 'aria-label': 'Plus: ' + label, onclick: () => set((state[group][label] || 0) + 1) }, '+')));
    }

    function summary() {
      const L = ctx.lesson;
      const fmt = (group, list) => list.map((o) => en(o) + ': ' + (state[group][en(o)] || 0)).join(' · ');
      const errs = (Store.get('errors:' + L.id, []) || []).filter((e) => e && (e.wrong || e.right));
      return [
        'Clase ' + L.number + ' – ' + L.title + ' (' + L.date + ')',
        'Actividad favorita → ' + fmt('fav', favs),
        'Nivel → ' + fmt('level', levels),
        errs.length ? 'Errores frecuentes → ' + errs.map((e) => '"' + e.wrong + '" → "' + e.right + '"').join(' | ') : null,
        state.notes ? 'Notas → ' + state.notes : null
      ].filter(Boolean).join('\n');
    }

    const notes = h('textarea', { rows: '3', placeholder: '¿Qué funcionó? ¿Qué cambiarías? ¿Quién habló poco?' }, state.notes);
    notes.addEventListener('input', () => { state.notes = notes.value; save(); });

    const teacherTools = h('div', { class: 'teacher-only teacher-box' },
      h('p', { class: 'tb-title' }, '🧑‍🏫 Cuenta las manos con + / −'),
      h('label', { class: 'field' }, h('span', null, 'Notas rápidas después de la clase'), notes),
      h('div', { class: 'row-between' },
        h('button', {
          type: 'button', class: 'btn btn-primary btn-sm',
          onclick: () => App.copyText(summary()).then((ok) => toast(ok ? 'Resumen copiado ✓' : 'No se pudo copiar'))
        }, '📋 Copiar resumen'),
        h('button', {
          type: 'button', class: 'btn btn-ghost btn-sm',
          onclick: () => {
            if (!window.confirm('¿Borrar los conteos y notas de esta clase?')) return;
            Store.remove(key);
            const fresh = A.feedback(a, ctx);
            root.parentNode.replaceChild(fresh, root);
          }
        }, 'Borrar')));

    const root = card('',
      h('div', { class: 'prompt-row' }, bi(a.text, 'p', 'prompt-text'), speakBtn(en(a.text))),
      h('div', { class: 'tally' }, favs.map((o) => row('fav', o))),
      a.levelText ? h('div', { class: 'prompt-row mt' }, bi(a.levelText, 'p', 'prompt-text'), speakBtn(en(a.levelText))) : null,
      h('div', { class: 'tally' }, levels.map((o) => row('level', o))),
      teacherTools);
    return root;
  };
})();
