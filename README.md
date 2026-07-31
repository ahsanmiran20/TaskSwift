# TaskSwift

A simple, clean task tracker built with React + Vite. All data is kept in local component state — nothing is persisted to a server or to storage, so refreshing the page resets the list.

## Features

- **Add a task** — type into the input and press Enter or hit the `+` button
- **Complete a task** — click the circle to toggle done/not-done
- **Delete a task** — hover a row and click the `×` that appears
- **Live count** — see how many tasks are done out of the total

## Tech

- React 18
- Vite

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
taskswift/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx     # React entry point
    ├── App.jsx      # Task list logic (add / delete / toggle)
    └── index.css    # Styles
```

## Publishing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: TaskSwift task tracker"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
