// The front page "/" is served by api/site.js (p=home), so its first HTML already lists the newest posts for Google.
// Vercel serves the static index.html for "/" before any rewrite in vercel.json, so this small step sends "/" there first.
// Switched live Dec 25 on the owner's yes (backup branch: backup-before-home-switch).
// Old shared links such as /?job=32 or /admissions?job=32 opened the whole site first and the article after it, which was slow
// from WhatsApp. They now go straight to the fast article page. The article's own "Copy / PDF" link adds copy=1 and still opens the site.
export const config = { matcher: ['/', '/jobs', '/results', '/admit-cards', '/admissions', '/how-to-prepare'] };

export default function middleware(request) {
  const url = new URL(request.url);
  const job = url.searchParams.get('job') || '';
  if (/^\d{1,9}$/.test(job) && url.searchParams.get('copy') !== '1') {
    const h = k => String(request.headers.get(k) || '').toUpperCase();
    const te = h('x-vercel-ip-country') === 'IN' && ['TG', 'TS', 'AP'].includes(h('x-vercel-ip-country-region')); // same readers who see Telugu first on the site
    return new Response(null, { headers: { 'x-middleware-rewrite': new URL(`/api/site?p=job&slug=${job}&l=${te ? 'te' : 'en'}`, url).toString() } });
  }
  if (url.pathname !== '/') return;
  const dest = new URL('/api/site?p=home', url);
  if (url.searchParams.get('sharetest') === '1') dest.searchParams.set('sharetest', '1'); // test address keeps its flag (25 Dec 2026)
  return new Response(null, { headers: { 'x-middleware-rewrite': dest.toString() } });
}
