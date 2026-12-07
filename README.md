# Algo Learn

Step-by-step coding lessons for beginners with an isometric diagram. Vite + vanilla JS.

    npm install && npm run dev      # http://localhost:5173/#/arrays/1
    npm run build                   # static output in dist/

- Routes: `#/` (home) and `#/<topic>/<n>`. Hash routing works on any static host.
- Add a lesson: append an object to `src/lessons/arrays.js` (title, code per language, steps with `say`, `line`, `frame`). Add a new topic file and list it in `src/lessons/index.js`.
- Progress (done lessons, last opened, language, theme) is kept in `localStorage` under `algolab:*`.
