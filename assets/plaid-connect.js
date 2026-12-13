/* "Connect bank (Plaid)" button. Needs the local server (node server.mjs).
   Plaid data -> YoushuPlaidConvert -> cash CSV -> the app's normal import review. */
(() => {
  'use strict';
  const LABEL = '连接银行（Plaid）';
  (window.YoushuEnglish ||= []).push({ text: { [LABEL]: 'Connect bank (Plaid)', '正在从 Plaid 读取…': 'Reading from Plaid…' } });
  const currencies = new Map();
  window.YoushuPlaid = { currencyFor: name => currencies.get(name) };
  const t = zh => (window.YoushuI18n?.language === 'en' ? { [LABEL]: 'Connect bank (Plaid)', '正在从 Plaid 读取…': 'Reading from Plaid…' }[zh] : zh) || zh;
  const json = async (path, body) => {
    const res = await fetch(path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw Error(data.error || 'Plaid request failed (' + res.status + ')');
    return data;
  };
  const loadLink = () => window.Plaid ? Promise.resolve() : new Promise((ok, fail) => {
    const s = document.createElement('script'); s.src = 'https://cdn.plaid.com/link/v2/stable/link-initialize.js';
    s.onload = ok; s.onerror = () => fail(Error('Could not load Plaid Link.')); document.head.append(s);
  });
  async function link() {
    const { link_token } = await json('/api/plaid/link-token', {});
    await loadLink();
    await new Promise((ok, fail) => window.Plaid.create({
      token: link_token,
      onSuccess: (public_token, meta) => json('/api/plaid/exchange', { public_token, institution: meta?.institution?.name || '' }).then(ok, fail),
      onExit: err => fail(Error(err?.display_message || err?.error_message || 'Plaid Link closed.'))
    }).open());
  }
  async function connect(button) {
    const old = button.textContent; button.disabled = true; button.textContent = t('正在从 Plaid 读取…');
    try {
      if (location.protocol === 'file:') throw Error('Plaid needs the local server: run "node server.mjs" and open http://127.0.0.1:8766');
      const status = await json('/api/plaid/status');
      if (!status.linked) await link();
      const { items } = await json('/api/plaid/data');
      const day = new Date().toISOString().slice(0, 10), dt = new DataTransfer();
      items.forEach((item, i) => {
        const out = window.YoushuPlaidConvert.convert(item);
        if (!out.rows.length) return;
        const name = 'plaid-cash-' + (item.institution || 'bank').replace(/[^\w-]+/g, '-') + '-' + day + (items.length > 1 ? '-' + (i + 1) : '') + '.csv';
        currencies.set(name, out.currency);
        dt.items.add(new File([out.csv], name, { type: 'text/csv' }));
      });
      if (!dt.files.length) throw Error('Plaid returned no posted transactions yet.');
      const input = document.getElementById('ys-file');
      input.files = dt.files; input.dispatchEvent(new Event('change'));
    } catch (e) { alert(e.message); }
    finally { button.disabled = false; button.textContent = old; }
  }
  function addButtons() {
    for (const anchor of ['#ys-empty-add', '#ys-add-bill']) {
      const near = document.querySelector(anchor);
      if (!near || near.parentElement.querySelector('.ys-plaid-connect')) continue;
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ys-plaid-connect'; b.textContent = LABEL;
      b.onclick = () => connect(b); near.after(b);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButtons); else addButtons();
})();
