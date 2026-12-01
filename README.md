# MDC Small Talk – Clases de conversación (ESOL)

Mini sitio para celular con clases interactivas de inglés de 45 a 60 min. Los estudiantes lo abren con un QR y el profesor lo usa en modo profesor, que muestra las notas y un temporizador.

## Probar en local

```bash
python3 -m http.server 8000
# abrir http://localhost:8000
```

También funciona con doble clic en `index.html`.

## Modo profesor

Abre la clase **una vez** con `?teacher=1`, por ejemplo `lesson.html?id=holidays-traditions&teacher=1`. A partir de ahí, ese celular muestra:
- las notas de cada bloque,
- el temporizador,
- los contadores de feedback.

El botón 🧑‍🏫 de arriba muestra u oculta todo eso. Para desactivarlo, abre el link con `?teacher=0`.

## Agregar una clase nueva

1. Copia `lessons/01-holidays-traditions.js` como `lessons/NN-tema.js` y cambia `id`, `number`, `date` y el contenido. Al inicio del archivo se explican los tipos de actividad.
2. Agrega la clase a `lessons/registry.js`.
3. Revisa con `node tools/check-lessons.js`.
4. Si cambiaste CSS o JS, sube el número de versión (`?v=2` → `?v=3`) en `index.html`, `lesson.html` y `lessons/registry.js`, para que los celulares no usen la copia vieja.
5. Publica con `git add . && git commit -m "Clase NN" && git push`. GitHub Pages la sube en aproximadamente 1 minuto.

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html` | Portada: la clase de hoy y el QR |
| `lesson.html` | Reproductor de clases (`?id=...`) |
| `js/core.js` | Audio, ES, modo profesor, temporizador, QR |
| `js/activities.js` | Las actividades: flashcards, quiz, diálogo, bingo… |
| `js/lesson.js` | Arma la clase paso a paso |
| `lessons/` | Una clase por archivo + `registry.js` |
| `planning/` | Notas privadas (no se publica, está en `.gitignore`) |
