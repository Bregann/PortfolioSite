# Portfolio

My portfolio site: a single static page listing my projects, what they are, the technology behind them and links to each one.

Plain HTML and CSS, with the projects rendered from TypeScript. No framework.

## Editing projects

All project content is in [`src/projects.ts`](src/projects.ts). Copy an entry, fill it in, then rebuild.
Screenshots go in `assets/screenshots/` (16:10 works best). Projects with a screenshot are shown large at the top; the rest are listed under "More projects".

## Building and running

```bash
npm install
npm run build    # compiles src/*.ts into dist/
npm run serve    # serves the site on http://localhost:4173
```

`npm run watch` recompiles as you edit.

## Deploying

The compiled `dist/` folder is committed, so the repo can be served as-is by any static host.
After editing anything in `src/`, run `npm run build` and commit the updated `dist/` along with it.
