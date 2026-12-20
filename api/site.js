// Pages that Google, WhatsApp and readers can open directly, as complete HTML:
//   /job/62  /te/job/62  /hi/job/62   one article (English, Telugu, Hindi)
//   /latest                           list of everything open now
//   /sitemap.xml                      address list for search engines
// The same article is shown to people and to search engines. Nothing is written to the database here.
import { PAGES, FOOT } from './pages.js';
const SITE = 'https://www.jobguruworld.com';
const LANGS = ['en', 'te', 'hi'];
const KIND = {
  job: { name: 'Jobs', te: 'ఉద్యోగాలు' },
  admit: { name: 'Hall Tickets', te: 'హాల్ టికెట్లు' },
  result: { name: 'Results', te: 'ఫలితాలు' },
  admission: { name: 'Admissions', te: 'ప్రవేశాలు' },
  scholarship: { name: 'Scholarships', te: 'స్కాలర్‌షిప్‌లు' },
  guide: { name: 'How to Prepare', te: 'ఎలా ప్రిపేర్ అవ్వాలి?' },
};

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const pathOf = (id, l) => (l === 'en' ? '' : '/' + l) + '/job/' + id;
const titleOf = (r, l) => (l === 'te' && r.title_te) || (l === 'hi' && r.details_json?.title_hi) || r.title_en || 'JobGuruWorld';

// "23 Dec 2026" or "2026-12-23" -> "2026-12-23"
export function iso(d) {
  const s = String(d || '').trim();
  if (/^\d{4}-\d\d-\d\d$/.test(s)) return s;
  const m = s.match(/^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})$/);
  if (!m) return '';
  const n = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(m[2].toLowerCase()) + 1;
  return n ? `${m[3]}-${String(n).padStart(2, '0')}-${m[1].padStart(2, '0')}` : '';
}
const over = d => { const i = iso(d); return !!i && Date.parse(i + 'T23:59:59+05:30') < Date.now(); };
// same rule as the site: closed after the last date, hall tickets also after the exam day
// A post marked hide_from_lists keeps its page but is left out of /latest and the sitemap
const shown = r => r.hide !== 'true';
export const isClosed = r => over(r.last_date) || (r.category === 'admit' && over(r.exam_date ?? r.details_json?.exam_date));

async function rows(query) {
  const url = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('missing settings');
  const r = await fetch(`${url}/rest/v1/updates?${query}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  if (!r.ok) throw new Error('database ' + r.status);
  return r.json();
}
const LIST = 'select=id,category,title_en,title_te,organization,last_date,vacancies,created_at,title_hi:details_json->>title_hi,exam_date:details_json->>exam_date,notice_date:details_json->>notice_date,article_url:details_json->>article_url,hide:details_json->>hide_from_lists&order=created_at.desc&limit=1000';

const textOf = html => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// shorten at the last full sentence that fits; if none fits well, at a word, with …
const cut = (s, n) => { if (s.length <= n) return s; const h = s.slice(0, n), e = Math.max(h.lastIndexOf('. '), h.lastIndexOf('। '), h.endsWith('.') ? n - 1 : -1); return e >= n * 0.4 ? h.slice(0, e + 1) : h.replace(/\s+\S*$/, '') + '…'; };

const MENU = '<a href="/jobs">Jobs</a><a href="/admit-cards">Admit Cards</a><a href="/results">Results</a><a href="/admissions">Admissions</a><a href="/how-to-prepare">How to Prepare</a><a href="/latest">Latest</a>';
const BAR_CSS = `<style>.jgbar{background:#0f172a;color:#fff;font:600 14px/1.5 system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif;padding:10px 16px;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;border-bottom:3px solid #f59e0b}.jgbar a{color:#fff;text-decoration:none;padding:6px 2px}.jgbar a.home{font-weight:800;font-size:17px;margin-right:auto}.jgbar a.wa{background:#1f7a45;border-radius:6px;padding:6px 12px}.jgbar a:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}.jgclosed{max-width:720px;margin:12px auto 0;background:#fdecea;border:2px solid #c62828;border-radius:8px;padding:10px 14px;color:#8e1c1c;font:700 15px/1.5 system-ui,"Noto Sans Telugu","Noto Sans Devanagari",sans-serif}.jgclosed a{color:#0b57d0}.jgend{max-width:720px;margin:0 auto;padding:8px 20px 32px;font:600 16px/1.7 system-ui,"Noto Sans Telugu",sans-serif}</style>`;

const CLOSED = { en: 'This job is closed. Applications closed on {d}.', hi: 'यह भर्ती बंद हो चुकी है। आवेदन की अंतिम तिथि {d} थी।', te: 'ఈ ఉద్యోగ దరఖాస్తులు ముగిశాయి. చివరి తేదీ {d}.' };
const LATEST = { en: 'See the latest jobs', hi: 'नई नौकरियाँ देखें', te: 'తాజా ఉద్యోగాలు చూడండి' };
export function jobPage(r, html, l) {
  const d = r.details_json || {};
  const title = titleOf(r, l), url = SITE + pathOf(r.id, l), closed = isClosed(r);
  const langs = r.category === 'guide' && d.article_url ? ['te'] : LANGS.filter(x => html.includes(`id="${x}"`));
  const part = (html.match(new RegExp(`<article[^>]*id="${l}"[\\s\\S]*?</article>`)) || [])[0] || html;
  const intro = (part.match(/<div class="intro[^>]*>([\s\S]*?)<\/div>/) || [])[1] || '';
  const desc = cut(textOf(intro || part.replace(/^[\s\S]*?<\/h1>/, '')), 155);
  const alt = langs.length > 1 ? langs.map(x => `<link rel="alternate" hreflang="${x}" href="${SITE}${pathOf(r.id, x)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${SITE}${pathOf(r.id, 'en')}">` : '';
  const data = [{
    '@context': 'https://schema.org', '@type': 'Article', headline: cut(title, 110), description: desc, inLanguage: langs.length > 1 ? l : 'te',
    datePublished: r.created_at, mainEntityOfPage: url, publisher: { '@type': 'Organization', name: 'JobGuruWorld', url: SITE + '/' },
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: (KIND[r.category] || KIND.job).name, item: `${SITE}/latest#${r.category}` },
      { '@type': 'ListItem', position: 3, name: cut(title, 110) }],
  }];
  const job = jobPosting(r, part, closed);
  if (job) data.push(job);

  const draft = !KIND[r.category];
  const head = `${draft ? '<meta name="robots" content="noindex,nofollow">' : ''}<title>${esc(title)} | JobGuruWorld</title>
<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${langs.includes(l) ? url : SITE + pathOf(r.id, langs[0] || 'en')}">${alt}
<meta property="og:type" content="article"><meta property="og:site_name" content="JobGuruWorld"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITE}/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
${data.map(ld).join('\n')}
${BAR_CSS}
<script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script><script defer src="/_vercel/insights/script.js"></script>
</head>`;
  const share = `https://wa.me/?text=${encodeURIComponent(title + '\n' + url)}`;
  const bar = `<nav class="jgbar" aria-label="Site"><a class="home" href="/">JobGuruWorld</a>${MENU}<a href="/?job=${r.id}">Copy / PDF</a><a class="wa" href="${esc(share)}" target="_blank" rel="noopener">WhatsApp</a></nav>`
    + (closed && r.category !== 'guide' ? `<div class="jgclosed" role="alert">${esc(CLOSED[l] || CLOSED.en).replace('{d}', esc(r.last_date || r.details_json?.exam_date || ''))} <a href="/latest">${esc(LATEST[l] || LATEST.en)}</a></div>` : '');
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, '').replace(/<\/head>/i, () => head).replace(/<body([^>]*)>/i, (m) => m + '\n' + bar);
  // show the language of this address from the start, without waiting for any script
  if (langs.length > 1) {
    out = out.replace(/<html[^>]*>/i, `<html lang="${l}">`)
      .replace(/<article([^>]*)>/g, (m, a) => { const id = (a.match(/id="(en|te|hi)"/) || [])[1]; return id ? `<article${a.replace(/\s+hidden(="")?/g, '')}${id === l ? '' : ' hidden'}>` : m; })
      .replace(/(data-l="(\w+)" aria-pressed=")(true|false)"/g, (m, a, x) => `${a}${x === l}"`)
      .replace(/show\(saved===[^;]*;/, `show("${l}");`);
  }
  return out.replace(/<\/body>/i, () => `<p class="jgend"><a href="/latest">More open jobs, hall tickets and admissions / మరిన్ని తాజా ప్రకటనలు</a></p>\n<p class="jgend" style="font-weight:400;font-size:14px"><a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy">Privacy</a> · <a href="/disclaimer">Disclaimer</a> · <a href="/terms">Terms</a></p>\n</body>`);
}

// Google's job format. Added only when the facts are complete and confirmed (details_json.job_schema),
// the notice date is known and applications are still open. One post per notice, as Google asks.
// Where a post has no confirmed facts block, a basic one is built from the post itself (title, organisation,
// state, last date); nothing is guessed: the city is left out and the posting date is the notice date or the day it was posted.
const REGION = { 'Telangana Govt': 'Telangana', 'AP Govt': 'Andhra Pradesh' };
const regionOf = r => r.details_json?.state || REGION[r.sub_category] || (/\b(Telangana|Hyderabad|Warangal|Nizamabad|Vikarabad|Narayanpet)\b/.test(`${r.title_en} ${r.organization}`) ? 'Telangana' : /\b(Andhra|Vijayawada|APSRTC|APPSC|ANGRAU)\b/.test(`${r.title_en} ${r.organization}`) ? 'Andhra Pradesh' : '');
export function jobPosting(r, part, closed) {
  const d = r.details_json || {}, end = iso(r.last_date);
  const s = (d.job_schema && d.job_schema.title && d.job_schema.locality && d.job_schema.region) ? d.job_schema
    : { title: r.title_en, region: (rg => rg === 'All India' ? '' : rg)(regionOf(r)), organization: r.organization };
  const posted = iso(d.notice_date) || String(r.created_at || '').slice(0, 10);
  if (r.category !== 'job' || closed || !s.title || !end || !/^\d{4}-\d\d-\d\d$/.test(posted) || !r.organization) return null;
  const o = {
    '@context': 'https://schema.org', '@type': 'JobPosting', title: s.title,
    description: part.replace(/<header[\s\S]*?<\/header>/, '').replace(/<(?!\/?(p|ul|ol|li|br|h2)\b)[^>]+>/gi, ' ').replace(/<(\w+)[^>]*>/g, '<$1>').replace(/\s+/g, ' ').trim(),
    datePosted: posted, validThrough: `${end}T${/^\d\d:\d\d$/.test(s.last_time || '') ? s.last_time : '23:59'}:00+05:30`,
    hiringOrganization: { '@type': 'Organization', name: s.organization || r.organization, ...(s.website ? { sameAs: s.website } : {}) },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', ...(s.locality ? { addressLocality: s.locality } : {}), ...(s.region ? { addressRegion: s.region } : {}), ...(s.postal_code ? { postalCode: s.postal_code } : {}), addressCountry: 'IN' } },
    directApply: false,
  };
  if (d.notice_no) o.identifier = { '@type': 'PropertyValue', name: r.organization, value: d.notice_no };
  if (s.employment_type) o.employmentType = s.employment_type;
  if (s.monthly_pay) o.baseSalary = { '@type': 'MonetaryAmount', currency: 'INR', value: { '@type': 'QuantitativeValue', value: s.monthly_pay, unitText: 'MONTH' } };
  return o;
}

const shell = (title, desc, url, body, robots = '') => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><link rel="icon" href="/favicon.ico" sizes="any"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta property="og:image" content="${SITE}/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="description" content="${esc(desc)}">${robots}${url ? `<link rel="canonical" href="${url}">` : ''}${BAR_CSS}<style>body{margin:0;font:400 17px/1.6 system-ui,"Noto Sans Telugu",sans-serif;color:#1c1c1c;background:#fff}main{max-width:760px;margin:0 auto;padding:20px}h1{font-size:28px;line-height:1.25}h2{font-size:21px;margin:32px 0 8px;color:#b3122e}ul{list-style:none;margin:0;padding:0}li{padding:14px 0;border-bottom:1px solid #e3e1dc}li a{color:#14336e;font-weight:700;text-decoration:none}li a:hover{text-decoration:underline}li span{display:block;color:#5b5f66;font-size:15px}li .d{color:#b3122e;font-weight:600}ul.pl li{padding:8px 0}.jgfoot{max-width:760px;margin:24px auto 0;padding:16px 20px 32px;border-top:1px solid #e3e1dc;display:flex;flex-wrap:wrap;gap:8px 18px;font-size:15px}.jgfoot a{color:#14336e}</style><script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};</script><script defer src="/_vercel/insights/script.js"></script></head><body><nav class="jgbar" aria-label="Site"><a class="home" href="/">JobGuruWorld</a>${MENU}</nav><main>${body}</main>${FOOT}</body></html>`;

export function latestPage(list) {
  const open = list.filter(r => shown(r) && !isClosed(r));
  const groups = Object.keys(KIND).map(k => [k, open.filter(r => r.category === k)]).filter(([, a]) => a.length);
  const li = r => `<li><a href="${r.article_url ? '/te' : ''}/job/${r.id}">${esc(r.title_en)}</a>${r.title_te ? `<span lang="te"><a href="/te/job/${r.id}">${esc(r.title_te)}</a></span>` : ''}${r.title_hi && !r.article_url ? `<span lang="hi"><a href="/hi/job/${r.id}">${esc(r.title_hi)}</a></span>` : ''}${r.last_date ? `<span class="d">Last date: ${esc(r.last_date)}</span>` : ''}</li>`;
  return shell('Latest Government Jobs, Hall Tickets and Admissions | JobGuruWorld', 'Government jobs, hall tickets, admissions and preparation guides open now, in English, Telugu and Hindi, with last dates and official links.', SITE + '/latest',
    `<h1>Latest government jobs, hall tickets and admissions</h1>${groups.map(([k, a]) => `<h2 id="${k}">${KIND[k].name} / ${KIND[k].te}</h2><ul>${a.map(li).join('')}</ul>`).join('')}`);
}

export function sitemap(list) {
  const u = (loc, mod) => `<url><loc>${loc}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ''}</url>`;
  const open = list.filter(r => KIND[r.category] && shown(r) && !isClosed(r)); // drafts (category "preview") are never listed
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${u(SITE + '/')}${u(SITE + '/latest', open[0]?.created_at)}${['jobs', 'admissions', 'admit-cards', 'results', 'how-to-prepare', 'about', 'contact', 'privacy', 'disclaimer', 'terms'].map(n => u(SITE + '/' + n)).join('')}${open.flatMap(r => (r.article_url ? ['en'] : LANGS).map(l => u(SITE + pathOf(r.id, r.article_url ? 'te' : l), r.created_at))).join('')}</urlset>`;
}

export default async function handler(req, res) {
  const { p, id, l } = req.query;
  const html = (code, body, age = 300) => { res.setHeader('Content-Type', 'text/html; charset=utf-8'); res.setHeader('Cache-Control', code === 200 ? `public, s-maxage=${age}, stale-while-revalidate=3600` : 'no-store'); res.status(code).send(body); };
  try {
    if (p === 'sitemap') {
      const x = sitemap(await rows(LIST));
      res.setHeader('Content-Type', 'application/xml; charset=utf-8'); res.setHeader('Cache-Control', 'public, s-maxage=600');
      return res.status(200).send(x);
    }
    if (p === 'latest') return html(200, latestPage(await rows(LIST)));
    if (p === 'page') { const g = PAGES[req.query.name]; if (g) return html(200, shell(g.title, g.desc, SITE + '/' + req.query.name, g.body), 3600); }
    const lang = LANGS.includes(l) ? l : 'en';
    const r = /^\d{1,9}$/.test(String(id || '')) ? (await rows(`select=*&id=eq.${id}`))[0] : null;
    let art = r?.details_json?.article_html || '';
    if (r && !art && /^\/guides\/[\w-]+\.html$/.test(r.details_json?.article_url || '')) {
      const g = await fetch(SITE + r.details_json.article_url); if (g.ok) art = await g.text();
    }
    if (!art) return html(404, shell('Page not found | JobGuruWorld', '', '', '<h1>This page is not available</h1><p>The notice may have been removed. <a href="/latest">See what is open now</a>.</p>', '<meta name="robots" content="noindex">'));
    return html(200, jobPage(r, art, lang), KIND[r.category] ? 300 : 1);
  } catch (e) {
    console.error(e);
    return html(503, shell('Please try again | JobGuruWorld', '', '', '<h1>The page did not load</h1><p>Please try again in a minute, or <a href="/">open the home page</a>.</p>', '<meta name="robots" content="noindex">'));
  }
}
