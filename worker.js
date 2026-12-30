export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/weather' && (request.method === 'GET' || request.method === 'HEAD')) {
      return new Response(null, { status: 410, headers: { 'Cache-Control': 'no-store' } });
    }

    if (['/404', '/404/', '/404.html', '/404/index', '/404/index.html'].includes(url.pathname)) {
      const errorPage = await env.ASSETS.fetch(new Request(new URL('/404', url), {
        method: request.method,
      }));
      return new Response(errorPage.body, { status: 404, headers: errorPage.headers });
    }

    return env.ASSETS.fetch(request);
  },
};
