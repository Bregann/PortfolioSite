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

Pushing to `main` deploys it, the same way as my other projects:

1. `.github/workflows/PushToDocker.yml` runs on a self-hosted runner, builds the Docker image
   (which compiles the TypeScript) and pushes it to the registry at `192.168.1.100:5000/portfoliosite:latest`.
2. On Unraid, the container comes from `unraid/portfoliosite.xml`: nginx serving the site on port 8080,
   mapped to 8090 on the host. Nginx Proxy Manager sits in front of it with the domain.

`dist/` isn't committed; the image builds it.
