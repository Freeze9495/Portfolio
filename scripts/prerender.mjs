// Écrit une page HTML par route dans dist/, plus 404.html. Échoue si un média cité n'existe pas.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { render } from '../dist-ssr/entry-server.js';
import { PATHS } from '../src/routes.js';

const template = readFileSync('dist/index.html', 'utf8');
// React place title, meta et link en tête du rendu : on les déplace dans <head>.
const HEAD_TAGS = /^(?:<title>.*?<\/title>|<(?:meta|link)\b[^>]*>)+/s;

const write = (path, file) => {
  const html = render(path);
  const head = html.match(HEAD_TAGS)?.[0];
  if (!head?.includes('<title>')) throw new Error(`Pas de <title> pour ${path}`);

  for (const [, url] of html.matchAll(/(?:src|poster|href)="(\/(?:media|images|fonts)\/[^"]+|\/[^"/?]+\.pdf)(?:\?[^"]*)?"/g)) {
    if (!existsSync(`dist${url}`)) throw new Error(`${path} cite un fichier absent : ${url}`);
  }

  mkdirSync(dirname(file), { recursive: true });
  // Fonctions de remplacement : un « $ » dans le contenu ne doit pas être interprété
  writeFileSync(file, template
    .replace('</head>', () => `${head}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html.slice(head.length)}</div>`));
};

for (const path of PATHS) write(path, path === '/' ? 'dist/index.html' : `dist${path}.html`);
write('/404', 'dist/404.html');
rmSync('dist-ssr', { recursive: true });
console.log(`${PATHS.length + 1} pages HTML générées`);
