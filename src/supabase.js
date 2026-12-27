// Small read-only Supabase client (the site only reads the "updates" table).
// It replaces the full @supabase/supabase-js library, which made the page about 150 KB heavier.
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

function from(table){
  const p = new URLSearchParams(); let single = false;
  const b = {
    select(c){ p.set('select', String(c).replace(/\s+/g,'')); return b; },
    eq(c,v){ p.append(c, 'eq.'+v); return b; },
    order(c,o){ p.set('order', c+'.'+(o && o.ascending===false ? 'desc' : 'asc')); return b; },
    limit(n){ p.set('limit', String(n)); return b; },
    maybeSingle(){ single = true; return b; },
    then(ok, bad){
      return fetch(`${supabaseUrl}/rest/v1/${table}?${p.toString()}`, { headers:{ apikey:supabaseAnonKey, Authorization:'Bearer '+supabaseAnonKey, Accept:'application/json' } })
        .then(r => r.ok ? r.json().then(d => ({ data: single ? (Array.isArray(d) ? d[0]||null : d) : d, error: null }))
                        : r.text().then(t => ({ data: null, error: { message: t, status: r.status } })))
        .catch(e => ({ data: null, error: e }))
        .then(ok, bad);
    },
  };
  return b;
}

export const supabase = { from };

// Saves a visitor's "Allow notifications" choice (owner's job alerts, Dec 27 2026): the database function
// jg_push_save only stores the browser's alert address and keys; it cannot read or change anything else.
export const savePushSub = (sub, lang) =>
  fetch(`${supabaseUrl}/rest/v1/rpc/jg_push_save`, { method:'POST', headers:{ apikey:supabaseAnonKey, Authorization:'Bearer '+supabaseAnonKey, 'Content-Type':'application/json' },
    body: JSON.stringify({ sub, lang }) }).then(r => r.ok).catch(() => false);
