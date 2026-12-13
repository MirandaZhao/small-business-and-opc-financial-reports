// node --test plaid/convert.test.mjs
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

test('Plaid categories map onto the app\'s own Chinese categories', () => {
  const out = convert(fixture);
  const by = Object.fromEntries(out.rows.map(r => [r.counterparty, r.category]));
  assert.equal(by.WeWork, '场地与办公');
  assert.equal(by.OpenAI, '模型与云服务');
  assert.equal(by['Amazon Web Services'], '模型与云服务');
  assert.equal(by.Adobe, '软件订阅');
  assert.equal(by.Starbucks, '日常餐饮');
  assert.equal(by['Acme Corp'], '已交付服务');
  assert.equal(by['MONTHLY SERVICE FEE'], '交易费用');
  assert.equal(by['TRANSFER TO SAVINGS'], '内部转账');
  for (const r of out.rows) assert.ok(!/[A-Za-z]/.test(r.category), 'English category: ' + r.category);
  // Account names keep the bank's own name without the "Plaid" prefix.
  assert.ok(out.rows.every(r => /^First Platypus Bank (Checking|Saving) \*{4}\d{4}$/.test(r.account)));
});

test('fixed spending is not 0%: her flexible rule leaves rent and fees fixed', () => {
  // Same rule as own-report-cash.js defaultFlexCategories.
  const flexible = /订阅|API|模型|软件|广告|推广|协作|外包|餐饮|购物|采购|工具/i;
  const out = convert(fixture).rows.filter(r => r.outflow && r.category !== '内部转账');
  const fixed = out.filter(r => !flexible.test(r.category)).map(r => r.category);
  assert.ok(fixed.includes('场地与办公') && fixed.includes('交易费用'));
  assert.ok(['模型与云服务', '软件订阅', '日常餐饮'].every(c => flexible.test(c)));
});

test('detailed and merchant rules, and fallbacks', () => {
  const accounts = [{ account_id: 'a', name: 'Plaid Checking', mask: '9', type: 'depository', balances: { current: 0 } }];
  const tx = (id, amount, primary, detailed, name) => ({ transaction_id: id, account_id: 'a', date: '2026-01-0' + id.slice(1), amount, name,
    personal_finance_category: { primary, detailed } });
  const out = convert({ institution: 'Bank', accounts, added: [
    tx('t1', 1200, 'RENT_AND_UTILITIES', 'RENT_AND_UTILITIES_RENT', 'Landlord'),
    tx('t2', 80, 'RENT_AND_UTILITIES', 'RENT_AND_UTILITIES_GAS_AND_ELECTRICITY', 'PG&E'),
    tx('t3', 500, 'GOVERNMENT_AND_NON_PROFIT', 'GOVERNMENT_AND_NON_PROFIT_TAX_PAYMENT', 'IRS'),
    tx('t4', 20, 'GENERAL_SERVICES', 'GENERAL_SERVICES_OTHER', 'GITHUB INC'),
    tx('t5', 300, 'TRAVEL', 'TRAVEL_FLIGHTS', 'Delta'),
    tx('t6', -40, 'OTHER', 'OTHER_OTHER', 'Refund')] });
  assert.deepEqual(out.rows.map(r => r.category), ['场地与办公', '物业水电', '税费', '软件订阅', '其他支出', '其他收入']);
  assert.equal(out.rows[0].account, 'Bank Checking ****9');
});
