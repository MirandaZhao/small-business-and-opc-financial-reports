/* Plaid -> Youshu converter. Turns Plaid /accounts/get + /transactions/sync data
   into the app's own cash-ledger CSV (templates/cash-template.csv), so Plaid data
   goes through the same review and import path as any other statement. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.YoushuPlaidConvert = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const HEADER = ['日期', '账户', '交易对方', '分类', '收入', '支出', '余额', '活动类型', '流水号'];
  // Plaid personal_finance_category -> the app's own Chinese category names (the ones its
  // examples use), so reports stay in one language and its fixed/flexible rule works:
  // own-report-cash.js treats names matching 订阅|API|模型|软件|广告|推广|协作|外包|餐饮|购物|采购|工具
  // as flexible and everything else (rent, utilities, fees, tax...) as fixed.
  const MERCHANT = [
    [/openai|anthropic|amazon web services|\baws\b|google cloud|\bgcp\b|azure|vercel|digitalocean|heroku|cloudflare|replicate/i, '模型与云服务'],
    [/adobe|figma|notion|slack|github|atlassian|canva|dropbox|zoom|microsoft|google workspace|intuit|quickbooks|shopify/i, '软件订阅'],
    [/wework|regus|industrious|coworking/i, '场地与办公']
  ];
  const DETAILED = {
    INCOME_WAGES: '税后工资', INCOME_DIVIDENDS: '现金分红', INCOME_INTEREST_EARNED: '存款利息',
    LOAN_PAYMENTS_CREDIT_CARD_PAYMENT: '偿还借款本金', BANK_FEES_INTEREST_CHARGE: '借款利息',
    GOVERNMENT_AND_NON_PROFIT_TAX_PAYMENT: '税费', RENT_AND_UTILITIES_RENT: '场地与办公',
    GENERAL_SERVICES_ACCOUNTING_AND_FINANCIAL_PLANNING: '协作服务', GENERAL_SERVICES_CONSULTING_AND_LEGAL: '协作服务',
    GENERAL_MERCHANDISE_ELECTRONICS: '工作设备购置'
  };
  const PRIMARY = {
    INCOME: '已交付服务', TRANSFER_IN: '其他', TRANSFER_OUT: '其他', LOAN_PAYMENTS: '偿还借款本金',
    BANK_FEES: '交易费用', ENTERTAINMENT: '休闲学习', FOOD_AND_DRINK: '日常餐饮', GENERAL_MERCHANDISE: '生活用品',
    HOME_IMPROVEMENT: '住房支出', GENERAL_SERVICES: '协作服务', GOVERNMENT_AND_NON_PROFIT: '税费',
    TRANSPORTATION: '通勤交通', RENT_AND_UTILITIES: '物业水电'
  };
  // English labels for the language switch (pushed into the UI dictionary by plaid-connect.js);
  // the wording follows the app's own example translations (en-examples.js).
  const ENGLISH = {
    模型与云服务: 'Model and cloud services', 软件订阅: 'Software subscriptions', 税后工资: 'Take-home pay',
    现金分红: 'Cash dividends', 存款利息: 'Deposit interest', 偿还借款本金: 'Loan principal repayment',
    借款利息: 'Loan interest', 税费: 'Taxes', 场地与办公: 'Premises and office costs', 协作服务: 'Contractors',
    工作设备购置: 'Work equipment', 已交付服务: 'Services delivered', 内部转账: 'Internal transfer',
    交易费用: 'Transaction fees', 休闲学习: 'Leisure and learning', 日常餐饮: 'Food and dining', 生活用品: 'Household supplies',
    住房支出: 'Housing', 通勤交通: 'Commuting', 物业水电: 'Property fees and utilities', 其他收入: 'Other income', 其他支出: 'Other spending'
  };
  const cents = v => Math.round(Number(v) * 100);
  const money = c => (c / 100).toFixed(2);
  // Quote when needed; neutralize spreadsheet formulas in text cells (numbers are left alone).
  const csvCell = v => {
    let s = String(v ?? '');
    if (/^[=+\-@]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };

  // The bank's own account name, without Plaid's sandbox prefix ("Plaid Checking" -> "Checking").
  function accountLabel(a, institution) {
    const name = String(a.name || a.official_name || 'Account').replace(/\bPlaid\b\s*/gi, '').trim() || 'Account';
    return [institution, name, a.mask ? '****' + a.mask : ''].filter(Boolean).join(' ');
  }
  function category(tx, own) {
    const pfc = tx.personal_finance_category || {}, out = Number(tx.amount) > 0;
    if (own && (pfc.primary === 'TRANSFER_IN' || pfc.primary === 'TRANSFER_OUT')) return '内部转账';
    const who = [tx.merchant_name, tx.counterparties?.[0]?.name, tx.name].filter(Boolean).join(' ');
    if (out && pfc.primary !== 'TRANSFER_OUT' && pfc.primary !== 'LOAN_PAYMENTS') {
      const hit = MERCHANT.find(([re]) => re.test(who));
      if (hit) return hit[1];
    }
    return DETAILED[pfc.detailed] || PRIMARY[pfc.primary] || (out ? '其他支出' : '其他收入');
  }
  // Transfers between the user's own linked accounts are not business receipts/payments.
  const ownTransfer = (tx, ownAccountIds) => {
    const p = tx.personal_finance_category?.primary;
    return (p === 'TRANSFER_IN' || p === 'TRANSFER_OUT') && ownAccountIds.size > 1;
  };
  function activity(tx, ownAccountIds) { return ownTransfer(tx, ownAccountIds) ? '内部转账' : '经营'; }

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
        category: category(tx, ownTransfer(tx, ownIds)),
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
  return Object.freeze({ convert, HEADER, ENGLISH, accountLabel });
});
