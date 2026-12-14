# Contributing

This repository is personal coursework for BYU-Idaho CSE 121b, so outside
contributions are not expected. If you do suggest a change:

1. Install the tools once: `npm ci` (Node 20 or newer).
2. Keep page logic in small functions; put pure logic in `scripts/lib/` and
   cover it in `tests/`.
3. Run `npm run format`, then `npm run lint`, `npm run typecheck` and `npm test`.
4. Open a pull request using the template.

There is no build step: the pages load the files in `scripts/` directly as
ES modules.
