# Plaid (branch cc/plaid)

Plaid is the only bank connection. It feeds the app's existing cash-ledger format
(`templates/cash-template.csv`), so Plaid data goes through the same review screen and report.

Run:

    cp .env.example .env      # add Plaid SANDBOX keys; leave empty to use mock data
    node server.mjs           # then open http://127.0.0.1:8766 -> My report -> Connect bank (Plaid)

- `server.mjs` – serves the app and a small Plaid API (link token, token exchange, /accounts/get + /transactions/sync). Keys and access tokens stay on this computer (`.env`, `.plaid/items.json`, both git-ignored).
- `assets/plaid-convert.js` – Plaid accounts + transactions -> cash CSV rows (date, account, counterparty, category, receipts, payments, running balance, activity, transaction ID).
- `assets/plaid-connect.js` – the button: Plaid Link, fetch, convert, hand the CSV to the normal import review.
- `plaid/sandbox-fixture.json` – mock data shaped like Plaid sandbox responses (used when no keys are set).
- Tests: `node --test plaid/convert.test.mjs`
