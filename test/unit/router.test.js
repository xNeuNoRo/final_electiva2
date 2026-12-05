import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveRequest } from '../../src/router.js';

const routes = new Map([
  ['/', { type: 'text/html', body: '<h1>Hola, mundo</h1>' }],
  ['/health', { type: 'application/json', body: '{"status":"ok"}' }],
]);

test('GET resuelve la página principal', () => {
  assert.deepEqual(resolveRequest('GET', '/', routes), {
    status: 200,
    headers: { 'Content-Type': 'text/html' },
    body: '<h1>Hola, mundo</h1>',
  });
});

test('resuelve rutas con parámetros de consulta', () => {
  assert.equal(resolveRequest('GET', '/?source=ci', routes).status, 200);
});

test('HEAD devuelve los encabezados sin cuerpo', () => {
  const response = resolveRequest('HEAD', '/', routes);
  assert.equal(response.status, 200);
  assert.equal(response.headers['Content-Type'], 'text/html');
  assert.equal(response.body, undefined);
});

test('GET devuelve 404 para rutas desconocidas', () => {
  assert.deepEqual(resolveRequest('GET', '/missing', routes), {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    body: 'Página no encontrada',
  });
});

test('HEAD de ruta desconocida devuelve 404 sin cuerpo', () => {
  const response = resolveRequest('HEAD', '/missing', routes);
  assert.equal(response.status, 404);
  assert.equal(response.body, undefined);
});

test('POST devuelve 405 y los métodos permitidos', () => {
  assert.deepEqual(resolveRequest('POST', '/', routes), {
    status: 405,
    headers: { Allow: 'GET, HEAD' },
    body: undefined,
  });
});

test('resuelve el endpoint de salud', () => {
  const response = resolveRequest('GET', '/health', routes);
  assert.equal(response.status, 200);
  assert.equal(response.headers['Content-Type'], 'application/json');
  assert.deepEqual(JSON.parse(response.body), { status: 'ok' });
});
