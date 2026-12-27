// Daily visitor count (Dec 27, on the owner's yes). Each page sends one tiny note here after it loads.
// Kept: the page address, the visitor's state/city from Vercel's own location headers, phone or computer,
// and the site they came from. Not kept: names, phone numbers, emails or the IP address. The database
// function jg_log_view turns the IP + browser into a one-day code (changes every day) only to count unique visitors.
// The numbers can't be read with the public key; only the owner sees them, in her daily summary.
const IN_STATES = { AN: 'Andaman and Nicobar', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh', AS: 'Assam', BR: 'Bihar',
  CH: 'Chandigarh', CT: 'Chhattisgarh', CG: 'Chhattisgarh', DH: 'Dadra Nagar Haveli and Daman Diu', DN: 'Dadra Nagar Haveli and Daman Diu',
  DD: 'Dadra Nagar Haveli and Daman Diu', DL: 'Delhi', GA: 'Goa', GJ: 'Gujarat', HP: 'Himachal Pradesh', HR: 'Haryana', JH: 'Jharkhand',
  JK: 'Jammu and Kashmir', KA: 'Karnataka', KL: 'Kerala', LA: 'Ladakh', LD: 'Lakshadweep', MH: 'Maharashtra', ML: 'Meghalaya',
  MN: 'Manipur', MP: 'Madhya Pradesh', MZ: 'Mizoram', NL: 'Nagaland', OR: 'Odisha', OD: 'Odisha', PB: 'Punjab', PY: 'Puducherry',
  RJ: 'Rajasthan', SK: 'Sikkim', TG: 'Telangana', TS: 'Telangana', TN: 'Tamil Nadu', TR: 'Tripura', UP: 'Uttar Pradesh',
  UT: 'Uttarakhand', UK: 'Uttarakhand', WB: 'West Bengal' };
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|monitor|uptime|curl|wget|python|axios|node-fetch/i;
const dec = v => { try { return decodeURIComponent(String(v || '')); } catch (e) { return String(v || ''); } };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).end(); return; }
  try {
    const ua = String(req.headers['user-agent'] || '');
    let b = req.body;
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
    b = b && typeof b === 'object' ? b : {};
    const path = String(b.p || '').slice(0, 200);
    if (!ua || BOT.test(ua) || !path.startsWith('/') || /^\/(approve-jobs|post-a-job|api\/)/.test(path)) { res.status(204).end(); return; }
    const country = String(req.headers['x-vercel-ip-country'] || '').slice(0, 4);
    const reg = String(req.headers['x-vercel-ip-country-region'] || '').toUpperCase().slice(0, 6);
    const state = country === 'IN' ? (IN_STATES[reg] || reg) : (reg ? country + '-' + reg : country);
    const city = dec(req.headers['x-vercel-ip-city']).slice(0, 80);
    const ip = String(req.headers['x-real-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0]).trim();
    const device = /ipad|tablet/i.test(ua) ? 'tablet' : /mobi|android|iphone/i.test(ua) ? 'phone' : 'computer';
    const ref = String(b.r || '').toLowerCase().replace(/^www\./, '').slice(0, 100);
    const url = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
    const key = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
    if (url && key) {
      await fetch(`${url}/rest/v1/rpc/jg_log_view`, {
        method: 'POST',
        headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_path: path, p_country: country, p_state: state, p_city: city, p_device: device,
          p_ref: ref === 'jobguruworld.com' ? '' : ref, p_ip: ip, p_ua: ua.slice(0, 300) }),
      });
    }
  } catch (e) { /* a missed count must never break a page */ }
  res.status(204).end();
}
