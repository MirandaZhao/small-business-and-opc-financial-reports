// Linked-bank store and the merge of several linked banks into one pull. Used by server.mjs.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

export const loadItems = async store => { try { return JSON.parse(await readFile(store, 'utf8')); } catch { return []; } };
export const saveItems = async (store, items) => {
  await mkdir(dirname(store), { recursive: true });
  await writeFile(store, JSON.stringify(items, null, 2), { mode: 0o600 });
};
// What the page may see: no tokens, no balances, no account numbers.
export const publicItems = items => items.map(i => ({ itemId: i.itemId, institution: i.institution || '', accountCount: i.accountCount ?? null }));
export async function removeItem(store, itemId) {
  const items = await loadItems(store);
  const item = items.find(i => i.itemId === itemId);
  if (item) await saveItems(store, items.filter(i => i !== item));
  return item || null;
}

// The same bank linked twice comes back with new account and transaction IDs, so an account is
// matched by bank + name + last digits; a later item's copy of it is dropped. Transaction IDs
// seen in an earlier item are dropped too. Within one item, convert() keys by transaction_id.
const accountKey = (institution, a) => [institution || '', a.name || a.official_name || '', a.mask || '', a.subtype || ''].join('|');
export function mergeItems(items) {
  const seenAccounts = new Set(), seenTx = new Set();
  return items.map(item => {
    const accounts = (item.accounts || []).filter(a => {
      const k = accountKey(item.institution, a);
      if (seenAccounts.has(k)) return false;
      seenAccounts.add(k); return true;
    });
    const keep = new Set(accounts.map(a => a.account_id));
    const mine = new Set();
    const pick = list => (list || []).filter(tx => keep.has(tx.account_id) && !seenTx.has(tx.transaction_id) && (mine.add(tx.transaction_id), true));
    const out = { ...item, accounts, added: pick(item.added), modified: pick(item.modified) };
    mine.forEach(id => seenTx.add(id));
    return out;
  }).filter(i => i.accounts.length);
}
