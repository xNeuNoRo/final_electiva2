import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolveRequest } from './router.js';

const routes = new Map([
  ['/', {
    type: 'text/html; charset=utf-8',
    body: readFileSync(new URL('../public/index.html', import.meta.url)),
  }],
  ['/styles.css', {
    type: 'text/css; charset=utf-8',
    body: readFileSync(new URL('../public/styles.css', import.meta.url)),
  }],
  ['/health', {
    type: 'application/json; charset=utf-8',
    body: JSON.stringify({ status: 'ok' }),
  }],
]);

export function createApp() {
  return createServer((request, response) => {
    const result = resolveRequest(request.method, request.url, routes);
    response.writeHead(result.status, result.headers);
    response.end(result.body);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 3000);
  createApp().listen(port, '0.0.0.0', () => {
    console.log(`Servidor disponible en el puerto ${port}`);
  });
}
