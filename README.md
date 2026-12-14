# CSE 121b: JavaScript Language coursework

[![CI](https://github.com/MarkTaylorTsai/cse121b/actions/workflows/ci.yml/badge.svg)](https://github.com/MarkTaylorTsai/cse121b/actions/workflows/ci.yml)

Mark Tsai's weekly programming tasks for BYU-Idaho **CSE 121b (JavaScript Language)**. Each page
practises one part of the language in the browser: variables and debugging, DOM manipulation,
functions and array methods, objects, and loading JSON with `fetch()`. The pages are plain HTML and
CSS with JavaScript ES modules, so there is no build step.

## Features

| Page            | Week | What it shows                                                                             |
| --------------- | ---- | ----------------------------------------------------------------------------------------- |
| `w01-task.html` | 1    | Fixing three JavaScript errors; output in the browser console                             |
| `index.html`    | 2    | Profile page filled in with DOM methods; an array shown after `push`, `shift` and `pop`   |
| `w03-task.html` | 3    | Calculator (four function styles), member discount, `filter`/`map`/`reduce`               |
| `w04-task.html` | 4    | Biography rendered from a profile object                                                  |
| `w05-task.html` | 5    | Temples loaded with `fetch()`, filterable by Utah, outside Utah, or dedicated before 1950 |

All pages share a responsive menu that collapses behind a button on small screens.

## Tech stack

- HTML5, CSS (Flexbox, Grid, media queries), JavaScript ES2022 modules with JSDoc types and `// @ts-check`
- [Vitest](https://vitest.dev/) with jsdom for unit and page tests
- [ESLint](https://eslint.org/) (flat config), [Prettier](https://prettier.io/), [HTMLHint](https://htmlhint.com/), [Stylelint](https://stylelint.io/)
- TypeScript compiler in check-only mode (`tsc --noEmit` via `jsconfig.json`)
- GitHub Actions CI

## Quick start

ES modules do not load from `file://` URLs, so serve the folder with any static server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

For the checks you need Node.js 20 or newer:

```bash
npm ci
npm run lint
npm run typecheck
npm test
```

## Environment variables

None. The W05 page reads the public course temple list at
`https://byui-cse.github.io/cse121b-ww-course/resources/temples.json`.

## Scripts

| Script                  | What it does                                            |
| ----------------------- | ------------------------------------------------------- |
| `npm run lint`          | ESLint, HTMLHint, Stylelint and a Prettier format check |
| `npm run typecheck`     | Type-check the JavaScript using its JSDoc annotations   |
| `npm test`              | Run the Vitest suite                                    |
| `npm run test:coverage` | Run the tests with a coverage report in `coverage/`     |
| `npm run format`        | Rewrite files with Prettier                             |

## Project structure

```
.
├── index.html, w01-task.html, w03-task.html, w04-task.html, w05-task.html
├── test.html               # first-week "hello" page
├── images/                 # profile photo
├── styles/main.css         # shared styles
├── scripts/
│   ├── main.js             # copyright year and menu toggle
│   ├── w01-task.js … w05-task.js
│   └── lib/                # pure logic (calculator, temple filtering) used by the pages
└── tests/                  # Vitest unit and page tests
```

## Testing

`npm test` runs:

- unit tests for the calculator and temple-filter logic in `scripts/lib/`;
- page tests that load each page's HTML into jsdom, run its script and click its buttons;
- a check that every local link, image, stylesheet and script on each page exists.

## Deployment

The repository root is the site root, so it can be served by GitHub Pages from the `main` branch.
All paths are relative, so the site also works from any other folder or host.
