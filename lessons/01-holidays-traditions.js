/* Class 1 — Holidays & Traditions · Tuesday, December 1, 2026 · Warm-up, Key Words, Talk Time
 *
 * HOW A CLASS FILE WORKS
 * - Each item in `sections` is one block of the class (one step on the phone).
 *   minutes = planned time for the block (shown nowhere; used only for planning).
 * - Each item in `activities` has a `type` that js/activities.js knows how to draw:
 *   prompt, emojiGuess, flashcards, quiz, dialogue, questionDeck, bingo, wouldYouRather,
 *   errorClinic, wordRecap, feedback.
 * - Text can be a "string" or { en, es }. Spanish only shows when the student taps ES.
 * - Markup inside English text: *bold*, [[swap words|hint]] (dialogue), ___ (a blank).
 */
registerLesson({
  id: 'holidays-traditions',
  number: 1,
  title: 'Holidays & Traditions',
  titleEs: 'Fiestas y tradiciones',
  date: '2026-12-01',
  emoji: '🎄',

  objectives: [
    { en: 'Talk about holidays and traditions in your country.', es: 'Hablar de las fiestas y tradiciones de tu país.' },
    { en: 'Ask and answer: “What do you usually do on…?”', es: 'Preguntar y responder: “¿Qué haces normalmente en…?”' },
    { en: 'Use the present simple: “We usually…”, “People in my country…”', es: 'Usar el presente simple: “Normalmente nosotros…”, “En mi país la gente…”' }
  ],

  sections: [
    /* ───────────── 1. WARM-UP ───────────── */
    {
      icon: '❄️',
      short: 'Warm-up',
      title: 'Guess the Holiday',
      titleEs: 'Adivina la fiesta',
      minutes: 8,
      activities: [
        {
          type: 'prompt',
          label: 'Let’s start!',
          text: { en: 'December in one word: what word comes to your mind?', es: 'Diciembre en una palabra: ¿qué palabra se te viene a la mente?' },
          frames: [
            { en: 'For me, December is ___.', es: 'Para mí, diciembre es ___.' }
          ]
        },
        {
          type: 'emojiGuess',
          title: 'Guess the holiday!',
          cardPrompt: 'Which holiday?',
          instructions: { en: 'Look at the emojis. Which holiday is it? Say it, then tap to check.', es: 'Mira los emojis. ¿Qué fiesta es? Dilo y luego toca para comprobar.' },
          items: [
            { emoji: '🎄🎁🎅', answer: 'Christmas', es: 'Navidad', fact: 'December 25' },
            { emoji: '🎆🥂🕛', answer: 'New Year’s Eve', es: 'Fin de Año', fact: 'December 31' },
            { emoji: '🦃🥧🏈', answer: 'Thanksgiving', es: 'Día de Acción de Gracias', fact: '4th Thursday of November · USA' },
            { emoji: '👑🐪🎁', answer: 'Three Kings Day', es: 'Día de Reyes', fact: 'January 6' },
            { emoji: '🕎🕯️🍩', answer: 'Hanukkah', es: 'Janucá', fact: '8 nights · usually in December' },
            { emoji: '🏮🧧🐉', answer: 'Lunar New Year', es: 'Año Nuevo Lunar', fact: 'January or February' },
            { emoji: '🥞☀️🔥', answer: 'Maslenitsa', es: 'Máslenitsa, la semana de los blinis', fact: 'Pancake week · end of winter · Russia' },
            { emoji: '💀🌼🕯️', answer: 'Day of the Dead', es: 'Día de Muertos', fact: 'November 1–2 · Mexico' }
          ]
        }
      ]
    },

    /* ───────────── 2. KEY WORDS ───────────── */
    {
      icon: '🔤',
      short: 'Words',
      title: 'Key Words',
      titleEs: 'Palabras clave',
      minutes: 10,
      activities: [
        {
          type: 'flashcards',
          title: 'Flashcards',
          instructions: { en: 'Listen and repeat. Then work with a partner: tap “Quiz me” and say the word.', es: 'Escucha y repite. Luego en parejas: toca “Quiz me” y di la palabra.' },
          words: [
            { emoji: '🎉', word: 'celebrate', es: 'celebrar', example: 'We *celebrate* Christmas with our family.' },
            { emoji: '📜', word: 'tradition', es: 'tradición', example: 'Eating 12 grapes at midnight is a *tradition* in many countries.' },
            { emoji: '❄️', word: 'holiday season', es: 'temporada de fiestas', example: 'The *holiday season* starts after Thanksgiving.' },
            { emoji: '🌟', word: 'Christmas Eve', es: 'Nochebuena (24 de diciembre)', example: 'On *Christmas Eve*, we have a big dinner.' },
            { emoji: '🎊', word: 'New Year’s Eve', es: 'Fin de Año (31 de diciembre)', example: 'On *New Year’s Eve*, we wait for midnight.' },
            { emoji: '💡', word: 'decorate', es: 'decorar', example: 'We *decorate* the house with lights.' },
            { emoji: '🎁', word: 'gift / present', say: 'gift, present', es: 'regalo', example: 'I give *gifts* to my children.' },
            { emoji: '👨‍👩‍👧‍👦', word: 'family gathering', es: 'reunión familiar', example: 'We have a big *family gathering* at my aunt’s house.' },
            { emoji: '🎇', word: 'fireworks', es: 'fuegos artificiales', example: 'People watch *fireworks* at midnight.' },
            { emoji: '🕛', word: 'midnight', es: 'medianoche', example: 'At *midnight*, everybody hugs.' },
            { emoji: '🥂', word: 'make a toast', es: 'hacer un brindis', example: 'We *make a toast* to the new year. Cheers!' },
            { emoji: '🌠', word: 'make a wish', es: 'pedir un deseo', example: 'I *make a wish* at midnight.' },
            { emoji: '📝', word: 'New Year’s resolution', es: 'propósito de Año Nuevo', example: 'My *New Year’s resolution* is to speak more English.' },
            { emoji: '🍲', word: 'typical dish', es: 'plato típico', example: 'Roast pork is a *typical dish* in Cuba at Christmas.' }
          ]
        },
        {
          type: 'quiz',
          title: 'Quick quiz',
          instructions: { en: 'With a partner: choose the correct word.', es: 'En parejas: elige la palabra correcta.' },
          questions: [
            { q: { en: 'At ___, we eat 12 grapes. 🕛', es: 'Pista: 12:00 de la noche.' }, options: ['midnight', 'gift', 'tradition'], answer: 0 },
            { q: { en: 'We ___ the house with lights. 💡', es: 'Pista: poner luces y adornos.' }, options: ['decorate', 'celebrate', 'wish'], answer: 0 },
            { q: { en: 'My New Year’s ___ is to exercise more. 📝', es: 'Pista: una meta para el año nuevo.' }, options: ['resolution', 'dish', 'gathering'], answer: 0 },
            { q: { en: 'On Christmas ___ (December 24), we have a big dinner. 🌟', es: 'Pista: Nochebuena.' }, options: ['Eve', 'Day', 'Night'], answer: 0 },
            { q: { en: 'Let’s make a ___! Cheers! 🥂', es: 'Pista: levantamos las copas.' }, options: ['toast', 'wish', 'gift'], answer: 0 }
          ]
        }
      ]
    },

    /* ───────────── 3. TALK TIME ───────────── */
    {
      icon: '🃏',
      short: 'Talk time',
      title: 'Holiday Question Cards',
      titleEs: 'Tarjetas de preguntas',
      minutes: 15,
      activities: [
        {
          type: 'questionDeck',
          instructions: {
            en: 'Work in pairs. A: draw a card and ask. B: answer. A: ask ONE follow-up question. Then switch!',
            es: 'En parejas. A: saca una tarjeta y pregunta. B: responde. A: haz UNA pregunta más. ¡Luego cambien!'
          },
          cards: [
            { level: 1, q: { en: 'What is your favorite holiday? Why?', es: '¿Cuál es tu fiesta favorita? ¿Por qué?' } },
            { level: 1, q: { en: 'What is the most important holiday in your country?', es: '¿Cuál es la fiesta más importante en tu país?' } },
            { level: 1, q: { en: 'Who do you usually celebrate the holidays with?', es: '¿Con quién celebras normalmente las fiestas?' } },
            { level: 1, q: { en: 'What do people eat on Christmas Eve in your country?', es: '¿Qué come la gente en Nochebuena en tu país?' } },
            { level: 1, q: { en: 'Do you decorate your home in December? How?', es: '¿Decoras tu casa en diciembre? ¿Cómo?' } },
            { level: 1, q: { en: 'Do you give gifts? Who do you give gifts to?', es: '¿Das regalos? ¿A quién le das regalos?' } },
            { level: 1, q: { en: 'What do you usually do on New Year’s Eve?', es: '¿Qué haces normalmente en Fin de Año?' } },
            { level: 1, q: { en: 'What is your favorite holiday food?', es: '¿Cuál es tu comida favorita de las fiestas?' } },
            { level: 1, q: { en: 'Do you like holiday music? What songs do you like?', es: '¿Te gusta la música navideña? ¿Qué canciones te gustan?' } },
            { level: 2, q: { en: 'What is different about the holidays in Miami and in your country?', es: '¿Qué es diferente de las fiestas en Miami y en tu país?' } },
            { level: 2, q: { en: 'What is a special tradition in your family?', es: '¿Cuál es una tradición especial en tu familia?' } },
            { level: 2, q: { en: 'Do you have a New Year’s tradition for good luck?', es: '¿Tienes una tradición de Año Nuevo para la buena suerte?' } },
            { level: 2, q: { en: 'What do you miss about the holidays in your country?', es: '¿Qué extrañas de las fiestas en tu país?' } },
            { level: 2, q: { en: 'What was your favorite gift when you were a child?', es: '¿Cuál fue tu regalo favorito cuando eras niño o niña?' } },
            { level: 2, q: { en: 'Is December a happy month or a stressful month for you? Why?', es: '¿Diciembre es un mes feliz o estresante para ti? ¿Por qué?' } },
            { level: 2, q: { en: 'What is your New Year’s resolution for 2027?', es: '¿Cuál es tu propósito de Año Nuevo para 2027?' } }
          ],
          followUps: ['Why?', 'Who with?', 'What do you eat?', 'Really? Tell me more!', 'What about you?', 'That sounds fun!'],
          frames: [
            { en: 'In my country, we usually ___.', es: 'En mi país, normalmente ___.' },
            { en: 'My favorite holiday is ___ because ___.', es: 'Mi fiesta favorita es ___ porque ___.' },
            { en: 'On ___, people ___.', es: 'En ___, la gente ___.' },
            { en: 'I usually celebrate with ___.', es: 'Normalmente celebro con ___.' },
            { en: 'Here in Miami, ___.', es: 'Aquí en Miami, ___.' }
          ]
        }
      ]
    }

  ]
});
