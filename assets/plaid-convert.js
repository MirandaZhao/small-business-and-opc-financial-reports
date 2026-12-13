/* Plaid -> Youshu converter. Turns Plaid /accounts/get + /transactions/sync data
   into the app's own cash-ledger CSV (templates/cash-template.csv), so Plaid data
   goes through the same review and import path as any other statement. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.YoushuPlaidConvert = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const HEADER = ['日期', '账户', '交易对方', '分类', '收入', '支出', '余额', '活动类型', '流水号'];
  // Plaid personal_finance_category.primary -> readable category. Unknown ones pass through.
  const CATEGORY = {
    INCOME: 'Income', TRANSFER_IN: 'Transfer in', TRANSFER_OUT: 'Transfer out', LOAN_PAYMENTS: 'Loan payments',
    BANK_FEES: 'Bank fees', ENTERTAINMENT: 'Entertainment', FOOD_AND_DRINK: 'Food and drink',
    GENERAL_MERCHANDISE: 'General merchandise', HOME_IMPROVEMENT: 'Home improvement', MEDICAL: 'Medical',
    PERSONAL_CARE: 'Personal care', GENERAL_SERVICES: 'General services',
    GOVERNMENT_AND_NON_PROFIT: 'Government and non-profit', TRANSPORTATION: 'Transportation',
    TRAVEL: 'Travel', RENT_AND_UTILITIES: 'Rent and utilities'
  };
  const cents = v => Math.round(Number(v) * 100);
  const money = c => (c / 100).toFixed(2);
  // Quote when needed; neutralize spreadsheet formulas in text cells (numbers are left alone).
  const csvCell = v => {
    let s = String(v ?? '');
    if (/^[=+\-@]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };

  function accountLabel(a, institution) {
    return [institution, a.name || a.official_name || 'Account', a.mask ? '****' + a.mask : ''].filter(Boolean).join(' ');
  }
  function category(tx) {
    const p = tx.personal_finance_category?.primary;
    if (p) return CATEGORY[p] || p.replace(/_/g, ' ').toLowerCase().replace(/^./, c => c.toUpperCase());
    return (tx.category && tx.category[0]) || 'Uncategorized';
  }
  // Transfers between the user's own linked accounts are not business receipts/payments.
  function activity(tx, ownAccountIds) {
    const p = tx.personal_finance_category?.primary;
    const own = (p === 'TRANSFER_IN' || p === 'TRANSFER_OUT') && ownAccountIds.size > 1;
    return own ? '内部转账' : '经营';
  }

  /** data: {institution?, accounts:[Plaid Account], added:[Plaid Transaction], modified?, removed?:[{transaction_id}]}
      Returns {currency, rows, csv, skipped}. Only one currency per import (the ledger is single-currency). */
  function convert(data) {
    const accounts = new Map((data.accounts || []).map(a => [a.account_id, a]));
    const ownIds = new Set(accounts.keys());
    const removed = new Set((data.removed || []).map(r => r.transaction_id));
    const byId = new Map();
    for (const tx of [...(data.added || []), ...(data.modified || [])]) byId.set(tx.transaction_id, tx);
    const skipped = { pending: 0, removed: 0, otherCurrency: 0, unknownAccount: 0 };
    const currencies = new Set();
    for (const tx of byId.values()) currencies.add(tx.iso_currency_code || 'USD');
    const currency = currencies.has('USD') || !currencies.size ? 'USD' : [...currencies][0];
    if (currency !== 'USD' && currency !== 'CNY') throw Error('Plaid currency ' + currency + ' is not supported (USD or CNY only).');
    const rows = [];
    for (const tx of byId.values()) {
      if (removed.has(tx.transaction_id)) { skipped.removed++; continue; }
      if (tx.pending) { skipped.pending++; continue; }
      if ((tx.iso_currency_code || 'USD') !== currency) { skipped.otherCurrency++; continue; }
      const acct = accounts.get(tx.account_id);
      if (!acct) { skipped.unknownAccount++; continue; }
      const c = cents(tx.amount); // Plaid: positive = money out, negative = money in
      if (!Number.isSafeInteger(c) || c === 0) continue;
      rows.push({
        date: tx.date,
        account: accountLabel(acct, data.institution),
        counterparty: tx.merchant_name || tx.counterparties?.[0]?.name || tx.name || '',
        category: category(tx),
        inflow: c < 0 ? money(-c) : '',
        outflow: c > 0 ? money(c) : '',
        balance: '',
        activity: activity(tx, ownIds),
        id: tx.transaction_id,
        accountId: tx.account_id
      });
    }
    rows.sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
    // Running balance per account, worked backwards from Plaid's current balance
    // (depository accounts only; card/loan balances mean money owed, not cash).
    const running = new Map();
    for (let i = rows.length - 1; i >= 0; i--) {
      const r = rows[i], acct = accounts.get(r.accountId);
      if (acct.type !== 'depository' || !Number.isFinite(acct.balances?.current)) continue;
      if (!running.has(r.accountId)) running.set(r.accountId, cents(acct.balances.current));
      const after = running.get(r.accountId);
      r.balance = money(after);
      running.set(r.accountId, after - cents(r.inflow || 0) + cents(r.outflow || 0));
    }
    const lines = [HEADER, ...rows.map(r => [r.date, r.account, r.counterparty, r.category, r.inflow, r.outflow, r.balance, r.activity, r.id])];
    return { currency, rows, skipped, csv: lines.map(l => l.map(csvCell).join(',')).join('\n') + '\n' };
  }
  return Object.freeze({ convert, HEADER });
});
