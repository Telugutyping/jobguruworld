// The front page "/" is served by api/site.js (p=home), so its first HTML already lists the newest posts for Google.
// Vercel serves the static index.html for "/" before any rewrite in vercel.json, so this small step sends "/" there first.
// Every other address is untouched.
// TEST (Dec 25): only the hidden address /home-test goes to the new front page; the real "/" is unchanged.
export const config = { matcher: '/home-test' };

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.pathname !== '/home-test') return;
  return new Response(null, { headers: { 'x-middleware-rewrite': new URL('/api/site?p=home&test=1' + (url.searchParams.get('plain') ? '&plain=1' : ''), url).toString() } });
}
