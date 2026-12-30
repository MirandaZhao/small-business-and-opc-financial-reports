# 有数 Youshu

[English](#english) · [快速开始](#快速开始) · [现金报告示例](#现金报告示例) · [Plaid 设置](#plaid-设置) · [提交历史](Commit%20History.md#中文)

**现金流报告与六个月预测** · v0.5.0 · 中文 / English · 美元或人民币 · 无需注册有数账号

有数帮助一人公司创始人和小微企业主看清每个月的钱从哪里来、花到了哪里，提前安排未来六个月的支出。通过 **Plaid** 授权后，可以一次导入多家受支持的美国银行账户的已入账交易。也可以直接上传银行、微信支付或支付宝账单。

两种方式共用一个核对页面。点击月度收支或分类，就能从汇总金额查到具体交易。遇到客户推迟付款、收入变化或计划新增开支时，可以先看看未来哪个月的现金最紧张，再决定何时付款。

![虚构工作室模拟客户晚付 30 天后，查看现金预测并追溯一笔支付宝付款。](docs/media/zh/youshu-demo.gif)

[观看中文演示（MP4）](docs/media/zh/youshu-demo.mp4?raw=1) · [English demo (MP4)](docs/media/en/youshu-demo.mp4?raw=1)

## 快速开始

| 想做什么 | 使用哪个版本 | 如何打开 |
| --- | --- | --- |
| 试用示例或上传账单 | [下载 v0.4.0 双语 ZIP][download]，仅支持文件导入 | 完整解压，保留 `assets/` 和 `templates/` 在 `index.html` 旁边，双击 `index.html` |
| 连接美国银行或上传账单 | [v0.5.0 源码][source]，需 Node.js 20.12 或更高版本 | 按下方 [Plaid 设置](#plaid-设置)启动本地服务 |

打开示例报告，选择「再来一个」切换虚构企业。比如一家 AI 工作室 9 月收到 120,000 元，付出 72,000 元，经营现金结余为 **48,000 元**。点击模型服务费等支出分类可查看具体付款。切换到「我的报告」后再导入自己的记录，示例数据和个人账本分开保存。

## 数据来源

- **连接银行。** 在「我的报告」中选择「连接银行（Plaid）」，逐家完成授权。一次导入可汇总已关联账户的交易，省去分别下载和整理账单的步骤。可以单独断开任一家银行。
- **上传文件。** 支持银行、微信支付和支付宝的 CSV、Excel、PDF 账单。可以一次添加多份，或下个月继续追加。每个账本只用一种币种，美元和人民币请分开管理。

Plaid 导入支持美国支票账户、储蓄账户和信用卡的已入账美元交易。只有存款账户余额计入可用现金。信用卡和贷款余额不计入现金，待入账交易及证券、投资账户不在导入范围内。每次导入重新获取可用的交易记录。

导入前，核对日期、收支方向和金额。同一笔付款可能同时出现在银行和支付平台，需检查是否重复。使用银行 PDF 时，请核对页数和交易是否齐全。对于支持的美国银行（Bank of America）美元支票账户文字版月结单，有数会核对各分项合计以及期初、期末余额。若 PDF 难以识别，可改用银行导出的 CSV 或 Excel 文件。

## 能看到什么

可选择全部月份，或最近 1、3、6、12 个有交易的月份。有数跳过没有记录的月份。点击月度柱形或收支分类，可以查看构成总额的每笔交易。

### 现金报告示例

下面用项目中的 [Plaid 模拟数据][sample] 演示如何判断结余下降的原因。金额单位为美元，数据来自虚构账户。

| 2026 年 | 收款 | 付款 | 经营现金结余 |
| --- | ---: | ---: | ---: |
| 7 月 | 9,800.00 | 3,100.79 | 6,699.21 |
| 8 月 | 10,500.00 | 3,172.25 | 7,327.75 |
| 9 月 | 8,600.00 | 3,155.70 | 5,444.30 |
| 10 月 | 11,700.00 | 3,116.70 | 8,583.30 |
| 11 月 | 8,600.00 | 3,125.28 | 5,474.72 |
| **合计** | **49,200.00** | **15,670.72** | **33,529.28** |

**为什么 11 月的结余比 10 月少了 3,108.58 美元？** 查看收款明细可见，Acme Corp 的付款从 8,100 美元降至 6,200 美元，Stripe 到账从 3,600 美元降至 2,400 美元。两笔收款合计减少 3,100 美元，支出仅增加 8.58 美元。企业主可以先查发票和到账时间，再判断是否需要削减开支。

这组数据有 56 条记录。有数跳过 1 笔待入账交易。余下 55 条中，10 条对应 5 笔从支票账户转到储蓄账户的内部转账。每次转账的两端都保留在账本中，计算经营收支时排除这两条记录，避免同时放大收款和付款。

### 客户晚付 30 天会怎样？

在现金流沙盘中调整客户付款时间、收入和弹性支出，比较未来六个月各月的预计现金余额。调整假设不会改动历史交易。

假设企业预计 11 月收到 20,000 元，客户晚付 30 天，款项到 12 月才到账。

| 预计 11 月末现金余额 | 按时付款 | 晚付 30 天 |
| --- | ---: | ---: |
| 人民币 | 70,000 元 | 50,000 元 |

企业主可以把较低的余额与房租、工资和其他到期款项对照，再测试推迟一笔采购能否保留足够现金。请先确认期初余额，并单独补录未收回的发票款项。现金结余反映一段时间的收付款差额，计算会计利润和编制资产负债表还需要相应的账务记录。

## Plaid 设置

使用 v0.5.0 源码，在项目根目录运行以下命令。已有 `.env` 时跳过第一行，避免覆盖配置。

```sh
cp .env.example .env
node server.mjs
```

打开 [http://127.0.0.1:8766](http://127.0.0.1:8766)，进入「我的报告」选择「连接银行（Plaid）」。可用 `PORT` 修改端口。

- **试用模拟数据。** 不填写密钥或设置 `PLAID_MOCK=1` 时，服务读取 [本地模拟数据][sample]，连接记录单独保存在 `.plaid/mock-items.json`。
- **使用 Plaid。** 启动服务前，在 `.env` 填写 `PLAID_CLIENT_ID` 和 `PLAID_SECRET`。`PLAID_ENV` 默认是 `sandbox`，须与密钥匹配。连接真实账户需要生产环境权限、对应密钥和 `PLAID_ENV=production`。
- **存储位置。** 银行连接记录默认保存在 `.plaid/items.json`。可通过 `PLAID_STORE` 指定其他文件。
- **银行兼容性。** Chase、Bank of America 等银行可能要求已登记的 HTTPS 回调地址。当前本地配置不发送该地址，连接失败时可改用文件导入。

详见 [Plaid 接入说明](plaid/README.md)、[部署说明](DEPLOY.md)和[待处理问题](REMAINING-FOR-YUCHEN.md)。

## 隐私

手动上传的文件由浏览器在本机解析，账本保存在当前浏览器中。使用 Plaid 时，交易数据从 Plaid 传到本机服务 `server.mjs`，再传给浏览器。密钥和访问令牌分别保存在本机 `.env` 和 `.plaid/` 中，Git 会忽略这两个位置。请勿分享这些文件。

更换浏览器、移动应用目录或清除浏览器数据前，在「我的报告」的「管理账单」中下载 **JSON 备份**，恢复后可继续编辑。分享只读报告可导出 HTML 或 PDF。「清空我的报告」会永久删除本地账本。

## 测试

```sh
node --test plaid/convert.test.mjs plaid/items.test.mjs
```

测试使用模拟数据，覆盖交易转换、分类、重复连接、交易去重和断开银行连接。[转换测试](plaid/convert.test.mjs) · [银行连接测试](plaid/items.test.mjs)

## 许可

维护者赵雨辰（Yuchen Zhao）已为有数选择 [MIT License][mit]。仓库的 [LICENSE](LICENSE) 文件尚待同步。第三方组件各自的许可见[第三方声明](assets/vendor/NOTICE.md)。

[工作流程与计算口径](docs/WORKFLOW.md) · [历史测试报告](docs/EVALUATION.md) · [提交历史](Commit%20History.md#中文) · [早期界面示例][screenshots]

---

## English

[中文](#有数-youshu) · [Get started](#get-started) · [Sample cash report](#sample-cash-report) · [Plaid setup](#plaid-setup) · [Commit history](Commit%20History.md#english)

**Youshu v0.5.0 — Cash flow reports and six-month forecasts**

Maintained by Yuchen Zhao · English and Chinese · USD or CNY · No Youshu account required

Youshu helps solo founders and small business owners track cash and plan spending without a dedicated finance team. Once owners link their accounts through **Plaid**, they can import transactions from multiple supported U.S. banks at once. They can also **upload statements** from banks, WeChat Pay or Alipay.

One report shows monthly receipts, payments and cash surplus. Owners can trace each total to individual transactions, then see how a late customer payment or a new expense would affect cash balances over the next six months.

![A fictional studio tests a 30-day payment delay and traces an expense to an Alipay statement.](docs/media/en/youshu-demo.gif)

[Watch the English demo (MP4, 17.5 seconds)](docs/media/en/youshu-demo.mp4?raw=1)

### Get started

| Goal | Version | How to open it |
| --- | --- | --- |
| Try a sample report or upload files | [Download the bilingual v0.4.0 ZIP][download] for statement imports only | Extract the entire archive. Keep `assets/` and `templates/` beside `index.html` and open `index.html` in your browser. |
| Connect U.S. banks or upload files | [v0.5.0 source code][source] with Node.js 20.12 or later | Start the local service using the [Plaid setup](#plaid-setup) instructions below. |

Choose **Explore examples** and then **Another example** to switch between fictional businesses. The sample AI studio received CNY 120,000 in September and spent CNY 72,000, leaving a cash surplus of **CNY 48,000**. Select a cost category to see the payments behind it. Open **My report** for your own records. Youshu keeps the sample data separate.

### Bring bank activity into one report

- **Connect supported U.S. banks.** In **My report**, choose **Connect bank (Plaid)** and authorize each institution. Fetch posted transactions across linked accounts in one import without downloading files from each bank. You can disconnect banks individually.
- **Upload statements.** Add one or more CSV, Excel or PDF files from your bank, WeChat Pay or Alipay. You can add another month later. Keep USD and CNY in separate ledgers.

The Plaid connection supports USD transactions from checking, savings and credit card accounts. Only deposit balances count toward cash on hand. Card and loan balances do not add to available cash. Youshu skips pending transactions and excludes investment accounts. Each import retrieves the available transaction history again.

Both methods use the same ledger format and review screen. Compare dates, amounts and payment directions with the source. Check for payments that appear on both bank and payment app statements. For bank PDFs, verify that every page and transaction appears. For supported Bank of America checking PDFs, Youshu reconciles each section and checks the opening and closing balances. If a PDF is hard to read, use the bank’s CSV or Excel export.

### Sample cash report

Select all months or the last 1, 3, 6 or 12 months with activity. Youshu skips missing months. Click a bar or category in the app to see the underlying transactions.

This example uses [simulated Plaid transactions][sample] from a fictional business. All amounts are in USD.

| 2026 | Receipts | Payments | Operating cash surplus |
| --- | ---: | ---: | ---: |
| July | 9,800.00 | 3,100.79 | 6,699.21 |
| August | 10,500.00 | 3,172.25 | 7,327.75 |
| September | 8,600.00 | 3,155.70 | 5,444.30 |
| October | 11,700.00 | 3,116.70 | 8,583.30 |
| November | 8,600.00 | 3,125.28 | 5,474.72 |
| **Five months** | **49,200.00** | **15,670.72** | **33,529.28** |

**Why did the surplus fall by \$3,108.58 in November?** Acme Corp paid \$6,200 in November, down from \$8,100 in October. The Stripe payout fell from \$3,600 to \$2,400. Those two changes explain the \$3,100 drop in receipts. The business spent only \$8.58 more. Before cutting expenses, the owner can check invoices and payout dates.

The sample contains 56 records across checking and savings. Youshu skips one pending charge. Ten of the 55 posted entries represent five transfers from checking to savings. Each \$1,000 transfer appears once in each account. Excluding both entries from operating totals keeps the transfers from inflating receipts and payments.

### What if a customer pays 30 days late?

Move the sliders to test how changes in payment timing, revenue or flexible spending affect the six-month forecast. Your original transactions stay the same.

A fictional business expects a CNY 20,000 payment in November. Moving the **Customer payment timing** slider to 30 days late shifts the receipt to December.

| Projected November closing balance | Paid on time | Paid 30 days late |
| --- | ---: | ---: |
| Cash on hand (CNY) | 70,000 | 50,000 |

Compare the lower November balance with rent, payroll and other payments due before the customer pays. Adjust flexible spending to see whether postponing a purchase would keep enough cash in reserve.

Confirm the opening balance and enter unpaid invoices separately to track receivables. Cash surplus measures the difference between receipts and payments. Calculating accounting profit and preparing a balance sheet require additional accounting records.

### Plaid setup

Use the v0.5.0 source code and Node.js 20.12 or later. Run these commands in the project folder. Skip the first line if you already have an `.env` file.

```sh
cp .env.example .env
node server.mjs
```

Open [http://127.0.0.1:8766](http://127.0.0.1:8766) and select **My report**, then **Connect bank (Plaid)**. Use `PORT` to change the local port.

- **Sample data.** With no keys or with `PLAID_MOCK=1`, the service uses [local test data][sample] and stores simulated connections in `.plaid/mock-items.json`.
- **Plaid credentials.** Set `PLAID_CLIENT_ID` and `PLAID_SECRET` in `.env` before starting the service. Set `PLAID_ENV` to match your keys. The default is `sandbox`. A live connection requires production access, production keys and `PLAID_ENV=production`.
- **Storage.** The default file for linked banks is `.plaid/items.json`. Use `PLAID_STORE` to select another file.
- **Bank compatibility.** Some banks, including Chase and Bank of America, may require a registered HTTPS redirect that the local setup does not supply. If a connection fails, import a statement file.

[Bank connection guide](plaid/README.md) · [Deployment](DEPLOY.md) · [Known issues](REMAINING-FOR-YUCHEN.md)

### Save and restore your ledger

Your browser processes uploaded statements locally and stores the ledger on this device. With a bank connection, Plaid sends transactions to the local service, which passes them to the browser. Keys and access tokens stay in `.env` and `.plaid/` on your computer. Git ignores both. Keep them private.

In **My report**, open **Manage statements** and download a **JSON backup** before switching browsers, moving the app or clearing browser data. Restore the backup to resume editing. Export HTML or PDF for reading and sharing. **Clear my report** permanently erases the local ledger.

### Tests

```sh
node --test plaid/convert.test.mjs plaid/items.test.mjs
```

The [conversion tests](plaid/convert.test.mjs) and [bank connection tests](plaid/items.test.mjs) use simulated data to check transaction signs, category mapping, duplicate records and bank disconnection.

### License

Maintainer Yuchen Zhao has selected the [MIT License][mit] for Youshu. The repository’s [LICENSE](LICENSE) file is pending an update. See the [third-party notices](assets/vendor/NOTICE.md) for component licenses.

[Workflow and calculations](docs/WORKFLOW.md) · [Earlier evaluation report](docs/EVALUATION.md) · [Commit history](Commit%20History.md#english) · [Earlier interface examples][screenshots]

[download]: https://raw.githubusercontent.com/MirandaZhao/small-business-and-opc-financial-reports/main/youshu-github-v0.4.0-bilingual.zip
[source]: https://github.com/MirandaZhao/small-business-and-opc-financial-reports/tree/e711d7d0a7650079e936164484ba140aaa039de0
[sample]: plaid/sandbox-fixture.json
[mit]: https://opensource.org/license/mit
[screenshots]: https://github.com/MirandaZhao/small-business-and-opc-financial-reports/blob/0b01624b5bdd5a7957433d5b7bfac73c7359e509/README.md
