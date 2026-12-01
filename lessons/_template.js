/* TEMPLATE — do not add this file to registry.js.
 * Create a new class with:  node tools/new-lesson.js <number> <slug> <YYYY-MM-DD> "<Title>" "<Título>" <emoji>
 * That copies this file to lessons/NN-slug.js and adds it to lessons/registry.js.
 *
 * HOW A CLASS FILE WORKS
 * - Each item in `sections` is one block of the class (one step on the phone).
 *   minutes = planned time for the block (shown nowhere; used only for planning).
 * - Each item in `activities` has a `type` that js/activities.js knows how to draw.
 *   Below there is one example of EVERY type. Delete the ones you don't use.
 * - Text can be a "string" or { en, es }. Spanish only shows when the student taps ES.
 * - Markup inside English text: *bold*, [[swap words|hint]] (dialogue), ___ (a blank).
 */
registerLesson({
  id: '__ID__',
  number: __NUMBER__,
  title: '__TITLE__',
  titleEs: '__TITLE_ES__',
  date: '__DATE__',
  emoji: '__EMOJI__',

  objectives: [
    { en: 'Objective 1.', es: 'Objetivo 1.' },
    { en: 'Objective 2.', es: 'Objetivo 2.' }
  ],

  sections: [
    /* ───────────── 1. WARM-UP ───────────── */
    {
      icon: '❄️',
      short: 'Warm-up',
      title: 'Warm-up title',
      titleEs: 'Título del warm-up',
      minutes: 8,
      activities: [
        // prompt: one question for the group + optional sentence frames
        {
          type: 'prompt',
          label: 'Let’s start!',
          text: { en: 'Question for the group?', es: '¿Pregunta para el grupo?' },
          frames: [
            { en: 'For me, ___.', es: 'Para mí, ___.' }
          ]
        },
        // emojiGuess: numbered emoji cards; tap to reveal the answer (+ audio)
        {
          type: 'emojiGuess',
          title: 'Guess!',
          cardPrompt: 'What is it?',
          instructions: { en: 'Look at the emojis. Say it, then tap to check.', es: 'Mira los emojis. Dilo y luego toca para comprobar.' },
          items: [
            { emoji: '☀️🏖️', answer: 'Summer', es: 'Verano', fact: 'June – September' },
            { emoji: '❄️⛄', answer: 'Winter', es: 'Invierno', fact: 'December – March' }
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
        // flashcards: emoji + word + audio + example sentence. `say` overrides what the audio reads.
        {
          type: 'flashcards',
          title: 'Flashcards',
          instructions: { en: 'Listen and repeat. Then tap “Quiz me” with a partner.', es: 'Escucha y repite. Luego toca “Quiz me” con un compañero.' },
          words: [
            { emoji: '🎉', word: 'celebrate', es: 'celebrar', example: 'We *celebrate* with our family.' },
            { emoji: '🎁', word: 'gift / present', say: 'gift, present', es: 'regalo', example: 'I give *gifts* to my children.' }
          ]
        },
        // quiz: every question needs a ___ blank; `answer` is the index of the right option
        {
          type: 'quiz',
          title: 'Quick quiz',
          instructions: { en: 'With a partner: choose the correct word.', es: 'En parejas: elige la palabra correcta.' },
          questions: [
            { q: { en: 'We ___ with our family.', es: 'Pista: festejar.' }, options: ['celebrate', 'gift', 'wish'], answer: 0 }
          ]
        }
      ]
    },

    /* ───────────── 3. MODEL DIALOGUE ───────────── */
    {
      icon: '💬',
      short: 'Dialogue',
      title: 'Dialogue title',
      titleEs: 'Título del diálogo',
      minutes: 7,
      activities: [
        // dialogue: chat bubbles + audio. [[words|hint]] turn into blanks with "Make it yours".
        {
          type: 'dialogue',
          instructions: { en: 'Listen. Read with a partner. Then tap “Make it yours”.', es: 'Escucha. Lee con un compañero. Luego toca “Make it yours”.' },
          speakers: {
            Kevin: { emoji: '👨🏻', pitch: 0.8 },
            Ana: { emoji: '👩🏽', pitch: 1.2 }
          },
          lines: [
            { who: 'Kevin', text: 'Hi, Ana! Where are you from?', es: '¡Hola, Ana! ¿De dónde eres?' },
            { who: 'Ana', text: 'I’m from [[Colombia|your country]]. And you?', es: 'Soy de Colombia. ¿Y tú?' }
          ],
          phrases: [
            { en: 'And you?', es: '¿Y tú?' }
          ]
        }
      ]
    },

    /* ───────────── 4. TALK TIME ───────────── */
    {
      icon: '🃏',
      short: 'Talk time',
      title: 'Question Cards',
      titleEs: 'Tarjetas de preguntas',
      minutes: 15,
      activities: [
        // questionDeck: random cards, level 1 = 🟢 Easy, level 2 = 🟡 Challenge
        {
          type: 'questionDeck',
          instructions: { en: 'In pairs. A: draw a card and ask. B: answer. A: ask ONE follow-up question.', es: 'En parejas. A: saca una tarjeta y pregunta. B: responde. A: haz UNA pregunta más.' },
          cards: [
            { level: 1, q: { en: 'Easy question?', es: '¿Pregunta fácil?' } },
            { level: 2, q: { en: 'Challenge question?', es: '¿Pregunta de reto?' } }
          ],
          followUps: ['Why?', 'Who with?', 'What about you?'],
          frames: [
            { en: 'In my country, we usually ___.', es: 'En mi país, normalmente ___.' }
          ]
        }
      ]
    },

    /* ───────────── 5. GAME ───────────── */
    {
      icon: '🎲',
      short: 'Game',
      title: 'Game title',
      titleEs: 'Título del juego',
      minutes: 12,
      activities: [
        // bingo: "Find someone who…". Needs 4, 9 or 16 squares. maxPerName limits repeats.
        {
          type: 'bingo',
          title: 'Find someone who…',
          maxPerName: 2,
          instructions: { en: 'Ask your classmates. If someone says “Yes!”, write their name.', es: 'Pregunta a tus compañeros. Si alguien dice “Yes!”, escribe su nombre.' },
          answers: ['Yes, I do! / No, I don’t.'],
          squares: [
            { text: { en: 'likes coffee', es: 'le gusta el café' }, ask: 'Do you like coffee?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'has a pet', es: 'tiene una mascota' }, ask: 'Do you have a pet?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'speaks 3 languages', es: 'habla 3 idiomas' }, ask: 'Do you speak 3 languages?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'cooks every day', es: 'cocina todos los días' }, ask: 'Do you cook every day?', answer: 'Yes, I do! / No, I don’t.' }
          ]
        },
        // wouldYouRather: choose A or B and explain with "I'd rather ___ because ___."
        {
          type: 'wouldYouRather',
          title: 'Would you rather…?',
          instructions: { en: 'Choose one and explain why.', es: 'Elige una opción y explica por qué.' },
          items: [
            { a: { emoji: '🏖️', en: 'go to the beach', es: 'ir a la playa' }, b: { emoji: '🏔️', en: 'go to the mountains', es: 'ir a la montaña' } }
          ],
          frames: [
            { en: 'I’d rather ___ because ___.', es: 'Prefiero ___ porque ___.' }
          ]
        }
      ]
    },

    /* ───────────── 6. WRAP-UP ───────────── */
    {
      icon: '⭐',
      short: 'Wrap-up',
      title: 'Wrap-up',
      titleEs: 'Cierre',
      minutes: 8,
      activities: [
        // wordRecap: shows every flashcard word from this class as tappable chips
        {
          type: 'wordRecap',
          title: 'One new word',
          text: { en: 'Say one new word you learned today.', es: 'Di una palabra nueva que aprendiste hoy.' }
        },
        // feedback: show of hands (activity they liked most + level)
        {
          type: 'feedback',
          title: 'How was today?',
          text: { en: 'Which activity did you like the most? Raise your hand! ✋', es: '¿Qué actividad te gustó más? ¡Levanta la mano!' },
          levelText: { en: 'Today’s class was…', es: 'La clase de hoy fue…' }
        },
        // prompt with big: true = closing message
        {
          type: 'prompt',
          big: true,
          text: { en: 'Thank you! See you next class! 👋', es: '¡Gracias! ¡Nos vemos en la próxima clase!' }
        }
      ]
    }
  ]
});
