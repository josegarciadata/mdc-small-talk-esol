# MDC Small Talk – Clases de conversación (ESOL)

Clases interactivas de inglés para el club de conversación **MDC Small Talk**. Están pensadas para estudiantes ESOL de nivel medio-bajo y se usan **solo desde el celular**: los estudiantes las abren con un QR o un link.

🌐 **Sitio:** https://josegarciadata.github.io/mdc-small-talk-esol/

## Clases

| # | Fecha | Tema | Link |
|---|---|---|---|
| 1 | 2026-12-01 | 🎄 Holidays & Traditions | [Abrir](https://josegarciadata.github.io/mdc-small-talk-esol/lesson.html?id=holidays-traditions) |

## Crear una clase nueva

```bash
# 1. Crear el archivo desde la plantilla (también la agrega a registry.js)
node tools/new-lesson.js 2 food-restaurants 2026-12-08 "Food & Restaurants" "Comida y restaurantes" 🍽️

# 2. Editar lessons/02-food-restaurants.js: borra los bloques que no uses y llena el contenido

# 3. Revisar que todo esté bien
node tools/check-lessons.js

# 4. Probar en local y abrir http://localhost:8000
python3 -m http.server 8000

# 5. Publicar (GitHub Pages lo sube en ~1 minuto)
node tools/bump-version.js
git add -A && git commit -m "Clase 2: Food & Restaurants" && git push
```

Después agrega la clase a la tabla de arriba.

## Actividades disponibles

Todas tienen un ejemplo en [lessons/_template.js](lessons/_template.js).

| Tipo | Qué hace |
|---|---|
| `prompt` | Una pregunta para el grupo, con frases modelo |
| `emojiGuess` | Tarjetas numeradas de emojis: adivinar y tocar para ver la respuesta |
| `flashcards` | Palabras con emoji, audio, ejemplo y modo "Quiz me" |
| `quiz` | Opción múltiple con respuesta inmediata |
| `dialogue` | Diálogo con audio y modo "Make it yours" |
| `questionDeck` | Mazo de preguntas al azar (🟢 Easy / 🟡 Challenge) |
| `bingo` | "Find someone who…" con nombres |
| `wouldYouRather` | Elegir A o B y explicar por qué |
| `wordRecap` | Repaso de todas las palabras de la clase |
| `feedback` | Votación a mano alzada al final |

## Estructura

```
index.html            Portada: la clase más reciente + botón de QR
lesson.html           Reproductor de clases (lesson.html?id=...)
club.html             Presentación del club (2 diapositivas, para estudiantes y staff)
css/styles.css        Estilos (pensados para celular, con modo oscuro)
js/core.js            Audio, botón ES, QR, utilidades
js/activities.js      Las actividades de la tabla de arriba
js/lesson.js          Arma la clase paso a paso
lessons/
  registry.js         Lista de clases publicadas
  _template.js        Plantilla con un ejemplo de cada actividad
  NN-tema.js          Una clase por archivo
tools/
  new-lesson.js       Crea una clase nueva desde la plantilla
  check-lessons.js    Valida las clases, la plantilla y la versión
  bump-version.js     Sube ?v=N para que los celulares no usen copias viejas
planning/             Notas privadas: NO se publican (.gitignore)
```

No hay que instalar nada, solo Node.js para los scripts de `tools/`. El sitio es HTML, CSS y JS sin frameworks.
