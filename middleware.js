// The front page "/" is served by api/site.js (p=home), so its first HTML already lists the newest posts for Google.
// Vercel serves the static index.html for "/" before any rewrite in vercel.json, so this small step sends "/" there first.
// Every other address is untouched.
export const config = { matcher: '/' };

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.pathname !== '/') return;
  return new Response(null, { headers: { 'x-middleware-rewrite': new URL('/api/site?p=home', url).toString() } });
}
