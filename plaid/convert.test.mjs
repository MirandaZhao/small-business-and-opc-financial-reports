// node --test plaid/
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { convert } = require('../assets/plaid-convert.js');
const fixture = require('./sandbox-fixture.json');
const { parseCSV, normalize, autoMapping } = require('../assets/data-engine.js');

test('fixture converts to the app cash format and passes its own validation', () => {
  const out = convert(fixture);
  assert.equal(out.currency, 'USD');
  assert.equal(out.skipped.pending, 1);
  const rows = parseCSV(out.csv);
  const res = normalize(rows, 'cash', autoMapping(rows[0], 'cash'), { defaultAccount: 'x' });
  assert.deepEqual(res.errors, []);
  assert.equal(res.rows.length, out.rows.length);
  const inflow = res.rows.filter(r => r.activity === 'operating').reduce((s, r) => s + r.inflow, 0);
  assert.equal(Math.round(inflow * 100), 4920000);
});

test('Plaid sign: positive amount is money out; removed and pending are skipped', () => {
  const accounts = [{ account_id: 'a', name: 'Chk', mask: '1', type: 'depository', balances: { current: 100 } }];
  const out = convert({ accounts, added: [
    { transaction_id: 't1', account_id: 'a', date: '2026-01-02', amount: 10, name: 'Fee' },
    { transaction_id: 't2', account_id: 'a', date: '2026-01-01', amount: -50, name: 'Pay' },
    { transaction_id: 't3', account_id: 'a', date: '2026-01-03', amount: 5, name: 'P', pending: true },
    { transaction_id: 't4', account_id: 'a', date: '2026-01-03', amount: 5, name: 'R' }], removed: [{ transaction_id: 't4' }] });
  assert.deepEqual(out.rows.map(r => [r.id, r.inflow, r.outflow, r.balance]), [['t2', '50.00', '', '110.00'], ['t1', '', '10.00', '100.00']]);
});
