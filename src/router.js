export function resolveRequest(method, target, routes) {
  if (method !== 'GET' && method !== 'HEAD') {
    return {
      status: 405,
      headers: { Allow: 'GET, HEAD' },
      body: undefined,
    };
  }

  const path = target.split('?')[0];
  const route = routes.get(path);

  if (!route) {
    return {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      body: method === 'HEAD' ? undefined : 'Página no encontrada',
    };
  }

  return {
    status: 200,
    headers: { 'Content-Type': route.type },
    body: method === 'HEAD' ? undefined : route.body,
  };
}
