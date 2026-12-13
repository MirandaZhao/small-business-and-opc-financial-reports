# 有数 Youshu

[English](#english)

![一家虚构工作室先看客户晚付 30 天时还剩多少现金，再从 9 月支出中找到一笔 7,800 元的支付宝付款。](docs/media/zh/youshu-demo.gif)

**有数是给一人公司（OPC）和小微企业的现金报告。** 把微信、支付宝、银行账单，或通过 Plaid 连接的美国银行账户，变成一份看得懂的经营现金报告。

v0.5.0（新增 Plaid 连接银行）· 无需注册 · 数据在本机处理 · 中英文界面（人民币 / 美元）

## 能看到什么

- **收支与结余：** 每月收款、付款和经营结余，可选全部月份或最近 12、6、3、1 个月。
- **收入与成本构成：** 点任意月份柱或分类，追到具体交易。
- **现金流沙盘：** 拖动「客户付款」「收入变化」「弹性支出」，看未来六个月的预计余额。
- **随机体验：** 没有账单也能先看虚构公司的示例报告，点「再来一个」换一家。
- **补录：** 可补录应收款。账单只反映现金收支，完整的利润表和资产负债表需要另外的账务资料。

## 快速开始

**只用账单文件：** [下载 ZIP][download]，完整解压，双击 `index.html`（保留 `assets/`、`templates/` 的位置）。这个 ZIP 是 v0.4.0，只含账单功能，不含 Plaid；要连银行请用下面的本地运行。

**本地运行（Plaid 需要）：** 需要 Node.js（支持 `process.loadEnvFile`，即 20.12+）。

```sh
cp .env.example .env    # 可留空，留空即用模拟数据
node server.mjs         # 打开 http://127.0.0.1:8766（PORT 可改端口）
```

## 数据来源

1. **账单上传（原有功能）：** 在「我的报告」添加微信、支付宝或银行账单（CSV、Excel、PDF），按提示核对后生成报告。银行 PDF 请核对页数和交易是否齐全；识别困难时改用银行导出的 Excel/CSV。
2. **Plaid（美国银行）：** 在「我的报告」点「连接银行（Plaid）」。Plaid 数据被转换成同一种现金账本格式（`templates/cash-template.csv`），走同一个核对页和报告，分类映射到应用原有的中文分类。可连接多家银行，并可在列表中断开。

## Plaid 设置

- 复制 `.env.example` 为 `.env`，填写 `PLAID_CLIENT_ID` 和 `PLAID_SECRET`。
- `PLAID_ENV=sandbox`（默认）或 `production`，必须与密钥对应。
- `PLAID_MOCK=1`，或不填密钥：使用 `plaid/sandbox-fixture.json` 里的模拟数据，存储在 `.plaid/mock-items.json`，不碰真实存储。
- `PLAID_STORE`：改用另一个已连接银行的存储文件（默认 `.plaid/items.json`）。
- **OAuth 银行（如 Chase、Bank of America）** 需要在 Plaid 后台登记 https 的 redirect URI，而本地设置不发送 redirect URI，所以这些银行可能连接失败。
- **只支持现金类账户：** 存款账户（支票/储蓄）和信用卡的交易。不支持证券/投资账户。只有存款账户余额计入现金，信用卡和贷款余额不计入。只支持美元；每次重新全量拉取；未入账（pending）交易不导入。

更多见 [plaid/README.md](plaid/README.md)。还没处理的问题见 [REMAINING-FOR-YUCHEN.md](REMAINING-FOR-YUCHEN.md)。

## 隐私

- 账单在浏览器中解析，账本保存在本机浏览器里。换电脑或清理浏览器前，在「我的报告 → 管理账单」下载 JSON 备份；「清空我的报告」无法撤销。
- 使用 Plaid 时，交易数据由 Plaid 发给本机的本地服务（`server.mjs`），再交给浏览器。Plaid 密钥和 access token 只存在本机的 `.env` 和 `.plaid/`，两者都被 git 忽略；网页看不到 token。

## 测试

```sh
node --test plaid/
```

## 许可

[PolyForm Noncommercial 1.0.0](LICENSE)，由雨辰选定。个人和非商业用途免费；商业用途需要雨辰许可。它不是 OSI 认可的“开源”许可证。随包组件的许可见[第三方声明](assets/vendor/NOTICE.md)。

[工作流程与计算口径](docs/WORKFLOW.md) · [测试报告](docs/EVALUATION.md) · [部署说明](DEPLOY.md) · [提交历史](Commit%20History.md) · [历史界面截图][screenshots]

维护者：Yuchen Zhao（赵雨辰）。

---

## English

**Youshu is a cash report for solo founders and small businesses.** It turns WeChat Pay, Alipay and bank statements, or US bank accounts linked through Plaid, into a readable cash report: monthly receipts, payments and surplus; income and cost breakdowns you can click down to transactions; a six-month cash forecast sandbox; and random example businesses to try without data.

**Run:** download the [ZIP][download] (v0.4.0, statements only, no Plaid) and open `index.html`, or, for Plaid, `cp .env.example .env` then `node server.mjs` (Node 20.12+) and open http://127.0.0.1:8766.

**Data sources:** statement upload (CSV, Excel, PDF), or Plaid via **My report → Connect bank (Plaid)**. Plaid data is converted to the same cash-ledger format and goes through the same review screen. Several banks can be linked and disconnected.

**Plaid:** set keys in `.env`; `PLAID_ENV` is `sandbox` (default) or `production`; `PLAID_MOCK=1` or no keys uses mock data; `PLAID_STORE` overrides the linked-bank store. OAuth banks such as Chase and Bank of America need an https redirect URI registered in Plaid, which this local setup doesn't send, so they may fail. Cash accounts only (depository and credit card transactions); no brokerage/investments; USD only; card and loan balances are not counted as cash. See [plaid/README.md](plaid/README.md) and [REMAINING-FOR-YUCHEN.md](REMAINING-FOR-YUCHEN.md).

**Privacy:** statements are processed in your browser and the ledger stays on this device. With Plaid, data comes from Plaid to the local server on this computer; keys and tokens stay in `.env` and `.plaid/`, both git-ignored.

**Tests:** `node --test plaid/`

**License:** [PolyForm Noncommercial 1.0.0](LICENSE), chosen by Yuchen. Free for personal and non-commercial use; commercial use needs her permission. Not an OSI "open source" license.

[download]: https://raw.githubusercontent.com/MirandaZhao/OPC-Auto-Finance-Report/main/youshu-github-v0.4.0-bilingual.zip
[screenshots]: https://github.com/MirandaZhao/OPC-Auto-Finance-Report/blob/0b01624b5bdd5a7957433d5b7bfac73c7359e509/README.md
