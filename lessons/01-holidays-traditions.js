/* Class 1 — Holidays & Traditions · Tuesday, December 1, 2026 · 60 min (45-min version included)
 *
 * HOW A CLASS FILE WORKS
 * - Each item in `sections` is one block of the class (one step on the phone).
 *   minutes = 60-min plan, minutes45 = 45-min plan, teacher = notes only visible in teacher mode.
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

  teacher: {
    before: [
      'Abre esta clase en tu celular una vez con el link de profesor (termina en *?teacher=1*). Queda guardado: verás estas notas y el temporizador.',
      'Sube el volumen y prueba un 🔊. Lleva el celular cargado.',
      'Cuando lleguen: en la portada toca *📱 Share with QR* y muestra tu pantalla para que escaneen.',
      'Pide que suban el volumen de su celular para escuchar 🔊 en parejas.',
      'Si el número es impar, haz un trío o participa tú como pareja.'
    ],
    techniques: [
      '*Regla 70/30:* ellos hablan el 70% del tiempo. Tú modelas una vez y das paso.',
      '*Regla del follow-up:* después de cada respuesta, una pregunta más (“Why?”, “Who with?”, “What about you?”).',
      '*Wait time:* cuenta 5–7 segundos en silencio antes de ayudar.',
      '*No interrumpas para corregir:* haz recast (repite la frase bien, con naturalidad) y anota el error para el bloque 6.',
      '*Personaliza:* conecta todo con su país y con su vida en Miami.',
      'El español es apoyo (botón ES), no el idioma de la clase.'
    ],
    planB: [
      'Abre la clase en tu celular ANTES de empezar: queda cargada aunque se caiga la señal.',
      'Warm-up: describe los emojis en voz alta (“a tree, a gift, Santa…”) y que adivinen.',
      'Key words: tú dices la palabra y el ejemplo; ellos repiten en coro.',
      'Talk time: tú lees las preguntas en voz alta y ellos conversan en parejas.',
      'Bingo: cada uno escribe los 9 “Find someone who…” en la app de Notas o en un papel.'
    ]
  },

  sections: [
    /* ───────────── 1. WARM-UP ───────────── */
    {
      icon: '❄️',
      short: 'Warm-up',
      title: 'Guess the Holiday',
      titleEs: 'Adivina la fiesta',
      minutes: 8,
      minutes45: 6,
      teacher: {
        steps: [
          'Mientras llegan: muestra el QR (portada → *Share with QR*). Todos abren la clase.',
          'Pregunta abierta: cada persona dice UNA palabra sobre diciembre y por qué. Repite la palabra con entusiasmo; si hay error, haz recast.',
          'Emoji game: en grupo dicen en voz alta qué fiesta es ANTES de tocar la tarjeta. Luego tocan para comprobar.',
          'Con cada fiesta, una pregunta rápida: “Do you celebrate it?” / “Is it popular in your country?”'
        ],
        say: [
          'Good afternoon, everyone! Today we are going to talk about holidays and traditions.',
          'December in one word. What word comes to your mind? … Why?',
          'Look at the emojis. What holiday is it? Say it first, then tap!'
        ],
        tip: 'Ve en orden por los números: “Card number 1. What holiday is it?” En la tarjeta 7 (Maslenitsa), invita a la persona de Rusia a explicarla: “Can you tell us about it?” Si nadie conoce una fiesta (Hanukkah, Lunar New Year), pregunta primero: “Does anyone know this holiday?” y si nadie sabe, da una frase corta y sigue.',
        short: 'Haz solo 5 tarjetas.'
      },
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
      minutes45: 8,
      teacher: {
        steps: [
          'Escuchar y repetir (3 min): pasa las tarjetas con ›; cada palabra suena sola. Todos repiten en coro. Marca el acento: CEL-e-brate, tra-DI-tion, DEC-o-rate, MID-night, res-o-LU-tion.',
          'Parejas (4 min): activan *🙈 Quiz me* (solo se ve el emoji). A dice la palabra, B toca para comprobar. Cambian.',
          'Quick quiz (3 min): resuelven las 5 preguntas en parejas. Pregunta: “Who got 5 out of 5?”'
        ],
        say: [
          'Listen and repeat: celebrate… celebrate!',
          'Work with a partner. Look at the emoji. What’s the word?',
          'Now the quiz. Do it together!'
        ],
        tip: 'Personaliza rápido con algunas palabras: “Do you make a wish at midnight?” “Who decorates the house in your family?”',
        short: 'Salta *Quiz me* y haz directo el quiz.'
      },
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

    /* ───────────── 3. MODEL DIALOGUE ───────────── */
    {
      icon: '💬',
      short: 'Dialogue',
      title: 'Ana & Kevin',
      titleEs: 'Ana y Kevin',
      minutes: 7,
      minutes45: 4,
      teacher: {
        steps: [
          'Toca *▶ Listen* para que escuchen el diálogo completo (1 min). O léelo tú con un voluntario.',
          'Parejas: A = Kevin, B = Ana. Leen y luego cambian de rol (2 min).',
          'Toca *✏️ Make it yours*: las palabras amarillas se vuelven espacios con una pista. Repiten la conversación con SU información real (3 min).',
          'Una pareja voluntaria la presenta al grupo (1 min).'
        ],
        say: [
          'Let’s listen to Ana and Kevin.',
          'Now read with a partner. Then switch roles.',
          'Now make it yours! Change the yellow words. Use your real information.'
        ],
        tip: 'Fíjate en *usually* + verbo: “We usually celebrate…”. Si dicen “We are celebrate…”, haz recast: “Oh, you celebrate on the 24th? Nice!”',
        short: 'Escuchan una vez y pasan directo a *Make it yours*.'
      },
      activities: [
        {
          type: 'dialogue',
          instructions: {
            en: '1) Listen. 2) Read with a partner. 3) Tap “Make it yours” and change the yellow words with YOUR information.',
            es: '1) Escucha. 2) Lee con un compañero. 3) Toca “Make it yours” y cambia las palabras amarillas por TU información.'
          },
          speakers: {
            Kevin: { emoji: '👨🏻', pitch: 0.8 },
            Ana: { emoji: '👩🏽', pitch: 1.2 }
          },
          lines: [
            { who: 'Kevin', text: 'Hi, Ana! What do you usually do for the holidays?', es: '¡Hola, Ana! ¿Qué haces normalmente en las fiestas?' },
            { who: 'Ana', text: 'In [[Colombia|your country]], we usually celebrate on [[Christmas Eve|which day?]]. We have a big dinner with [[my whole family|who?]].', es: 'En Colombia normalmente celebramos en Nochebuena. Tenemos una gran cena con toda mi familia.' },
            { who: 'Kevin', text: 'That sounds nice! What do you eat?', es: '¡Qué bonito! ¿Qué comen?' },
            { who: 'Ana', text: 'We eat [[natilla and buñuelos|typical food]]. They’re typical dishes. What about you, Kevin?', es: 'Comemos natilla y buñuelos. Son platos típicos. ¿Y tú, Kevin?' },
            { who: 'Kevin', text: 'I’m from [[Cuba|your country]]. On Christmas Eve, we eat [[roast pork, rice, and black beans|typical food]].', es: 'Soy de Cuba. En Nochebuena comemos lechón asado, arroz y frijoles negros.' },
            { who: 'Ana', text: 'Yum! Do you open gifts on Christmas Eve?', es: '¡Qué rico! ¿Abren los regalos en Nochebuena?' },
            { who: 'Kevin', text: 'No, we open gifts on [[the morning of December 25|when?]]. And you?', es: 'No, abrimos los regalos la mañana del 25 de diciembre. ¿Y tú?' },
            { who: 'Ana', text: 'We open them at [[midnight|when?]]! Then we [[dance until 3 a.m.|what do you do?]]', es: '¡Nosotros los abrimos a medianoche! Después bailamos hasta las 3 a.m.' },
            { who: 'Kevin', text: 'Wow! That’s a long night!', es: '¡Guau! ¡Qué noche tan larga!' },
            { who: 'Ana', text: 'It’s my favorite tradition. Happy holidays, Kevin!', es: 'Es mi tradición favorita. ¡Felices fiestas, Kevin!' },
            { who: 'Kevin', text: 'Happy holidays, Ana!', es: '¡Felices fiestas, Ana!' }
          ],
          phrases: [
            { en: 'What do you usually do for the holidays?', es: '¿Qué haces normalmente en las fiestas?' },
            { en: 'What about you?', es: '¿Y tú?' },
            { en: 'And you?', es: '¿Y tú?' },
            { en: 'That sounds nice!', es: '¡Qué bonito!' },
            { en: 'Yum!', es: '¡Qué rico!' },
            { en: 'Happy holidays!', es: '¡Felices fiestas!' }
          ]
        }
      ]
    },

    /* ───────────── 4. TALK TIME ───────────── */
    {
      icon: '🃏',
      short: 'Talk time',
      title: 'Holiday Question Cards',
      titleEs: 'Tarjetas de preguntas',
      minutes: 15,
      minutes45: 12,
      teacher: {
        steps: [
          'Forma parejas (o un trío). A toca *Draw a card* y pregunta; B responde; A hace UNA pregunta de seguimiento (botones de abajo). Luego cambian.',
          'Empiezan con 🟢 Easy. Quien quiera más reto cambia a 🟡 Challenge.',
          'A mitad del bloque (~7 min) di “Change partners!” para que hablen con otra persona.',
          'Tú circulas: escucha, anima y ANOTA errores frecuentes en el bloque 6 (Wrap-up → *Tus notas*). No interrumpas.'
        ],
        say: [
          'Work in pairs. Person A, draw a card and ask. Person B, answer. Then ask a follow-up question: Why? Who with?',
          'Time to change partners!',
          'Can you tell me more?'
        ],
        tip: 'Si una pareja termina rápido: “Ask TWO follow-up questions for each card.” Si alguien responde con una sola palabra, pide la frase completa con un frame: “In my country, we usually…”',
        short: '12 minutos, sin cambio de parejas.'
      },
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
    },

    /* ───────────── 5. GAME ───────────── */
    {
      icon: '🎲',
      short: 'Bingo',
      title: 'Holiday Bingo',
      titleEs: 'Bingo de las fiestas',
      minutes: 12,
      minutes45: 8,
      teacher: {
        steps: [
          'Modela con alguien: “Do you like holiday music?” → “Yes, I do!” → tocas el cuadro y escribes su nombre. Luego una pregunta más: “What songs?”',
          'Todos se levantan y se mueven. Preguntas COMPLETAS en inglés; no se vale mostrar el celular.',
          'Regla: el mismo nombre máximo 2 veces (la app avisa). 3 en línea = BINGO, y siguen hasta llenar el cartón.',
          'Cierre (2 min): “Who eats 12 grapes at midnight?” — 2 o 3 personas cuentan algo interesante.',
          '*Backup:* si están cansados de moverse o son 4 o menos, usen *Would you rather* en grupo: cada uno elige y explica con “I’d rather ___ because ___.”'
        ],
        say: [
          'Stand up! Walk around and ask your classmates. Use complete questions: “Do you…?”, “Have you ever…?”',
          'When someone says “Yes!”, write their name and ask one more question.',
          'Who has a BINGO?'
        ],
        tip: '“Have you ever seen snow?” es presente perfecto: no lo expliques; solo modela la respuesta “Yes, I have / No, I haven’t.”',
        short: 'Bingo de 6–8 minutos; omite *Would you rather*.'
      },
      activities: [
        {
          type: 'bingo',
          title: 'Find someone who…',
          maxPerName: 2,
          instructions: {
            en: 'Stand up! Ask your classmates. If someone says “Yes!”, tap the square and write their name. 3 in a line = BINGO!',
            es: '¡Levántate! Pregunta a tus compañeros. Si alguien dice “Yes!”, toca el cuadro y escribe su nombre. 3 en línea = ¡BINGO!'
          },
          answers: ['Yes, I do! / No, I don’t.', 'Yes, I have! / No, I haven’t.'],
          squares: [
            { text: { en: 'eats 12 grapes at midnight', es: 'come 12 uvas a medianoche' }, ask: 'Do you eat 12 grapes at midnight?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'opens gifts on December 24', es: 'abre los regalos el 24 de diciembre' }, ask: 'Do you open gifts on December 24?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'has seen snow', es: 'ha visto la nieve' }, ask: 'Have you ever seen snow?', answer: 'Yes, I have! / No, I haven’t.' },
            { text: { en: 'likes holiday music', es: 'le gusta la música navideña' }, ask: 'Do you like holiday music?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'cooks a special dish in December', es: 'cocina un plato especial en diciembre' }, ask: 'Do you cook a special dish in December?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'celebrates Three Kings Day', es: 'celebra el Día de Reyes' }, ask: 'Do you celebrate Three Kings Day?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'watches fireworks on New Year’s Eve', es: 've fuegos artificiales en Fin de Año' }, ask: 'Do you watch fireworks on New Year’s Eve?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'has a New Year’s resolution', es: 'tiene un propósito de Año Nuevo' }, ask: 'Do you have a New Year’s resolution?', answer: 'Yes, I do! / No, I don’t.' },
            { text: { en: 'decorates a Christmas tree', es: 'decora un árbol de Navidad' }, ask: 'Do you decorate a Christmas tree?', answer: 'Yes, I do! / No, I don’t.' }
          ]
        },
        {
          type: 'wouldYouRather',
          title: 'Backup: Would you rather…?',
          instructions: { en: 'Everybody: choose one and explain why.', es: 'Todos: elige una opción y explica por qué.' },
          items: [
            { a: { emoji: '🏔️', en: 'spend the holidays in a snowy city', es: 'pasar las fiestas en una ciudad con nieve' }, b: { emoji: '🏖️', en: 'spend the holidays on a sunny beach', es: 'pasar las fiestas en una playa soleada' } },
            { a: { emoji: '🎁', en: 'get one big gift', es: 'recibir un regalo grande' }, b: { emoji: '🎁🎁🎁', en: 'get many small gifts', es: 'recibir muchos regalos pequeños' } },
            { a: { emoji: '🧑‍🍳', en: 'cook the holiday dinner', es: 'cocinar la cena de fiestas' }, b: { emoji: '🧽', en: 'wash all the dishes', es: 'lavar todos los platos' } },
            { a: { emoji: '🎉', en: 'go to a big party', es: 'ir a una fiesta grande' }, b: { emoji: '🕯️', en: 'have a quiet dinner at home', es: 'tener una cena tranquila en casa' } },
            { a: { emoji: '🎤', en: 'sing karaoke', es: 'cantar karaoke' }, b: { emoji: '💃', en: 'dance all night', es: 'bailar toda la noche' } },
            { a: { emoji: '🫔', en: 'eat only tamales for a week', es: 'comer solo tamales por una semana' }, b: { emoji: '🦃', en: 'eat only turkey for a week', es: 'comer solo pavo por una semana' } }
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
      minutes45: 7,
      teacher: {
        steps: [
          'Share-out (3 min): cada persona cuenta un dato de su compañero/a. Cuida la -s: “She *celebrates*…”, “He *eats*…”.',
          'Error clinic (2–3 min): lee 2 o 3 frases con errores que anotaste (sin decir de quién). El grupo las corrige.',
          'One new word (1 min): cada uno dice una palabra nueva. Pueden tocarlas para escucharlas.',
          'Feedback (1 min): levantan la mano por su actividad favorita y por el nivel. Tú cuentas con + / −. Al final toca *📋 Copiar resumen* y guárdalo para planear la próxima clase.'
        ],
        say: [
          'Tell us one interesting thing about your partner.',
          'Listen to this sentence. Is it correct? How can we fix it?',
          'Which activity did you like the most? Raise your hand!',
          'Thank you, everyone! Happy holidays!'
        ],
        short: 'Share-out de 2 min y error clinic con 2 frases.'
      },
      activities: [
        {
          type: 'prompt',
          title: '1. Tell the group about your partner',
          text: { en: 'Tell the group one interesting thing about your partner.', es: 'Cuéntale al grupo algo interesante de tu compañero o compañera.' },
          frames: [
            { en: 'In ___’s country, people ___.', es: 'En el país de ___, la gente ___.' },
            { en: '___ usually *celebrates* with ___.', es: '___ normalmente celebra con ___.' },
            { en: '___’s favorite holiday is ___.', es: 'La fiesta favorita de ___ es ___.' }
          ]
        },
        {
          type: 'errorClinic',
          title: '2. Error clinic 🛠️',
          text: { en: 'Listen to the sentence. Is it correct? How can we fix it?', es: 'Escucha la frase. ¿Está bien? ¿Cómo la corregimos?' },
          slots: 3,
          examples: [
            { wrong: 'We are celebrate Christmas.', right: 'We celebrate Christmas.' },
            { wrong: 'In my country the people eats turkey.', right: 'In my country, people eat turkey.' },
            { wrong: 'We open gifts in the 24.', right: 'We open gifts on the 24th.' }
          ]
        },
        {
          type: 'wordRecap',
          title: '3. One new word',
          text: { en: 'Say one new word you learned today.', es: 'Di una palabra nueva que aprendiste hoy.' }
        },
        {
          type: 'feedback',
          title: '4. How was today?',
          text: { en: 'Which activity did you like the most? Raise your hand! ✋', es: '¿Qué actividad te gustó más? ¡Levanta la mano!' },
          levelText: { en: 'Today’s class was…', es: 'La clase de hoy fue…' }
        },
        {
          type: 'prompt',
          big: true,
          text: { en: 'Thank you! Happy holidays! See you next class! 👋', es: '¡Gracias! ¡Felices fiestas! ¡Nos vemos en la próxima clase!' }
        }
      ]
    }
  ]
});
