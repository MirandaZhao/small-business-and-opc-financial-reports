/* "Connect bank (Plaid)" button. Needs the local server (node server.mjs).
   Plaid data -> YoushuPlaidConvert -> cash CSV -> the app's normal import review. */
(() => {
  'use strict';
  const EN = {
    '连接银行（Plaid）': 'Connect bank (Plaid)', '正在从 Plaid 读取…': 'Reading from Plaid…',
    'Plaid 需要本地服务：请运行 node server.mjs，然后打开 http://127.0.0.1:8766': 'Plaid needs the local server: run node server.mjs and open http://127.0.0.1:8766',
    'Plaid 暂时没有已入账的交易。': 'Plaid has no posted transactions yet.',
    '无法加载 Plaid Link。': 'Could not load Plaid Link.', 'Plaid 连接已关闭。': 'Plaid Link was closed.',
    '无法连接 Plaid，请稍后重试。': 'Could not reach Plaid. Try again later.',
    '已从 Plaid 读取，请核对下方记录后添加到账本。': 'Read from Plaid. Check the records below, then add them to your ledger.',
    '数据来自 Plaid 连接的银行，账户名称已包含在每条记录中。': 'The data comes from your bank through Plaid; each record already names its account.'
  };
  const CATEGORIES = window.YoushuPlaidConvert?.ENGLISH || {};
  (window.YoushuEnglish ||= []).push({ text: { ...EN, ...CATEGORIES } });
  const en = () => window.YoushuI18n?.language === 'en';
  const t = zh => (en() && EN[zh]) || zh;
  // A pending import survives a reload, so remember each Plaid import's currency by name.
  const plaidFiles = new WeakSet(), KEY = 'youshu.plaid.currencies';
  const currencies = (() => { try { return new Map(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { return new Map(); } })();
  const remember = (name, currency) => { currencies.set(name, currency); try { localStorage.setItem(KEY, JSON.stringify([...currencies])); } catch { /* optional */ } };
  const isPlaidName = name => /^Plaid · /.test(name || '');
  window.YoushuPlaid = { currencyFor: name => currencies.get(name) || (isPlaidName(name) ? 'USD' : undefined) };

  // The app reads files by extension. A Plaid import has no file: read its CSV as one
  // and label it "Plaid · <bank>" so no made-up filename is shown or saved.
  const files = window.YoushuFiles;
  if (files) window.YoushuFiles = Object.freeze({ ...files, read: async (file, options) => {
    if (!plaidFiles.has(file)) return files.read(file, options);
    const result = await files.read(new File([file], 'plaid.csv', { type: 'text/csv' }), options);
    result.sheets.forEach(s => { s.name = file.name; });
    return result;
  } });

  class PlaidError extends Error {}
  const json = async (path, body) => {
    let res;
    try { res = await fetch(path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}); }
    catch { throw new PlaidError('无法连接 Plaid，请稍后重试。'); }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Error(data.error || 'Plaid request failed (' + res.status + ')');
    return data;
  };
  const loadLink = () => window.Plaid ? Promise.resolve() : new Promise((ok, fail) => {
    const s = document.createElement('script'); s.src = 'https://cdn.plaid.com/link/v2/stable/link-initialize.js';
    s.onload = ok; s.onerror = () => fail(new PlaidError('无法加载 Plaid Link。')); document.head.append(s);
  });
  async function link() {
    const { link_token } = await json('/api/plaid/link-token', {});
    await loadLink();
    await new Promise((ok, fail) => window.Plaid.create({
      token: link_token,
      onSuccess: (public_token, meta) => json('/api/plaid/exchange', { public_token, institution: meta?.institution?.name || '' }).then(ok, fail),
      onExit: err => fail(err?.display_message || err?.error_message ? Error(err.display_message || err.error_message) : new PlaidError('Plaid 连接已关闭。'))
    }).open());
  }

  // One status line under each button, in her .ys-status style; no alert().
  function say(button, text, type) {
    const n = button.nextElementSibling?.classList.contains('ys-plaid-status') ? button.nextElementSibling : null;
    if (!n) return;
    n.dataset.zh = text; n.textContent = t(text); n.className = 'ys-status ys-plaid-status' + (type ? ' ys-' + type : '');
  }
  // Only touch "hidden" when it changes, so the MutationObserver below does not loop.
  const setHidden = (n, v) => { if (n.hidden !== v) n.hidden = v; };
  async function connect(button) {
    button.disabled = true; button.textContent = t('正在从 Plaid 读取…'); say(button, '');
    try {
      if (location.protocol === 'file:') throw new PlaidError('Plaid 需要本地服务：请运行 node server.mjs，然后打开 http://127.0.0.1:8766');
      const status = await json('/api/plaid/status');
      if (!status.linked) await link();
      const { items } = await json('/api/plaid/data');
      const dt = new DataTransfer();
      items.forEach((item, i) => {
        const out = window.YoushuPlaidConvert.convert(item);
        if (!out.rows.length) return;
        const name = 'Plaid · ' + (item.institution || 'Bank') + (items.length > 1 ? ' ' + (i + 1) : '');
        const file = new File([out.csv], name, { type: 'text/csv' });
        plaidFiles.add(file); remember(name, out.currency); dt.items.add(file);
      });
      if (!dt.files.length) throw new PlaidError('Plaid 暂时没有已入账的交易。');
      const input = document.getElementById('ys-file');
      input.files = dt.files; input.dispatchEvent(new Event('change'));
    } catch (e) { say(button, e.message, 'error'); }
    finally { button.disabled = false; button.textContent = t('连接银行（Plaid）'); }
  }

  // Review screen: a Plaid import has an account column, so the file settings and the
  // "account (required when the file has none)" field are not needed.
  function syncReview() {
    const name = document.getElementById('ys-source-name');
    if (!name) return;
    const shown = !document.getElementById('ys-review').hidden;
    const plaid = shown && isPlaidName(name.textContent);
    const zone = document.getElementById('ys-upload-zone');
    const fileTip = [...document.querySelectorAll('#ys-review > p.ys-muted:not([id])')].find(p => /PDF/.test(p.textContent));
    const account = document.getElementById('ys-source-account')?.closest('label');
    const options = document.getElementById('ys-options');
    if (plaid) {
      for (const n of [zone, fileTip, account, options]) if (n) { setHidden(n, true); n.dataset.plaidHidden = '1'; }
      const read = document.getElementById('ys-read-status'), fileWords = /请核对当前文件|正在本机读取|Check this file|Reading on this device/;
      if (read && fileWords.test(read.textContent)) read.textContent = t('已从 Plaid 读取，请核对下方记录后添加到账本。');
      name.title = t('数据来自 Plaid 连接的银行，账户名称已包含在每条记录中。');
    } else {
      for (const n of [zone, fileTip, account, options]) if (n?.dataset.plaidHidden) { setHidden(n, false); delete n.dataset.plaidHidden; }
      name.removeAttribute('title');
    }
  }

  function addButtons() {
    const spots = [['#ys-empty-add', 'empty'], ['#ys-add-bill', 'header'], ['#ys-report-add', 'report']];
    for (const [anchor, where] of spots) {
      const near = document.querySelector(anchor);
      if (!near || near.parentElement.querySelector('.ys-plaid-connect')) continue;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ys-plaid-connect' + (where === 'report' ? ' rt-button' : ''); b.dataset.where = where;
      b.textContent = t('连接银行（Plaid）'); b.onclick = () => connect(b);
      const msg = document.createElement('p'); msg.className = 'ys-status ys-plaid-status'; msg.setAttribute('role', 'status');
      msg.style.flexBasis = '100%'; msg.style.margin = '8px 0 0';
      near.parentElement.append(b, msg);
    }
    sync();
  }
  // Exactly one Plaid button on screen: the empty-state one while the empty state shows,
  // otherwise the page-header one (import page) or, once a report exists, the one next to
  // the report's own "add" button (the page header is hidden then).
  function sync() {
    const empty = document.getElementById('ys-empty-own');
    const emptyShown = !!empty && !empty.hidden;
    document.querySelectorAll('.ys-plaid-connect').forEach(b => {
      setHidden(b, b.dataset.where === 'empty' ? !emptyShown : emptyShown);
      if (!b.disabled) b.textContent = t('连接银行（Plaid）');
      const msg = b.nextElementSibling;
      if (msg?.classList.contains('ys-plaid-status')) { setHidden(msg, b.hidden); if (msg.dataset.zh) msg.textContent = t(msg.dataset.zh); }
    });
    syncReview();
  }
  function start() {
    addButtons();
    const app = document.getElementById('ys-app') || document.body;
    new MutationObserver(() => { observer.disconnect(); sync(); observe(); }).observe(app, { attributes: true, attributeFilter: ['hidden'], subtree: true });
    const observer = new MutationObserver(() => { observer.disconnect(); syncReview(); observe(); });
    const observe = () => ['ys-source-name', 'ys-read-status'].forEach(id => { const n = document.getElementById(id); if (n) observer.observe(n, { childList: true, characterData: true, subtree: true }); });
    observe();
    // The report re-renders its header (and its "add" button) on every change.
    const report = document.getElementById('ys-report');
    if (report) new MutationObserver(() => { if (!report.querySelector('.ys-plaid-connect')) addButtons(); }).observe(report, { childList: true, subtree: true });
    window.addEventListener('youshu:languagechange', sync);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
