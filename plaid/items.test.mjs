// node --test plaid/   (merge across linked banks, store remove, mock server routes on a temp store)
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { mergeItems, saveItems, loadItems, removeItem, publicItems } from './items.mjs';
const require = createRequire(import.meta.url);
const { convert } = require('../assets/plaid-convert.js');
const fixture = require('./sandbox-fixture.json');
const tmp = () => mkdtemp(join(process.env.TEST_TMP || tmpdir(), 'plaid-test-'));

test('same bank linked twice: merged pull has no duplicate transactions', () => {
  const one = convert(fixture).rows.length;
  const merged = mergeItems([fixture, fixture]);
  assert.equal(merged.length, 1);
  const ids = merged.flatMap(i => convert(i).rows.map(r => r.id));
  assert.equal(ids.length, one);
  assert.equal(new Set(ids).size, ids.length);
  // Relinked: new account + transaction IDs, same bank/account names -> still one copy.
  const relinked = JSON.parse(JSON.stringify(fixture).replace(/"(acc|tx)_/g, '"re_$1_'));
  assert.equal(mergeItems([fixture, relinked]).flatMap(i => convert(i).rows).length, one);
});

test('two different banks keep both; a transaction ID repeated across items is kept once', () => {
  const a = { institution: 'A', accounts: [{ account_id: 'a1', name: 'Chk', mask: '1', type: 'depository' }],
    added: [{ transaction_id: 't1', account_id: 'a1', date: '2026-01-01', amount: 5 }, { transaction_id: 't1', account_id: 'a1', date: '2026-01-01', amount: 5 }] };
  const b = { institution: 'B', accounts: [{ account_id: 'b1', name: 'Chk', mask: '1', type: 'depository' }],
    added: [{ transaction_id: 't1', account_id: 'b1', date: '2026-01-01', amount: 5 }, { transaction_id: 't2', account_id: 'b1', date: '2026-01-02', amount: 7 }] };
  const ids = mergeItems([a, b]).flatMap(i => convert(i).rows.map(r => r.id));
  assert.deepEqual(ids, ['t1', 't2']);
});

test('remove-from-store deletes only that item; public list has no tokens', async () => {
  const dir = await tmp(), store = join(dir, 'items.json');
  try {
    await saveItems(store, [{ itemId: 'i1', accessToken: 'x1', institution: 'A', accountCount: 2 }, { itemId: 'i2', accessToken: 'x2', institution: 'B' }]);
    assert.deepEqual(publicItems(await loadItems(store)), [{ itemId: 'i1', institution: 'A', accountCount: 2 }, { itemId: 'i2', institution: 'B', accountCount: null }]);
    assert.equal((await removeItem(store, 'i1')).itemId, 'i1');
    assert.equal(await removeItem(store, 'nope'), null);
    assert.deepEqual((await loadItems(store)).map(i => i.itemId), ['i2']);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test('mock server: link two, data merged, disconnect one', async () => {
  const dir = await tmp(), store = join(dir, 'items.json'), port = 8795 + Math.floor(Math.random() * 100);
  const srv = spawn(process.execPath, ['server.mjs'], { cwd: new URL('..', import.meta.url),
    env: { ...process.env, PLAID_MOCK: '1', PLAID_ENV: 'sandbox', PLAID_STORE: store, PORT: String(port) }, stdio: ['ignore', 'pipe', 'inherit'] });
  try {
    await new Promise(ok => srv.stdout.once('data', ok));
    const call = async (path, body) => (await fetch(`http://127.0.0.1:${port}${path}`, body ? { method: 'POST', body: JSON.stringify(body) } : {})).json();
    await call('/api/plaid/mock-link', {}); await call('/api/plaid/mock-link', {});
    const st = await call('/api/plaid/status');
    assert.equal(st.items.length, 2);
    assert.ok(!JSON.stringify(st).includes('accessToken'));
    const { items } = await call('/api/plaid/data');
    const ids = items.flatMap(i => convert(i).rows.map(r => r.id));
    assert.equal(new Set(ids).size, ids.length);
    assert.equal(ids.length, convert(fixture).rows.length);
    assert.deepEqual(await call('/api/plaid/remove', { itemId: st.items[0].itemId }), { ok: true });
    assert.deepEqual(JSON.parse(await readFile(store, 'utf8')).map(i => i.itemId), [st.items[1].itemId]);
  } finally { srv.kill(); await rm(dir, { recursive: true, force: true }); }
});
