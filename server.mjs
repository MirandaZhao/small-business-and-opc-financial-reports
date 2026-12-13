// Local server for Youshu + Plaid. Serves the static app and a small Plaid API.
// Plaid secrets and access tokens stay on this computer; the browser never sees them.
//   node server.mjs            -> http://127.0.0.1:8766
// Without PLAID_CLIENT_ID/PLAID_SECRET (or with PLAID_MOCK=1) it serves plaid/sandbox-fixture.json.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

try { process.loadEnvFile(); } catch {}
const ROOT = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT || 8766);
const ENV = process.env.PLAID_ENV || 'sandbox';
const BASE = { sandbox: 'https://sandbox.plaid.com', production: 'https://production.plaid.com' }[ENV];
const MOCK = process.env.PLAID_MOCK === '1' || !(process.env.PLAID_CLIENT_ID && process.env.PLAID_SECRET);
const STORE = join(ROOT, '.plaid', 'items.json');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.csv': 'text/csv; charset=utf-8',
  '.wasm': 'application/wasm', '.md': 'text/markdown; charset=utf-8', '.mp4': 'video/mp4' };
if (!BASE) throw Error('PLAID_ENV must be sandbox or production');

async function plaid(path, body) {
  const res = await fetch(BASE + path, { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ client_id: process.env.PLAID_CLIENT_ID, secret: process.env.PLAID_SECRET, ...body }) });
  const data = await res.json();
  if (!res.ok) throw Error(data.error_message || data.error_code || 'Plaid error ' + res.status);
  return data;
}
const loadItems = async () => { try { return JSON.parse(await readFile(STORE, 'utf8')); } catch { return []; } };
const saveItems = async items => { await mkdir(join(ROOT, '.plaid'), { recursive: true }); await writeFile(STORE, JSON.stringify(items, null, 2), { mode: 0o600 }); };

// Same flow as wealth's sync: /accounts/get for accounts, then page through /transactions/sync.
async function pullItem(item) {
  const { accounts } = await plaid('/accounts/get', { access_token: item.accessToken });
  const added = [], modified = [], removed = [];
  let cursor, hasMore = true;
  while (hasMore) {
    const d = await plaid('/transactions/sync', { access_token: item.accessToken, cursor, count: 500 });
    added.push(...d.added); modified.push(...d.modified); removed.push(...d.removed);
    cursor = d.next_cursor; hasMore = d.has_more;
  }
  return { institution: item.institution, accounts, added, modified, removed };
}

const api = {
  'GET /api/plaid/status': async () => ({ mock: MOCK, env: ENV, linked: MOCK || (await loadItems()).length > 0 }),
  'POST /api/plaid/link-token': async () => {
    if (MOCK) throw Error('Plaid keys are not set (mock mode).');
    const d = await plaid('/link/token/create', { user: { client_user_id: 'youshu-local-user' }, client_name: 'Youshu',
      products: ['transactions'], transactions: { days_requested: 730 }, country_codes: ['US'], language: 'en' });
    return { link_token: d.link_token };
  },
  'POST /api/plaid/exchange': async body => {
    if (MOCK) throw Error('Plaid keys are not set (mock mode).');
    const d = await plaid('/item/public_token/exchange', { public_token: body.public_token });
    const items = (await loadItems()).filter(i => i.itemId !== d.item_id);
    items.push({ itemId: d.item_id, accessToken: d.access_token, institution: body.institution || '' });
    await saveItems(items);
    return { ok: true };
  },
  // Returns one Plaid-shaped payload per linked bank; the browser converts it to the ledger CSV.
  'GET /api/plaid/data': async () => {
    if (MOCK) return { mock: true, items: [JSON.parse(await readFile(join(ROOT, 'plaid', 'sandbox-fixture.json'), 'utf8'))] };
    return { mock: false, items: await Promise.all((await loadItems()).map(pullItem)) };
  }
};

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const handler = api[req.method + ' ' + url.pathname];
  if (handler) {
    try {
      let body = {};
      if (req.method === 'POST') { let raw = ''; for await (const c of req) raw += c; body = raw ? JSON.parse(raw) : {}; }
      const result = JSON.stringify(await handler(body));
      res.writeHead(200, { 'Content-Type': 'application/json' }).end(result);
    } catch (e) { if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'application/json' }).end(JSON.stringify({ error: e.message })); }
    return;
  }
  const rel = normalize(decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname)).replace(/^([/\\])+/, '');
  if (rel.startsWith('..') || /^(\.|server\.mjs)/.test(rel) || rel.includes('/.')) { res.writeHead(404).end(); return; }
  let file;
  try { file = await readFile(join(ROOT, rel)); } catch { res.writeHead(404).end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': TYPES[extname(rel)] || 'application/octet-stream' }).end(file);
}).listen(PORT, '127.0.0.1', () => console.log(`Youshu on http://127.0.0.1:${PORT}  (Plaid ${MOCK ? 'MOCK data' : ENV})`));
