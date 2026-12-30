# Youshu Commit History / 有数提交历史

[English](#english) · [Development periods](#development-periods) · [Original commit messages](#original-commit-messages) · [中文](#中文) · [开发阶段概览](#开发阶段概览) · [历史版本说明原文](#历史版本说明原文)

## English

**September 22 – December 13, 2026 · 92 commits on `main`** · [View history on GitHub](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commits/e711d7d0a7650079e936164484ba140aaa039de0)

Youshu helps small business owners and solo founders analyze cash flow. Owners can link multiple supported U.S. bank accounts through Plaid or upload statements manually. They can trace monthly totals back to the individual transactions, then model how revenue, expenses and customer payment timing affect cash balances over six months. This helps owners without a dedicated finance team anticipate cash shortages and plan spending.

- Repository · [MirandaZhao/small-business-and-opc-financial-reports](https://github.com/MirandaZhao/small-business-and-opc-financial-reports)
- Snapshot · [e711d7d0a7650079e936164484ba140aaa039de0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e711d7d0a7650079e936164484ba140aaa039de0) · 2026-12-13 23:42:42 UTC+08:00
- Author accounts · [MirandaZhao](https://github.com/MirandaZhao) authored 85 commits, including 2 merges. [Zidiefeng](https://github.com/Zidiefeng) authored 7.

### How owners check cash flow

| Task | What the owner can do |
| --- | --- |
| [Connect via Plaid](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82) | Import posted transactions from linked banks without downloading a separate file from each bank. |
| [Upload statements](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/002a54aa76833e56f4d71fdee9cea6f19f0ef711) | Add CSV, Excel or PDF files without connecting a bank account. |
| [Verify totals](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/55ebf584467ed745352dad642397352ee40b76e3) | Check Bank of America statement totals and skip duplicate imports. |
| [Trace expenses](README.md#sample-cash-report) | Open a category to see which payments caused a rise in monthly spending. |
| [Plan ahead](README.md#what-if-a-customer-pays-30-days-late) | See which month has the lowest projected cash balance if customers pay 30 days late. |

### Development periods

| Period in 2026 | Commits | Entries | What the change made possible |
| --- | ---: | --- | --- |
| Dec 13 | 9 | [84–92](#84--3b75c38) | [Import transactions from multiple banks through Plaid](#en-84) |
| Nov 27 | 2 | [82–83](#82--b4b5715) | [Open and test the offline app from one download](#en-82) |
| Nov 26 | 6 | [76–81](#76--55ebf58) | [Check imported payments against bank totals](#en-76) |
| Nov 19 | 3 | [73–75](#73--0a8a54a) | [Switch languages and keep original transaction details](#en-73) |
| Nov 17 | 3 | [70–72](#70--bf2b5f0) | [Find setup instructions and trace changes to their authors](#en-70) |
| Nov 2 | 2 | [68–69](#68--8e48d35) | [Preview a report before importing financial records](#en-68) |
| Nov 1 | 30 | [38–67](#38--3d096cf) | [Turn statement files into reports on the owner’s device](#en-38) |
| Oct 26 | 2 | [36–37](#36--0f9a83b) | [See which financial calculations the tests covered](#en-36) |
| Oct 22–23 | 4 | [32–35](#32--ac54bb9) | [Distinguish cash on hand from accounting profit](#en-32) |
| Sep 28 – Oct 10 | 16 | [16–31](#16--3dfa0eb) | [Check how the software calculates financial scores](#en-16) |
| Sep 22 | 15 | [01–15](#01--4e0e0e6) | [Explore a sample report and a six-month cash forecast](#en-01) |
| **Total** | **92** | **01–92** | |

<a id="en-84"></a>

### 2026-12-13 · Import transactions from multiple banks through Plaid

- Zidiefeng built the Plaid connector to retrieve posted U.S. dollar transactions from multiple linked banks in a single import. This saves owners from downloading and combining statements from each bank by hand. [3b75c38](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3b75c3895e86a77cf2826325b15fa982c849f468), [6c411e0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82)
- Youshu checks linked accounts and transactions for duplicates. Both Plaid imports and manually uploaded statements use the same review screen, so owners can check the figures before adding them to the ledger. [3b75c38](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3b75c3895e86a77cf2826325b15fa982c849f468), [6c411e0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82)
- Mapping rent and software fees to the report’s spending categories corrected a case in which fixed spending appeared as 0%. This helps owners decide how much to set aside for recurring bills. [4f41b83](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/4f41b83807e18e9752eadf6603a93c1ea3b14f02)
- Owners can disconnect banks individually. If an import fails, Youshu explains the error in English or Chinese so the owner can retry without restarting the server. [5232d69](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/5232d69479b80f1c4cb092e09130df2fec2cc3f3), [38e3749](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/38e3749fceafd86948911b41cc7f9dd8fea9ee01), [6c411e0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82)
- MirandaZhao merged the Plaid connector and the setup guide into main. The guide explains how to run Plaid with a local server in v0.5.0. The v0.4.0 ZIP still supports offline file imports. [0d0cbed](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0d0cbedbd41c4fc4db237c88fb77eb27b80270ec), [fc80c0a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/fc80c0a696aa61aa8daadf35fdd01be604003ef8), [57cd153](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/57cd1532630a6510972008017094d061520ddfc4), [e711d7d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e711d7d0a7650079e936164484ba140aaa039de0)

<a id="en-82"></a>

### 2026-11-27 · Open and test the offline app from one download

- MirandaZhao directed both the English and Chinese download links to the same package. Owners following either guide now open the version that matches the instructions. [b4b5715](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/b4b57154340a02112355e58b595370529424a169)
- The package includes the app, guide and settings. A check on the unpacked files confirmed that the app could read sample dollar and yuan statements offline. [37c4214](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/37c4214bf81627c1cceaced25116ad2885fb8501)

<a id="en-76"></a>

### 2026-11-26 · Check imported payments against bank totals

- Youshu reads text-based Bank of America checking account PDFs on the owner’s device. It checks receipts and payments against statement totals and opening and closing balances, helping catch missing transactions before they affect a report. [55ebf58](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/55ebf584467ed745352dad642397352ee40b76e3)
- Skipping duplicate statements keeps a second upload from inflating receipts or expenses. Separate ledgers keep dollars and yuan apart in saved reports and restored backups. [55ebf58](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/55ebf584467ed745352dad642397352ee40b76e3)
- The bilingual guide names the supported banks and payment services. Owners can check whether their statement type is listed and see how to open a dollar report offline. [44c076a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/44c076af3510378a6ace5dfbbc7a377f439e49f8), [7009d1d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/7009d1d78f9f7dfdbe7d748eb8b9af31163de18b)

<a id="en-73"></a>

### 2026-11-19 · Switch languages and keep original transaction details

- Owners can switch the charts, statements and exports between English and Chinese. Youshu keeps the bank’s original names and descriptions, so a reader can still match an unfamiliar charge to the statement. [0a8a54a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0a8a54a990f24e5b1886ce3c0f22ef77e0ba1c1a)
- Youshu remembers the language the reader chose. English and Chinese demos let owners compare report labels before importing their own records. [0a8a54a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0a8a54a990f24e5b1886ce3c0f22ef77e0ba1c1a), [a99f930](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/a99f930f69681480f9556d5101296e67aa2b0908)

<a id="en-70"></a>

### 2026-11-17 · Find setup instructions and trace changes to their authors

- Putting English first in six bilingual guides makes it easier for English speakers to find setup steps, data handling instructions and test results. [bf2b5f0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/bf2b5f0f65add75797e7c08f530d2a32e6b25be0)
- The history links each message to the author’s account, timestamp and commit ID, so readers can trace a summary to the change itself. [d7024b2](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/d7024b2054ecd3d0d03f9c091dd8a3c46b5ffa32)

<a id="en-68"></a>

### 2026-11-02 · Preview a report before importing financial records

- The guide walks an owner through a sample business and then explains how to build a report from statements. Owners can practice before using private records. [8e48d35](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/8e48d3557e9de39f53d3ec5f0f09ea9330833add)
- Short animations show how to open Youshu, import a statement and view a cash forecast. A user can compare each screen with the example to check progress during setup. [e0cc130](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e0cc130ff72d048a5ab163e309fe034c9e943fe5)

<a id="en-38"></a>

### 2026-11-01 · Turn statement files into reports on the owner’s device

- MirandaZhao added local processing for CSV, Excel and PDF files. Owners can generate a report in the browser without uploading statements to a website. [8bbdf22](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/8bbdf22f2771c412a2128b54eb4c0dcb35c3522c), [002a54a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/002a54aa76833e56f4d71fdee9cea6f19f0ef711)
- The financial templates show how to arrange transaction data for import. Owners can follow a working example when preparing their own spreadsheet. [960dffd](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/960dffd9d8ec72ce74b813888ed121c2ac83a75c)
- Owners can open the downloaded app in a browser, explore a sample business and then create their own report. No installation or registration is required. [7933c62](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/7933c62227ea127fcbdfba0bbf4888b7777aac08), [002a54a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/002a54aa76833e56f4d71fdee9cea6f19f0ef711)
- The bilingual evaluation lists which features the project tested and where those checks ended. A reader can see what still needs verification before relying on a report. [c9adf3e](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/c9adf3e56298214e4be698ebc7816e9649400505)

<a id="en-36"></a>

### 2026-10-26 · See which financial calculations the tests covered

- MirandaZhao documented 28 local checks. The report shows which cash balances, forecast limits and exported figures the tests covered and which areas still needed review. [ce79a3c](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ce79a3cebc6fe61d953e4b9b3534fb7f7c6be7c8)
- The setup guide shows what a successful local preview looks like at each step. This gives the project owner a way to spot setup problems before publishing the dashboard. [0f9a83b](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0f9a83b478ba161e0f7b24484fbe0f46d37978df)

<a id="en-32"></a>

### 2026-10-22 to 2026-10-23 · Distinguish cash on hand from accounting profit

- A worked example shows why a profitable business may still struggle to pay bills. A sale can appear as revenue before the customer pays the invoice. [ac54bb9](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ac54bb909fe8f073b07f4f23bcae44bffe4057c3)
- The bilingual guide identifies which demo was ready to use and which prototype files were still pending. Users can follow the example with the files available. [097e045](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/097e045d1bb179d0ac885dc9144f4816c10bf6ad), [9deb102](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/9deb102d235f43c7dc07dfa80e232dc2729d1892)

<a id="en-16"></a>

### 2026-09-28 to 2026-10-10 · Check how the software calculates financial scores

- The design guide lists the formulas and thresholds behind financial scores. An owner can check why a warning appeared and whether the threshold fits the business. [fe19175](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/fe19175406ee3b3392afaf6a08fd438c82c07eda), [09859b8](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/09859b8cc8f9640cf39c32eae898ca581cd38a63)
- The evaluation explains how to reproduce checks on cash balances, CSV imports and scores. Reviewers can use these steps to investigate a discrepancy. [75d2030](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/75d2030ced6a23e65e11af2ca68ac49b3f76ae0d), [3ec6056](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3ec6056f85a2d76b1dd2852b7d730463431663f2)
- The release checklist ties data imports to testing and recordkeeping. Contributors can check the import steps and document changes before distributing the app. [e07ea6c](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e07ea6ce6f7f0a7f2d6f95e42b739b272aad20a7)

<a id="en-01"></a>

### 2026-09-22 · Explore a sample report and a six-month cash forecast

- MirandaZhao published a sample report and documented the scoring rules. A reader can trace a risk alert back to the financial figures that triggered it. [1eb0a78](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/1eb0a788c36553a8f384a5e51e71db57d67d28bc), [cf3aa8d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/cf3aa8d01f22d851d3dcc7d684f20194d7bb1f6a)
- The six-month forecast lets owners vary income, customer payments and expenses. Changing one assumption at a time shows which months may need a larger cash reserve. [1eb0a78](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/1eb0a788c36553a8f384a5e51e71db57d67d28bc), [35d5750](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/35d575042032cd7460471c0803b39ba06d5d9b5a)
- An evaluation checklist pairs automated tests with a visual review. A reader can check both the calculations and how the sample report presents them. [e7d09f1](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e7d09f131816067402407846736093fd7120f860), [cf3aa8d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/cf3aa8d01f22d851d3dcc7d684f20194d7bb1f6a)

### What the project tested

These results come from the project records on the dates shown.

| Date | Reported checks | Source |
| --- | --- | --- |
| Sep 22 | The original version notes report that all 14 calculation tests passed. | [35d5750](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/35d575042032cd7460471c0803b39ba06d5d9b5a) |
| Oct 26 | The 28 local checks covered cash balances, forecast limits, 120 types of report detail and CSV exports. The GitHub workflow was still pending. | [ce79a3c](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ce79a3cebc6fe61d953e4b9b3534fb7f7c6be7c8) |
| Nov 27 | The unpacked v0.4.0 application read sample USD and CNY statements offline. | [37c4214](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/37c4214bf81627c1cceaced25116ad2885fb8501) |
| Dec 13 | Tests covered merged bank records, duplicate entries and disconnection using a simulated bank connection. | [6c411e0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82) |

The version labels 1.0.0, v0.3.1, v0.4.0 and v0.5.0 follow the original project records.

### Historical version notes — reference translation

The notes below translate the original Chinese source excerpts in the [Chinese section](#历史版本说明原文). They describe what the earlier history documents stated; they are not newly verified feature or test results. Each source link opens the complete file at its historical commit.

#### v0.3.1 — 2026-11-01

Source: [Commit History.md at 86cf00d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/blob/86cf00dafb5bf21d098584ec2e0692e5f49cff46/Commit%20History.md), the 0.3.1 version-notes subsection.

At that date, v0.3.1 shipped with Chinese and English documentation.

- Support CSV, Excel, and PDF statement imports; allow multiple imports, import management, and backups in My Report.
- Open with a fictional example, Xingchen AI Application Studio; switch examples using “Another one,” without installation or registration.
- Offer All Months and the most recent 12, 6, 3, or 1 months, automatically skipping months without data.
- Add financial templates in templates/ to make data preparation and imports easier.
- Process statements into reports locally in the browser without uploading the data.
- Provide youshu-github-v0.3.1-bilingual.zip; extract the package and open index.html to use it.

#### 1.0.0 — 2026-09-22

Source: [the initial Commit History.md at 35d5750](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/blob/35d575042032cd7460471c0803b39ba06d5d9b5a/Commit%20History.md).

First public version.

- Seven pages: financial overview, income analysis, cash flow, receivables, financial statements, analysis and recommendations, and data management.
- Five-dimensional financial-health scoring and rule-based risk alerts.
- Six-month cash-flow simulation with sliders for income, customer payments, and flexible expenses.
- CSV imports and data-quality checks.
- Fourteen automated calculation-engine tests, all reported as passing.

---

## Original commit messages

All 92 commits reachable from [the snapshot](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commits/e711d7d0a7650079e936164484ba140aaa039de0) appear below, oldest first. Each entry retains the original subject and body. Times use the committer timestamp in Shanghai (UTC+08:00). The entries describe the project at the time of each change.

### 2026-09-22

#### 01 · 4e0e0e6

- **Commit:** `4e0e0e6f8c3112e9087b36ffdc9c5855be0c6964`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 18:23:57 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/4e0e0e6f8c3112e9087b36ffdc9c5855be0c6964)

> Initial commit

#### 02 · 7034f10

- **Commit:** `7034f108f3862fce7c57fffbc8d0398de1a87e60`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 18:25:38 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/7034f108f3862fce7c57fffbc8d0398de1a87e60)

> Revise README for project overview and functionality
> 
> Updated README to reflect new project features and structure.

#### 03 · 87a83f4

- **Commit:** `87a83f4d1b14b3536f449b1d2340852d327eb6db`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 18:27:01 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/87a83f4d1b14b3536f449b1d2340852d327eb6db)

> Update license details in README.md

#### 04 · d0af6cb

- **Commit:** `d0af6cbc8ddd8c8b7b080fdc56919a32228e6419`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 18:30:07 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/d0af6cbc8ddd8c8b7b080fdc56919a32228e6419)

> Revise cash flow explanation and remove feature note
> 
> Updated the README to clarify cash flow duration and removed a line about planned features.

#### 05 · 3466b17

- **Commit:** `3466b1702428f36ed17bb651eac41eed17a7c0db`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 18:38:21 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3466b1702428f36ed17bb651eac41eed17a7c0db)

> Update README by revising sections
> 
> Revised project structure and testing sections from README.

#### 06 · 1eb0a78

- **Commit:** `1eb0a788c36553a8f384a5e51e71db57d67d28bc`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 18:57:46 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/1eb0a788c36553a8f384a5e51e71db57d67d28bc)

> Add system design documentation
> 
> Added a comprehensive system design document outlining objectives, architecture, data models, scoring rules, advice generation, forecasting methods, rendering layer details, and known limitations.

#### 07 · 8e91068

- **Commit:** `8e910685ce18227482fb0ae6c5b23850298fb069`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:03:50 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/8e910685ce18227482fb0ae6c5b23850298fb069)

> Update workflow documentation for release process

#### 08 · f2e97ac

- **Commit:** `f2e97acbffd2a77517bbab160680a7b988e7d0a6`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:06:10 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/f2e97acbffd2a77517bbab160680a7b988e7d0a6)

> Enhance release workflow documentation
> 
> Add steps for updating CHANGELOG and running tests.

#### 09 · 41595cb

- **Commit:** `41595cb20c5bde3a106a6f36fc2eb8f71ebdb034`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:06:58 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/41595cb20c5bde3a106a6f36fc2eb8f71ebdb034)

> Rename workflow to workflow.md

#### 10 · e7d09f1

- **Commit:** `e7d09f131816067402407846736093fd7120f860`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:18:33 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e7d09f131816067402407846736093fd7120f860)

> Create testing and evaluation report in TEST.md
> 
> Added a comprehensive testing and evaluation report including automated test results, sample data assessment, and manual inspection checklist.

#### 11 · 9f7a986

- **Commit:** `9f7a9862c91a1d523ae24b25b1edd4c2eadb6fee`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:27:17 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/9f7a9862c91a1d523ae24b25b1edd4c2eadb6fee)

> Create deployment instructions in DEPLOY.md
> 
> Added deployment guide for static HTML project.

#### 12 · cf3aa8d

- **Commit:** `cf3aa8d01f22d851d3dcc7d684f20194d7bb1f6a`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:29:31 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/cf3aa8d01f22d851d3dcc7d684f20194d7bb1f6a)

> sample finance report for review

#### 13 · 43fdb29

- **Commit:** `43fdb2967d505d70e3d41b50cd5f51d92c1f6e20`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:34:26 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/43fdb2967d505d70e3d41b50cd5f51d92c1f6e20)

> Update README to revise Chart.js reference
> 
> Removed mention of Chart.js from the README.

#### 14 · 21d2830

- **Commit:** `21d2830225e98a7d97a84d32e9a99802902e8f3f`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:35:03 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/21d2830225e98a7d97a84d32e9a99802902e8f3f)

> Add files via upload

#### 15 · 35d5750

- **Commit:** `35d575042032cd7460471c0803b39ba06d5d9b5a`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-22 19:56:56 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/35d575042032cd7460471c0803b39ba06d5d9b5a)

> Add initial commit history for version 1.0.0

### 2026-09-28

#### 16 · 3dfa0eb

- **Commit:** `3dfa0ebd528473dd6e4545990e344f049c3bd72e`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-28 22:22:44 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3dfa0ebd528473dd6e4545990e344f049c3bd72e)

> Revise design document for adding system operation and key design decisions
> 
> Updated the design document to clarify system operation and key design decisions, including architecture, data models, and scoring rules.

#### 17 · e46e9c4

- **Commit:** `e46e9c41987be39843d7688dff18c7511fdcad4e`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-28 22:28:08 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e46e9c41987be39843d7688dff18c7511fdcad4e)

> Add testing evaluation report for calculation engine for test efficiency and accuracy
> 
> Added a detailed testing evaluation report for the calculation engine in order to improve the test efficiency and accuracy. The report includes test results, coverage, known limitations, and conclusions.

#### 18 · 15d7b57

- **Commit:** `15d7b57d788ba1a4b6f3012e2b5899f56b1944c8`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-28 22:41:37 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/15d7b57d788ba1a4b6f3012e2b5899f56b1944c8)

> Update DEPLOY.md with static hosting options for user convenience
> 
> Added deployment methods for static file hosting services in order to make users easy to deploy the software.

### 2026-09-29

#### 19 · fe19175

- **Commit:** `fe19175406ee3b3392afaf6a08fd438c82c07eda`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-29 23:48:45 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/fe19175406ee3b3392afaf6a08fd438c82c07eda)

> Enhance design document with financial metrics definition for user reference
> 
> Added detailed metrics explanation and thresholds details used in the software in order to make user easy to understand the terminology meaning behind.

#### 20 · 2ab3fa4

- **Commit:** `2ab3fa470f41e79d0d54f880b306952d6802ea44`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-29 23:54:31 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/2ab3fa470f41e79d0d54f880b306952d6802ea44)

> Clarify design details in README for user clarification
> 
> Updated the README to clarify design details and metric definitions for user easy access to the metrics clarification in design doc.

#### 21 · 75d2030

- **Commit:** `75d2030ced6a23e65e11af2ca68ac49b3f76ae0d`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-09-29 23:59:39 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/75d2030ced6a23e65e11af2ca68ac49b3f76ae0d)

> Expand validation results and recommendations in TEST.md
> 
> Added detailed validation results for cash flow reconciliation, CSV import checks, and score engine performance. Included suggestions for future improvements and noted unverified items.

### 2026-10-01

#### 22 · 6ba27f2

- **Commit:** `6ba27f27891dd4130d07a189348cfca2e9bf0d80`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-01 23:49:20 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6ba27f27891dd4130d07a189348cfca2e9bf0d80)

> Add advanced features to README for user reference
> 
> Added advanced features section with detailed descriptions, a guideline for user to grasp the meaning at the first glance

#### 23 · 257a714

- **Commit:** `257a7147dd75e009a61b6e270df08fffe1782554`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-01 23:58:29 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/257a7147dd75e009a61b6e270df08fffe1782554)

> Update deployment guidelines in DEPLOY.md for user acknowledgment of environment setting
> 
> Added deployment notes regarding environment variables, data handling, custom domains, and usage warnings. This aims to make user have the full picture of the software deployment information.

### 2026-10-04

#### 24 · 3ec6056

- **Commit:** `3ec6056f85a2d76b1dd2852b7d730463431663f2`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-04 23:39:41 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3ec6056f85a2d76b1dd2852b7d730463431663f2)

> Expand TEST.md with results and reproduction steps to enhance the stable user experience  
> 
> Added summary of results and reproduction methods for testing

#### 25 · 556c430

- **Commit:** `556c430aec2365da6968366637e88d808d4d115b`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-04 23:45:57 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/556c430aec2365da6968366637e88d808d4d115b)

> Update DEPLOY.md with Github Pages deployment instructions for user easier installment and access
> 
> Added steps for deploying to GitHub Pages and other static hosts. That makes user easier to follow the Github deployment step by step.

#### 26 · 09859b8

- **Commit:** `09859b8cc8f9640cf39c32eae898ca581cd38a63`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-04 23:57:37 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/09859b8cc8f9640cf39c32eae898ca581cd38a63)

> Enhance design document with calculation engine details to help user evaluate the business status in accordance with metrics formula
> 
> Added a new section on the calculation engine and adjusted thresholds for various metrics. Included explanations for design choices and industry adaptation tips.

### 2026-10-05

#### 27 · 82f7a4a

- **Commit:** `82f7a4aabe9e17281389cea0cebd39ded4bd546c`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-05 23:58:26 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/82f7a4aabe9e17281389cea0cebd39ded4bd546c)

> Update limitations and contribution guidelines in README for user notice before use
> 
> Clarify limitations of the tool and provide guidance for contributions.

### 2026-10-06

#### 28 · 3bd7554

- **Commit:** `3bd75549318c839c7be5e71380ee1df589f472ce`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-06 23:54:13 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3bd75549318c839c7be5e71380ee1df589f472ce)

> Update the testing and evaluation report for user easier to access to the conclusions, limitations, and recommendations for future improvements.
> 
> Updated the testing and evaluation report with new sections and detailed results from automated tests.

#### 29 · a9a8d50

- **Commit:** `a9a8d5007d321422c22d17817cb535ca97c9097a`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-06 23:59:41 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/a9a8d5007d321422c22d17817cb535ca97c9097a)

> Refine workflow documentation  for readiness improvement
> 
> Updated workflow documentation for clarity and consistency, including formatting changes and additional details in the development and release processes.

### 2026-10-10

#### 30 · 7f09f3e

- **Commit:** `7f09f3e6be58dd7a98c560693003c97b9660dfb6`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-10 23:37:58 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/7f09f3e6be58dd7a98c560693003c97b9660dfb6)

> Revise workflow documentation and user instructions for clarity and structure 
> 
> Updated workflow documentation for clarity and structure.

#### 31 · e07ea6c

- **Commit:** `e07ea6ce6f7f0a7f2d6f95e42b739b272aad20a7`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-10 23:57:11 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e07ea6ce6f7f0a7f2d6f95e42b739b272aad20a7)

> Update workflow documentation for data import and release
> 
> Clarified the data import process and updated the release process steps to include changelog updates and testing.

### 2026-10-22

#### 32 · ac54bb9

- **Commit:** `ac54bb909fe8f073b07f4f23bcae44bffe4057c3`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-22 00:20:06 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ac54bb909fe8f073b07f4f23bcae44bffe4057c3)

> Add bilingual summary so owners can interpret cash and profit
> 
> Explain how the prepared OPC AI prototype distinguishes cash surplus, accounting net profit, net margin and cash runway, so owner-operated businesses can read the example without confusing cash with earnings.
> 
> Describe the synthetic scenario, forecast assumptions, local validation scope and unimplemented features so readers can judge what the demo does and what still needs verification.
> 
> Publish only docs/TECHNICAL_SUMMARY.md. Label the matching application, data, figures, English/PDF versions and evaluation artifacts as pending upload, with plain-path references instead of unavailable attachment links.

### 2026-10-23

#### 33 · 097e045

- **Commit:** `097e045d1bb179d0ac885dc9144f4816c10bf6ad`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-23 00:30:29 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/097e045d1bb179d0ac885dc9144f4816c10bf6ad)

> Clarify demo versions and setup so owners can try the dashboard
> 
> Rewrite the README in Chinese-first, English-second sections so owners can understand the dashboard's purpose, financial measures, and limits.
> 
> Distinguish the published manufacturing demo from the locally prepared OPC AI prototype, and label its application, data, screenshots, and evaluation files as pending upload.
> 
> Fix the repository-folder and CSV-template instructions and link to available files so readers can follow setup without missing attachments or unavailable npm commands.
> 
> This commit updates README.md only; it does not publish new application features.

#### 34 · 8e20169

- **Commit:** `8e2016934daff5ee692a4073a97829958ec0a25d`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-23 00:46:13 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/8e2016934daff5ee692a4073a97829958ec0a25d)

> Publish prepared README so owners can review the full OPC AI prototype
> 
> Replace the staged-publication README with the previously prepared Chinese-first, English-second README from the original open-source package, without editing its text.
> 
> Give owners the complete feature overview, cash-versus-profit example, setup instructions, validation scope, and project map in that document.
> 
> This commit replaces README.md only. The matching application and supporting files remain pending upload.

#### 35 · 9deb102

- **Commit:** `9deb102d235f43c7dc07dfa80e232dc2729d1892`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-23 01:01:24 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/9deb102d235f43c7dc07dfa80e232dc2729d1892)

> Add deployment guides so owners can preview and publish the dashboard
> 
> Publish the previously prepared Chinese-first, English-second deployment documents without changing their text.
> 
> Replace DEPLOY.md with the guide entry point and add docs/DEPLOYMENT.md so readers can find local preview instructions, GitHub Pages setup, and steps for recording a verified deployment.
> 
> This commit publishes documentation only. The matching application, preview scripts, workflow, and deployment-record template remain pending upload; no hosting settings are changed or successful deployment claimed.

### 2026-10-26

#### 36 · 0f9a83b

- **Commit:** `0f9a83b478ba161e0f7b24484fbe0f46d37978df`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-26 21:56:14 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0f9a83b478ba161e0f7b24484fbe0f46d37978df)

> Add steps that show the owner how to preview the dashboard locally and publish it on GitHub Pages
> 
> Replace the previous DEPLOY.md with a bilingual walkthrough of local preview, repository status, Pages setup, and release recording.
> 
> Written for the repository owner: each step names what to open and what a correct result looks like.
> 
> Updated deployment instructions for the Youshu static prototype, including local preview setup and GitHub Pages configuration.

#### 37 · ce79a3c

- **Commit:** `ce79a3cebc6fe61d953e4b9b3534fb7f7c6be7c8`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-10-26 23:07:19 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ce79a3cebc6fe61d953e4b9b3534fb7f7c6be7c8)

> Replace TEST.md with a 28-check report that separates verified results from untested areas
> 
> Cover scenario shape, cash history, the accrual bridge, statements, forecast boundaries, 120 detail types, CSV output, interactions, and source structure.
> 
> Note the 28 checks ran locally on Node.js 23 and 24, and that the Node.js 22/24 Actions matrix is supplied but has not run.

### 2026-11-01

#### 38 · 3d096cf

- **Commit:** `3d096cf7ec61218f69b2ec96c315126fa6ab288e`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:02:14 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3d096cf7ec61218f69b2ec96c315126fa6ab288e)

> Delete docs/template.csv

#### 39 · ddb04a9

- **Commit:** `ddb04a97e3c6f52ae96d6c9ccc4e63d7902c684c`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:02:52 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ddb04a97e3c6f52ae96d6c9ccc4e63d7902c684c)

> Delete docs/TECHNICAL_SUMMARY.md

#### 40 · 5623caa

- **Commit:** `5623caaccd0cdaabbc1d29161a4da4eb83249419`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:03:35 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/5623caaccd0cdaabbc1d29161a4da4eb83249419)

> Delete docs/DEPLOYMENT.md

#### 41 · b7625d2

- **Commit:** `b7625d2b76709469f5ce6667018a1d9354869520`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:06:37 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/b7625d2b76709469f5ce6667018a1d9354869520)

> Create assets folder

#### 42 · ff6ceee

- **Commit:** `ff6ceee04c64828cb7bbe41990e9502f8921c508`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:06:55 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ff6ceee04c64828cb7bbe41990e9502f8921c508)

> Delete assets/folder

#### 43 · 098a91f

- **Commit:** `098a91f7edb8a680185f7ea29dbe096228f1847a`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:14:52 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/098a91f7edb8a680185f7ea29dbe096228f1847a)

> Enhance workflow documentation for user guidance
> 
> Updated workflow documentation to clarify data handling and user instructions.

#### 44 · aa71399

- **Commit:** `aa71399e0e27954e2a5ac8f4c6e4b48ca89acd70`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:17:04 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/aa71399e0e27954e2a5ac8f4c6e4b48ca89acd70)

> Delete docs/design.md

#### 45 · c9adf3e

- **Commit:** `c9adf3e56298214e4be698ebc7816e9649400505`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:19:52 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/c9adf3e56298214e4be698ebc7816e9649400505)

> Add evaluation report so users can review test coverage and limitations
> 
> This document provides a comprehensive evaluation of version 0.3.1, detailing the scope of functional checks, results, and validation boundaries. It includes both English and Chinese documentation for better accessibility.

#### 46 · dd65c1c

- **Commit:** `dd65c1c01319dcb398e60bab872327c6e78e78c2`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:25:59 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/dd65c1c01319dcb398e60bab872327c6e78e78c2)

> Add deployment instructions so users can run and host the app
> 
> Updated deployment instructions, including local usage and static hosting guidelines.

#### 47 · 1fab3b0

- **Commit:** `1fab3b051bd81ec2628845d5a20dfe45f1855bc7`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:26:45 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/1fab3b051bd81ec2628845d5a20dfe45f1855bc7)

> Delete TEST.md

#### 48 · 4e8bea3

- **Commit:** `4e8bea36bc9b72fdefe2b70c9504ced133f52ecc`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:27:24 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/4e8bea36bc9b72fdefe2b70c9504ced133f52ecc)

> Delete index.html

#### 49 · 7933c62

- **Commit:** `7933c62227ea127fcbdfba0bbf4888b7777aac08`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:29:08 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/7933c62227ea127fcbdfba0bbf4888b7777aac08)

> Update dashboard so users can explore examples and create personal reports
> 
> latest version

#### 50 · ddd0a09

- **Commit:** `ddd0a095eddeb22c3db1631768a25bdafd65b243`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:30:42 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ddd0a095eddeb22c3db1631768a25bdafd65b243)

> Create file

#### 51 · 8bbdf22

- **Commit:** `8bbdf22f2771c412a2128b54eb4c0dcb35c3522c`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:34:04 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/8bbdf22f2771c412a2128b54eb4c0dcb35c3522c)

> Add local processing components so users can turn statements into reports

#### 52 · 54952ce

- **Commit:** `54952ce893a667c4e648f4a300a01103ec60b2c2`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:36:25 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/54952ce893a667c4e648f4a300a01103ec60b2c2)

> Create file

#### 53 · 181e9fb

- **Commit:** `181e9fb58ff02833caf4e3427c8273f1d4e1ae53`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:36:44 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/181e9fb58ff02833caf4e3427c8273f1d4e1ae53)

> Delete assets/file

#### 54 · 960dffd

- **Commit:** `960dffd9d8ec72ce74b813888ed121c2ac83a75c`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:38:35 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/960dffd9d8ec72ce74b813888ed121c2ac83a75c)

> Add financial templates to make data preparation and imports easier

#### 55 · aab2119

- **Commit:** `aab2119abb84a90334123cbffe2d06aa0e6a697c`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:44:05 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/aab2119abb84a90334123cbffe2d06aa0e6a697c)

> Rename evaluation.md to EVALUATION.md

#### 56 · 373e5fc

- **Commit:** `373e5fcff53b52b761aaa87a0d3021f1b7afe129`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:46:14 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/373e5fcff53b52b761aaa87a0d3021f1b7afe129)

> Rename workflow.md to WORKFLOW.md

#### 57 · 2628cdf

- **Commit:** `2628cdf8a7e9511d98427be85a32ffcf82cbf00b`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:54:31 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/2628cdf8a7e9511d98427be85a32ffcf82cbf00b)

> Revise README so users can understand the app and get started
> 
> Updated the README to reflect new version and features, including usage instructions and project documentation.

#### 58 · 65ba718

- **Commit:** `65ba7188f59bbf867c0b6995837328d9030474a9`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:56:33 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/65ba7188f59bbf867c0b6995837328d9030474a9)

> Add files via upload

#### 59 · f71ff63

- **Commit:** `f71ff6382e256b2c0e692db8550fd015ecf01966`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 19:56:55 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/f71ff6382e256b2c0e692db8550fd015ecf01966)

> Delete youshu-github-v0.3.1-bilingual.zip

#### 60 · 002a54a

- **Commit:** `002a54aa76833e56f4d71fdee9cea6f19f0ef711`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 20:00:13 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/002a54aa76833e56f4d71fdee9cea6f19f0ef711)

> Release Youshu v0.3.1 with statement imports, financial reports, and bilingual documentation for user deployment

#### 61 · 9147e9b

- **Commit:** `9147e9b2fb2c2fe271c7e1bb684e62fda66102cb`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 20:09:06 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/9147e9b2fb2c2fe271c7e1bb684e62fda66102cb)

> Enhance README with clearer descriptions and download link
> 
> Updated descriptions for clarity and added download link for the zip file.

#### 62 · 31a25e4

- **Commit:** `31a25e4531d803fbd1a7c452d75d6519923855dc`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 20:11:29 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/31a25e4531d803fbd1a7c452d75d6519923855dc)

> Update README description for better clarity
> 
> Refine the description for clarity and professionalism.

#### 63 · 5aeaee6

- **Commit:** `5aeaee6c5e4237238abd842e5d6bf7cb55a1b8f5`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 20:22:52 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/5aeaee6c5e4237238abd842e5d6bf7cb55a1b8f5)

> Update README with grammar fixes and images
> 
> Corrected grammar and added additional images to the README.

#### 64 · eaadb8b

- **Commit:** `eaadb8be3bedd1ff10fda839d89ea6ca1b936470`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 20:23:21 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/eaadb8be3bedd1ff10fda839d89ea6ca1b936470)

> Update README.md by removing an image
> 
> Removed an image and updated the README content for clarity.

#### 65 · bd4dd64

- **Commit:** `bd4dd64262d0d151477ae9119ba78de7be06ae30`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 20:36:20 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/bd4dd64262d0d151477ae9119ba78de7be06ae30)

> Add additional screenshots to README
> 
> Added two new images to the README file.

#### 66 · 86cf00d

- **Commit:** `86cf00dafb5bf21d098584ec2e0692e5f49cff46`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 20:53:46 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/86cf00dafb5bf21d098584ec2e0692e5f49cff46)

> Revise Commit History for clarity and updates
> 
> Updated commit history document to reflect changes and enhancements made in the project, including version details and submission summaries.

#### 67 · 0b01624

- **Commit:** `0b01624b5bdd5a7957433d5b7bfac73c7359e509`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-01 21:33:30 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0b01624b5bdd5a7957433d5b7bfac73c7359e509)

> Update commit history document

### 2026-11-02

#### 68 · 8e48d35

- **Commit:** `8e48d3557e9de39f53d3ec5f0f09ea9330833add`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-02 18:49:57 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/8e48d3557e9de39f53d3ec5f0f09ea9330833add)

> Explain how to explore sample businesses and build a report from statements

#### 69 · e0cc130

- **Commit:** `e0cc130ff72d048a5ab163e309fe034c9e943fe5`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-02 19:00:10 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e0cc130ff72d048a5ab163e309fe034c9e943fe5)

> Add README visuals so users can preview reports and follow the setup steps
> 
> Publish the Chinese and English covers and GIFs for sample businesses, statement imports, the cash-flow forecast, and opening the app. Store each asset at the path already referenced by the README.

### 2026-11-17

#### 70 · bf2b5f0

- **Commit:** `bf2b5f0f65add75797e7c08f530d2a32e6b25be0`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-17 20:44:12 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/bf2b5f0f65add75797e7c08f530d2a32e6b25be0)

> Put English first in six bilingual project documents
> 
> Move the English sections ahead of Chinese in README, Commit History, deployment, workflow, evaluation, and third-party component overview. Update history navigation and positional references while preserving all original commit messages.
> 
> Keep third-party license files, application files, and the downloadable ZIP unchanged.

#### 71 · 9b3db4f

- **Commit:** `9b3db4fd77c25a47bf0cf4b47fcc469142a9f639`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-17 20:48:59 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/9b3db4fd77c25a47bf0cf4b47fcc469142a9f639)

> Delete templates/file

#### 72 · d7024b2

- **Commit:** `d7024b2054ecd3d0d03f9c091dd8a3c46b5ffa32`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-17 21:05:46 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/d7024b2054ecd3d0d03f9c091dd8a3c46b5ffa32)

> Refresh commit history through November 17, 2026
>
> Document all 71 commits through 9b3db4f with complete original messages, author accounts, full hashes and China Standard Time timestamps. Update the English-first bilingual summaries to seven periods and preserve the historical version notes.
>
> Keep the snapshot cutoff explicit; this documentation update is outside the 71 recorded commits.

### 2026-11-19

#### 73 · 0a8a54a

- **Commit:** `0a8a54a990f24e5b1886ce3c0f22ef77e0ba1c1a`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-19 19:36:06 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0a8a54a990f24e5b1886ce3c0f22ef77e0ba1c1a)

> Let users explore examples and read their own reports in English or Chinese
>
> Add a language switch to both report views and remember the reader's choice. Translate chart labels, financial statements, transaction details, and exports while preserving names and descriptions from imported statements so readers can match entries to the originals.
>
> Update the README and offline download so visitors can open the bilingual app from the existing download link.

#### 74 · a99f930

- **Commit:** `a99f930f69681480f9556d5101296e67aa2b0908`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-19 21:30:13 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/a99f930f69681480f9556d5101296e67aa2b0908)

> Add English and Chinese demos so readers can preview a report before importing statements

#### 75 · 9767423

- **Commit:** `97674238d7607438e1bcbc20093e0a24d9d409ec`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-19 22:53:37 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/97674238d7607438e1bcbc20093e0a24d9d409ec)

> Document bilingual reports and demos so readers can trace both changes to their commits
>
> Extend the English and Chinese summaries and original message archive from 71 to 74 commits through a99f930. Include the previous history refresh along with links to the bilingual interface and README demos.

### 2026-11-26

#### 76 · 55ebf58

- **Commit:** `55ebf584467ed745352dad642397352ee40b76e3`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-26 21:12:14 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/55ebf584467ed745352dad642397352ee40b76e3)

> Import Bank of America checking PDFs so users can track cash flow in USD
>
> Read transactions from text-based monthly statements on the user's device.
> Check receipts and payments against section totals and the printed opening
> and closing balances before adding them to the ledger.
>
> Keep USD and CNY in separate ledgers, skip repeated statement imports,
> and carry the currency through English and Chinese reports, exports and
> backup restoration.

#### 77 · 44c076a

- **Commit:** `44c076af3510378a6ace5dfbbc7a377f439e49f8`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-26 21:14:27 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/44c076af3510378a6ace5dfbbc7a377f439e49f8)

> Publish the bilingual v0.4.0 download so users can open USD reports offline
>
> Link both README download buttons to the checked release package and show
> Bank of America users how to review monthly statements in a separate USD
> ledger. Update the English and Chinese commit history through the import
> feature so readers can trace the change to its source.

#### 78 · 313dbc1

- **Commit:** `313dbc1578cd6f8c0cdb04308cb49ac595e089c4`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-26 21:46:43 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/313dbc1578cd6f8c0cdb04308cb49ac595e089c4)

> Restore the previous README so readers see the pre-release project guide
>
> Restore the README text, bilingual demos and v0.3.1 download link from before the v0.4.0 documentation update. The Bank of America importer and v0.4.0 archive remain available in the repository.

#### 79 · a25d0ee

- **Commit:** `a25d0ee94600f1081d9423c674e226aa7beb349e`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-26 21:48:19 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/a25d0ee94600f1081d9423c674e226aa7beb349e)

> Record the README restoration so readers can trace the download link change

#### 80 · 7009d1d

- **Commit:** `7009d1d78f9f7dfdbe7d748eb8b9af31163de18b`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-26 22:18:39 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/7009d1d78f9f7dfdbe7d748eb8b9af31163de18b)

> Name supported banks in the README so readers can recognize their statements
>
> List BOA, BOB and CMB in the English opening sentence and use the WeChat Pay name for payment statements.

#### 81 · ad664f1

- **Commit:** `ad664f1ac500a2d196f859f4036287c4bafe2742`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-26 22:23:52 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ad664f1ac500a2d196f859f4036287c4bafe2742)

> Record the README bank list so readers can trace the wording change

### 2026-11-27

#### 82 · b4b5715

- **Commit:** `b4b57154340a02112355e58b595370529424a169`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-27 00:01:08 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/b4b57154340a02112355e58b595370529424a169)

> Retire the v0.3.1 ZIP so testers download the current Youshu app
>
> Remove the superseded archive from the default branch and point both README download links, file names and extraction instructions to the bilingual v0.4.0 package.

#### 83 · 37c4214

- **Commit:** `37c4214bf81627c1cceaced25116ad2885fb8501`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-11-27 00:03:53 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/37c4214bf81627c1cceaced25116ad2885fb8501)

> Bundle the current guide and project files for a complete v0.4.0 download
>
> Include the approved bilingual README, commit history and the two configuration files carried forward from the prior public package. Verify the unpacked application reads sample USD and CNY statements offline.

### 2026-12-13

#### 84 · 3b75c38

- **Commit:** `3b75c3895e86a77cf2826325b15fa982c849f468`
- **Author account:** [Zidiefeng](https://github.com/Zidiefeng)
- **Committed:** 2026-12-13 15:54:48 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3b75c3895e86a77cf2826325b15fa982c849f468)

> Add Plaid as a bank source via a converter to the cash ledger format
>
> Local server.mjs (Plaid sandbox link/exchange/accounts/transactions sync, mock fixture when no keys),
> assets/plaid-convert.js, Connect bank (Plaid) button, tests, .env.example.
>
> Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

#### 85 · 4f41b83

- **Commit:** `4f41b83807e18e9752eadf6603a93c1ea3b14f02`
- **Author account:** [Zidiefeng](https://github.com/Zidiefeng)
- **Committed:** 2026-12-13 16:26:57 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/4f41b83807e18e9752eadf6603a93c1ea3b14f02)

> Map Plaid categories onto the app's own Chinese categories
>
> Software/cloud, rent, fees and food land in the categories her report already uses,
> so the Chinese report has no English names and fixed spending is no longer 0%.
> Account names drop the Plaid prefix. Tests cover the mapping; README test command fixed.
>
> Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

#### 86 · 5232d69

- **Commit:** `5232d69479b80f1c4cb092e09130df2fec2cc3f3`
- **Author account:** [Zidiefeng](https://github.com/Zidiefeng)
- **Committed:** 2026-12-13 16:26:57 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/5232d69479b80f1c4cb092e09130df2fec2cc3f3)

> Plaid import without file wording; one Chinese/English button with inline errors
>
> Import is labelled "Plaid · &lt;bank&gt;" (no made-up csv name); the upload card, file settings,
> PDF tip and required account field are hidden for it. The button follows the language
> switch, shows errors inline, and stays reachable once a report exists. Adds
> REMAINING-FOR-YUCHEN.md.
>
> Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

#### 87 · 38e3749

- **Commit:** `38e3749fceafd86948911b41cc7f9dd8fea9ee01`
- **Author account:** [Zidiefeng](https://github.com/Zidiefeng)
- **Committed:** 2026-12-13 16:29:56 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/38e3749fceafd86948911b41cc7f9dd8fea9ee01)

> Keep the server up when a Plaid API call fails
>
> The 200 header was written before the handler ran, so any thrown error
> (bad keys, bad JSON) wrote headers twice and crashed the process.
>
> Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

#### 88 · 6c411e0

- **Commit:** `6c411e06715b13cfda037dce9617def51bf68c82`
- **Author account:** [Zidiefeng](https://github.com/Zidiefeng)
- **Committed:** 2026-12-13 16:57:56 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82)

> Plaid: connect always links a new bank, linked-bank list with inline disconnect
>
> - Connect always opens Plaid Link; data pull merges all linked banks without duplicate accounts or transactions.
> - /api/plaid/status lists {itemId, institution, accountCount} (no tokens); account count cached at link time.
> - /api/plaid/remove calls Plaid /item/remove and deletes the item from the store.
> - PLAID_STORE override; mock mode adds fake items via /api/plaid/mock-link and never uses .plaid/items.json.
> - Tests for merge/dedupe, store remove and mock server routes; node --test plaid/ works.
>
> Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

#### 89 · 0d0cbed

- **Commit:** `0d0cbedbd41c4fc4db237c88fb77eb27b80270ec`
- **Author account:** [Zidiefeng](https://github.com/Zidiefeng)
- **Committed:** 2026-12-13 17:09:55 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0d0cbedbd41c4fc4db237c88fb77eb27b80270ec)

> README rewrite (Chinese + English), PolyForm Noncommercial 1.0.0 license
>
> Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

#### 90 · fc80c0a

- **Commit:** `fc80c0a696aa61aa8daadf35fdd01be604003ef8`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-12-13 23:15:29 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/fc80c0a696aa61aa8daadf35fdd01be604003ef8)

> Merge pull request #1 from Zidiefeng/cc/plaid
>
> 接入 Plaid 作为银行数据来源（仅现金账户）+ README 重写 + 协议（PolyForm Noncommercial）

#### 91 · 57cd153

- **Commit:** `57cd1532630a6510972008017094d061520ddfc4`
- **Author account:** [Zidiefeng](https://github.com/Zidiefeng)
- **Committed:** 2026-12-13 23:37:38 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/57cd1532630a6510972008017094d061520ddfc4)

> Docs: v0.5.0, ZIP is statements-only v0.4.0, DEPLOY.md explains Plaid needs the local server
>
> Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

#### 92 · e711d7d

- **Commit:** `e711d7d0a7650079e936164484ba140aaa039de0`
- **Author account:** [MirandaZhao](https://github.com/MirandaZhao)
- **Committed:** 2026-12-13 23:42:42 UTC+08:00
- **Source:** [View commit and changes](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e711d7d0a7650079e936164484ba140aaa039de0)

> Merge pull request #2 from Zidiefeng/cc/readme-notes
>
> 说明更新：版本号 v0.5.0、ZIP 说明、DEPLOY.md 加 Plaid

---

## 中文

**2026 年 9 月 22 日至 12 月 13 日 · `main` 分支共 92 条提交** · [查看原始提交记录](#original-commit-messages)

有数帮助一人公司创始人和小微企业主掌握现金收支。企业主可以通过 Plaid 一次导入多家受支持的美国银行账户的已入账交易，也可以手动上传银行账单。点击月度汇总即可追溯具体交易，调整收入、支出或客户付款时间可以看到未来六个月的现金余额变化，方便提前安排资金。

- 仓库 · [MirandaZhao/small-business-and-opc-financial-reports](https://github.com/MirandaZhao/small-business-and-opc-financial-reports)
- 截止提交 · [e711d7d0a7650079e936164484ba140aaa039de0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e711d7d0a7650079e936164484ba140aaa039de0) · 北京时间 2026-12-13 23:42:42
- 作者账号 · MirandaZhao 85 条（含 2 次合并），Zidiefeng 7 条。

### 企业主如何核对现金流

| 操作 | 用途 |
| --- | --- |
| [连接银行](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82) | 通过 Plaid 获取已关联账户的交易，省去逐家下载文件的步骤。 |
| [手动上传](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/002a54aa76833e56f4d71fdee9cea6f19f0ef711) | 无需连接银行，直接导入 CSV、Excel 或 PDF 文件。 |
| [核对总额](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/55ebf584467ed745352dad642397352ee40b76e3) | 核对美国银行（Bank of America）账单汇总金额，跳过重复导入。 |
| [追溯明细](README.md#现金报告示例) | 点击支出分类，查看哪些付款导致当月开支增加。 |
| [提前安排支出](README.md#客户晚付-30-天会怎样) | 查看客户晚付 30 天时，哪个月的预计现金余额最低。 |

### 开发阶段概览

| 时间（2026 年） | 提交数 | 原始记录 | 功能与用途 |
| --- | ---: | --- | --- |
| 12 月 13 日 | 9 | [84–92](#84--3b75c38) | [通过 Plaid 一次导入多家银行的交易](#zh-84) |
| 11 月 27 日 | 2 | [82–83](#82--b4b5715) | [用同一个下载包离线试用有数](#zh-82) |
| 11 月 26 日 | 6 | [76–81](#76--55ebf58) | [用银行账单汇总金额核对导入的交易](#zh-76) |
| 11 月 19 日 | 3 | [73–75](#73--0a8a54a) | [中英文切换时保留银行原始交易说明](#zh-73) |
| 11 月 17 日 | 3 | [70–72](#70--bf2b5f0) | [查找项目指南并追溯代码变更](#zh-70) |
| 11 月 02 日 | 2 | [68–69](#68--8e48d35) | [导入个人账单前预览示例报告](#zh-68) |
| 11 月 01 日 | 30 | [38–67](#38--3d096cf) | [在本机把账单整理成现金报告](#zh-38) |
| 10 月 26 日 | 2 | [36–37](#36--0f9a83b) | [核对财务计算的测试范围](#zh-36) |
| 10 月 22 日至 10 月 23 日 | 4 | [32–35](#32--ac54bb9) | [区分账面利润与手头现金](#zh-32) |
| 09 月 28 日至 10 月 10 日 | 16 | [16–31](#16--3dfa0eb) | [核查财务评分的计算方法](#zh-16) |
| 09 月 22 日 | 15 | [01–15](#01--4e0e0e6) | [体验示例报告和六个月现金流预测](#zh-01) |
| **合计** | **92** | **01–92** | |

<a id="zh-84"></a>

### 2026-12-13 · 通过 Plaid 一次导入多家银行的交易

- Zidiefeng 开发了 Plaid 接口。企业主授权后，一次就能导入多家受支持银行的已入账美元交易，省去逐家下载、整理文件的步骤。 [3b75c38](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3b75c3895e86a77cf2826325b15fa982c849f468)、[6c411e0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82)
- 系统检查重复连接的账户和重复交易。银行直连和手动上传共用核对页面，企业主可以在入账前检查明细。 [3b75c38](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3b75c3895e86a77cf2826325b15fa982c849f468)、[6c411e0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82)
- 修正房租、软件费用等分类，解决固定支出占比误显示为 0% 的问题，让企业主更容易估算每月要预留的资金。 [4f41b83](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/4f41b83807e18e9752eadf6603a93c1ea3b14f02)
- 用户可以单独断开某家银行。导入失败时，页面提供中英文错误提示，用户无需重启服务即可重试。 [5232d69](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/5232d69479b80f1c4cb092e09130df2fec2cc3f3)、[38e3749](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/38e3749fceafd86948911b41cc7f9dd8fea9ee01)、[6c411e0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82)
- MirandaZhao 将 Plaid 接口和配置说明合并到主分支。v0.5.0 通过本地服务连接银行，v0.4.0 下载包仍可离线导入账单。 [0d0cbed](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0d0cbedbd41c4fc4db237c88fb77eb27b80270ec)、[fc80c0a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/fc80c0a696aa61aa8daadf35fdd01be604003ef8)、[57cd153](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/57cd1532630a6510972008017094d061520ddfc4)、[e711d7d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e711d7d0a7650079e936164484ba140aaa039de0)

<a id="zh-82"></a>

### 2026-11-27 · 用同一个下载包离线试用有数

- MirandaZhao 将中英文下载入口统一指向 v0.4.0，避免用户按新版指引下载到旧版应用。 [b4b5715](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/b4b57154340a02112355e58b595370529424a169)
- 下载包包含应用、使用指南和配置文件。解压后的应用可离线读取美元和人民币示例账单。 [37c4214](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/37c4214bf81627c1cceaced25116ad2885fb8501)

<a id="zh-76"></a>

### 2026-11-26 · 用银行账单汇总金额核对导入的交易

- 有数在本机读取美国银行（Bank of America）美元支票账户文字版月结单，核对各项收付款合计及期初、期末余额，帮助发现漏读的交易。 [55ebf58](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/55ebf584467ed745352dad642397352ee40b76e3)
- 重复导入同一份账单时会跳过已导入的记录，避免重复计算。美元与人民币分账保存，恢复备份时也保留币种。 [55ebf58](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/55ebf584467ed745352dad642397352ee40b76e3)
- 双语指南列出支持的银行和支付平台，并说明如何离线打开美元报告。 [44c076a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/44c076af3510378a6ace5dfbbc7a377f439e49f8)、[7009d1d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/7009d1d78f9f7dfdbe7d748eb8b9af31163de18b)

<a id="zh-73"></a>

### 2026-11-19 · 中英文切换时保留银行原始交易说明

- 报表、图表和导出文件支持中英文切换。银行原始名称和交易说明保持不变，方便用户把报告里的付款与原账单逐笔对照。 [0a8a54a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0a8a54a990f24e5b1886ce3c0f22ef77e0ba1c1a)
- 应用记住用户的语言偏好。用户也可以先看双语演示，熟悉报表中的各项名称。 [0a8a54a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0a8a54a990f24e5b1886ce3c0f22ef77e0ba1c1a)、[a99f930](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/a99f930f69681480f9556d5101296e67aa2b0908)

<a id="zh-70"></a>

### 2026-11-17 · 查找项目指南并追溯代码变更

- 六份双语指南将英文放在前面，方便英文读者查找安装步骤、数据处理说明和测试结果。 [bf2b5f0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/bf2b5f0f65add75797e7c08f530d2a32e6b25be0)
- 每条提交记录附有作者账号、时间和提交编号，读者可以从摘要查看具体修改。 [d7024b2](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/d7024b2054ecd3d0d03f9c091dd8a3c46b5ffa32)

<a id="zh-68"></a>

### 2026-11-02 · 导入个人账单前预览示例报告

- 指南先演示如何查看虚构企业，再说明如何用个人账单生成报告，用户可以先试用再决定是否导入自己的数据。 [8e48d35](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/8e48d3557e9de39f53d3ec5f0f09ea9330833add)
- 简短动画展示如何打开应用、导入账单和查看预测，用户可按步骤对照操作。 [e0cc130](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e0cc130ff72d048a5ab163e309fe034c9e943fe5)

<a id="zh-38"></a>

### 2026-11-01 · 在本机把账单整理成现金报告

- MirandaZhao 增加了在浏览器内读取 CSV、Excel 和 PDF 文件的功能。企业主可以在本机生成报告，无需把原始账单传到网站。 [8bbdf22](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/8bbdf22f2771c412a2128b54eb4c0dcb35c3522c)、[002a54a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/002a54aa76833e56f4d71fdee9cea6f19f0ef711)
- 财务模板展示交易数据的排列方式，方便用户按示例整理自己的表格。 [960dffd](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/960dffd9d8ec72ce74b813888ed121c2ac83a75c)
- 解压后在浏览器中即可查看示例和创建报告，无需安装或注册。 [7933c62](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/7933c62227ea127fcbdfba0bbf4888b7777aac08)、[002a54a](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/002a54aa76833e56f4d71fdee9cea6f19f0ef711)
- 双语测试报告列出已检查的功能及范围，方便查找仍需核实的项目。 [c9adf3e](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/c9adf3e56298214e4be698ebc7816e9649400505)

<a id="zh-36"></a>

### 2026-10-26 · 核对财务计算的测试范围

- MirandaZhao 记录了 28 项本地检查，涵盖现金余额、预测边界和导出数字，并注明仍待检查的部分。 [ce79a3c](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ce79a3cebc6fe61d953e4b9b3534fb7f7c6be7c8)
- 部署指南逐步展示本地预览结果，便于发布前发现设置问题。 [0f9a83b](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/0f9a83b478ba161e0f7b24484fbe0f46d37978df)

<a id="zh-32"></a>

### 2026-10-22 至 2026-10-23 · 区分账面利润与手头现金

- 示例解释了盈利企业为什么还可能缺钱。销售收入可以在客户支付发票前确认，但到期账单仍需用手头现金支付。 [ac54bb9](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ac54bb909fe8f073b07f4f23bcae44bffe4057c3)
- 双语指南区分当时可用的演示与待上传的原型文件，让用户能用现有文件完成操作。 [097e045](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/097e045d1bb179d0ac885dc9144f4816c10bf6ad)、[9deb102](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/9deb102d235f43c7dc07dfa80e232dc2729d1892)

<a id="zh-16"></a>

### 2026-09-28 至 2026-10-10 · 核查财务评分的计算方法

- 设计文档公开评分公式和阈值，方便企业主查明预警原因，判断标准是否适合本企业。 [fe19175](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/fe19175406ee3b3392afaf6a08fd438c82c07eda)、[09859b8](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/09859b8cc8f9640cf39c32eae898ca581cd38a63)
- 测试说明列出复核现金余额、CSV 导入和评分的步骤，便于定位结果差异。 [75d2030](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/75d2030ced6a23e65e11af2ca68ac49b3f76ae0d)、[3ec6056](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/3ec6056f85a2d76b1dd2852b7d730463431663f2)
- 发布清单把数据导入、测试和变更记录放在一起，便于协作者在分发应用前逐项检查。 [e07ea6c](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e07ea6ce6f7f0a7f2d6f95e42b739b272aad20a7)

<a id="zh-01"></a>

### 2026-09-22 · 体验示例报告和六个月现金流预测

- MirandaZhao 发布示例报告和评分规则，读者可以从风险提示追溯到触发提示的财务数据。 [1eb0a78](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/1eb0a788c36553a8f384a5e51e71db57d67d28bc)、[cf3aa8d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/cf3aa8d01f22d851d3dcc7d684f20194d7bb1f6a)
- 通过调整收入、客户付款时间及弹性支出，企业主可以找出未来六个月中需要多留现金的月份。 [1eb0a78](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/1eb0a788c36553a8f384a5e51e71db57d67d28bc)、[35d5750](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/35d575042032cd7460471c0803b39ba06d5d9b5a)
- 评估清单结合自动化测试和页面检查，同时核对计算结果及其在示例报告中的呈现。 [e7d09f1](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/e7d09f131816067402407846736093fd7120f860)、[cf3aa8d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/cf3aa8d01f22d851d3dcc7d684f20194d7bb1f6a)

### 项目测试记录

以下结果按当时项目记录的日期列出。

| 日期 | 记录内容 | 来源 |
| --- | --- | --- |
| 9 月 22 日 | 版本说明记录了 14 项财务计算测试，全部通过。 | [35d5750](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/35d575042032cd7460471c0803b39ba06d5d9b5a) |
| 10 月 26 日 | 28 项本地检查涵盖现金余额、预测边界、120 类报表明细和 CSV 导出。当时还未运行 GitHub 工作流。 | [ce79a3c](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/ce79a3cebc6fe61d953e4b9b3534fb7f7c6be7c8) |
| 11 月 27 日 | 解压后的 v0.4.0 应用可以离线读取美元和人民币示例账单。 | [37c4214](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/37c4214bf81627c1cceaced25116ad2885fb8501) |
| 12 月 13 日 | 使用模拟银行连接测试多家银行记录合并、去重及单独断开连接。 | [6c411e0](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/commit/6c411e06715b13cfda037dce9617def51bf68c82) |

版本号 1.0.0、v0.3.1、v0.4.0 和 v0.5.0 沿用各阶段项目记录中的名称。

### 历史版本说明原文

以下保留旧版 Commit History.md 中的版本功能说明。它们是当时写入文档的描述，来源链接固定到对应提交，便于追溯；功能和测试表述按原文保留，本次未重新验证。完整历史文档可通过各来源链接查看。

#### v0.3.1 — 2026-11-01

来源：[Commit History.md · 86cf00d](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/blob/86cf00dafb5bf21d098584ec2e0692e5f49cff46/Commit%20History.md)，原文“四、版本节点”中的 0.3.1 小节。

> 当前发布版本，中英双语文档。
> 
> - 支持 CSV、Excel、PDF 账单导入，「我的报告」可多份追加、随时管理导入记录与备份
> - 首页内置虚构示例（星辰AI应用工作室），点击「再来一个」随机切换，无需安装或注册
> - 报告时间范围支持「全部月份」与最近 12 / 6 / 3 / 1 个月，自动跳过缺月
> - 新增 `templates/` 财务模板，降低数据准备与导入门槛
> - 本地处理组件：账单直接在浏览器端转为报告，数据不上传
> - 提供 `youshu-github-v0.3.1-bilingual.zip` 分发包，解压后打开 `index.html` 即可使用

#### 1.0.0 — 2026-09-22

来源：[首次提交的 Commit History.md · 35d5750](https://github.com/MirandaZhao/small-business-and-opc-financial-reports/blob/35d575042032cd7460471c0803b39ba06d5d9b5a/Commit%20History.md)。

> 首个公开版本。
> 
> - 七个页面：财务总览、收入分析、现金流、应收账款、财务报表、分析建议、数据管理
> - 五维健康评分与规则式风险预警
> - 未来 6 个月现金沙盘推演（收入、回款、弹性支出三个滑块）
> - CSV 导入与数据质量检查
> - 计算引擎自动化测试 14 项，全部通过
