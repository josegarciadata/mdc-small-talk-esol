/* Lesson player: lesson.html?id=<lesson id>
 * Loads the lesson file listed in lessons/registry.js and draws one "step" per section.
 */
(function () {
  'use strict';
  const App = window.App;
  const h = App.h, setKids = App.setKids, bi = App.bi, rich = App.rich;
  const Modes = App.Modes, Speech = App.Speech;

  const main = document.getElementById('main');
  const registry = window.LESSON_REGISTRY || [];
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || (registry[0] && registry[0].id);
  const entry = registry.find((l) => l.id === id);

  Modes.init();
  App.wireToggles();

  function message(title, text) {
    return h('div', { class: 'card center' },
      h('p', { class: 'hero-emoji', 'aria-hidden': 'true' }, '🤔'),
      h('h1', { class: 'h3' }, title),
      h('p', null, text),
      h('a', { class: 'btn btn-primary', href: 'index.html' }, '🏠 Home'));
  }

  if (!entry) {
    setKids(main, message('Class not found', 'Check the link or go back to the home page.'));
    return;
  }

  window.registerLesson = function (lesson) {
    try {
      render(lesson);
    } catch (e) {
      console.error(e);
      setKids(main, message('Something went wrong', 'Please reload the page.'));
    }
  };
  const script = document.createElement('script');
  script.src = entry.file;
  script.onerror = () => setKids(main, message('Could not load the class', 'Check your internet connection and reload.'));
  document.body.appendChild(script);

  /* ---------- steps ---------- */
  function startStep(lesson) {
    const el = h('section', { class: 'step', 'aria-labelledby': 'h-start' },
      h('div', { class: 'hero' },
        h('div', { class: 'hero-emoji', 'aria-hidden': 'true' }, lesson.emoji),
        h('p', { class: 'eyebrow' }, 'Class ' + lesson.number + ' · ' + App.formatDate(lesson.date)),
        h('h1', { id: 'h-start' }, lesson.title),
        lesson.titleEs ? h('p', { class: 'es hero-es', lang: 'es' }, lesson.titleEs) : null),
      h('div', { class: 'card' },
        h('h2', { class: 'h3' }, '🎯 Today you will…'),
        h('ul', { class: 'goals' }, lesson.objectives.map((o) => bi(o, 'li')))),
      h('div', { class: 'card' },
        h('h2', { class: 'h3' }, '📱 How it works'),
        h('ul', { class: 'goals' },
          bi({ en: 'Tap 🔊 to listen. Tap 🐢 to listen slowly.', es: 'Toca 🔊 para escuchar. Toca 🐢 para escuchar despacio.' }, 'li'),
          bi({ en: 'Need help? Tap ES (top right) to see Spanish.', es: '¿Necesitas ayuda? Toca ES (arriba a la derecha) para ver el español.' }, 'li'),
          bi({ en: 'Speak, speak, speak! Mistakes are OK. 💪', es: '¡Habla, habla, habla! Equivocarse está bien.' }, 'li'))));
    return { el: el, icon: '🚀', short: 'Start', minutes: 0 };
  }

  function renderActivity(a, ctx) {
    const fn = App.activities[a.type];
    let el;
    if (!fn) {
      el = h('div', { class: 'card' }, 'Unknown activity: ' + a.type);
    } else {
      try { el = fn(a, ctx); } catch (e) {
        console.error(e);
        el = h('div', { class: 'card' }, 'This activity could not load.');
      }
    }
    return h('div', { class: 'activity' }, a.title ? h('h3', { class: 'act-title' }, a.title) : null, el);
  }

  function sectionStep(lesson, s, i) {
    const n = i + 1;
    const el = h('section', { class: 'step', 'aria-labelledby': 'h-' + n },
      h('div', { class: 'step-head' },
        h('span', { class: 'step-icon', 'aria-hidden': 'true' }, s.icon),
        h('div', null,
          h('p', { class: 'eyebrow' }, 'Step ' + n + ' of ' + lesson.sections.length),
          h('h2', { id: 'h-' + n }, s.title),
          s.titleEs ? h('p', { class: 'es', lang: 'es' }, s.titleEs) : null)),
      (s.activities || []).map((a, ai) => renderActivity(a, {
        lesson: lesson, section: s, sectionIndex: i, key: lesson.id + ':' + i + ':' + ai
      })));
    return { el: el, icon: s.icon, short: s.short || s.title, minutes: s.minutes };
  }

  function render(lesson) {
    document.title = lesson.title + ' · MDC Small Talk';
    document.getElementById('lessonNum').textContent = 'Class ' + lesson.number;
    document.getElementById('lessonTitle').textContent = lesson.title;

    const steps = [startStep(lesson)].concat(lesson.sections.map((s, i) => sectionStep(lesson, s, i)));
    const nav = document.getElementById('steps');
    let current = -1;

    const pills = steps.map((st, i) => h('button', {
      type: 'button', class: 'step-pill', onclick: () => show(i)
    }, h('span', { 'aria-hidden': 'true' }, st.icon), h('span', null, st.short)));
    setKids(nav, pills);

    steps.forEach((st, i) => {
      const prev = i > 0
        ? h('button', { type: 'button', class: 'btn', onclick: () => show(i - 1) }, '‹ Back')
        : h('span');
      const next = i < steps.length - 1
        ? h('button', { type: 'button', class: 'btn btn-primary', onclick: () => show(i + 1) },
            i === 0 ? 'Let’s start ›' : 'Next: ' + steps[i + 1].short + ' ›')
        : h('a', { class: 'btn btn-primary', href: 'index.html' }, '🏠 Finish');
      st.el.appendChild(h('div', { class: 'step-footer' }, prev, next));
    });
    setKids(main, steps.map((st) => st.el));

    function show(i, instant) {
      i = Math.max(0, Math.min(steps.length - 1, i));
      steps.forEach((st, j) => {
        st.el.hidden = j !== i;
        pills[j].setAttribute('aria-current', j === i ? 'step' : 'false');
      });
      try {
        pills[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: instant ? 'auto' : 'smooth' });
      } catch (e) { /* old browsers */ }
      if (!instant) window.scrollTo(0, 0);
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search + '#step-' + i);
      }
      if (i !== current) Speech.stop();
      current = i;
    }

    const stepFromHash = () => {
      const m = /step-(\d+)/.exec(window.location.hash);
      return m ? parseInt(m[1], 10) : 0;
    };
    window.addEventListener('hashchange', () => show(stepFromHash()));
    show(stepFromHash(), true);
  }
})();
