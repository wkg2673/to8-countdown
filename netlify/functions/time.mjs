// Returns the server's current time in milliseconds. Netlify serves this at /api/time
export default async () =>
  Response.json({ now: Date.now() }, { headers: { 'cache-control': 'no-store' } });

export const config = { path: '/api/time' };
