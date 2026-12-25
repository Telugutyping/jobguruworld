// The front page "/" is served by api/site.js (p=home), so its first HTML already lists the newest posts for Google.
// Vercel serves the static index.html for "/" before any rewrite in vercel.json, so this small step sends "/" there first.
// Every other address is untouched. Switched live Dec 25 on the owner's yes (backup branch: backup-before-home-switch).
export const config = { matcher: '/' };

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.pathname !== '/') return;
  const dest = new URL('/api/site?p=home', url);
  if (url.searchParams.get('sharetest') === '1') dest.searchParams.set('sharetest', '1'); // test address keeps its flag (25 Dec 2026)
  return new Response(null, { headers: { 'x-middleware-rewrite': dest.toString() } });
}
