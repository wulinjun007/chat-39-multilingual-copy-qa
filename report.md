# 对话 39｜资产 69 多语言商业文案与质量检查库：「护照签证页·出入境印章」— 完整报告

在线页面：https://wulinjun007.github.io/chat-39-multilingual-copy-qa/  
仓库：https://github.com/wulinjun007/chat-39-multilingual-copy-qa  
来源对话：用户 Grok 对话「多语言商业文案资源与质量检查库」（导出于 /workspace/grok_chats/39.md）

> **数据来源说明**：需求来自这段 Grok 对话（来源：用户 Grok 对话，未独立核验）。对话说生成了《资产69_多语言商业文案与质量检查库.md》（8.8 KB）和《资产69_术语表.csv》（1.8 KB）两个附件，但附件内容不在导出里，无法打开核对。本站的促销文案、术语表和 12 条错误样本是我重新写的原创示例；只有按钮词“รับเลย / Nhận ngay / Klaim sekarang”取自对话。泰语、越南语、印尼语译文都是参考示例，**未经目标语言母语者确认**，和对话自己的声明一致。格式由浏览器 / Node 自带的 Intl 现场计算，Intl 的数据来自 Unicode CLDR。价格、长度阈值标「建议值」，判断标「推断」。时间均为上海时间。

## 01 需求重写

### 专家 4 问

| 问题 | 回答 |
|---|---|
| 谁会用这个库？ | 做海外活动页、优惠券、领取按钮的运营和前端，尤其是要同时上中文、英语、泰语、越南语、印尼语的团队（推断）。 |
| 最容易出错的是什么？ | 金额和日期的格式（分隔符、货币符号位置、佛历）、条件被漏掉或弱化（“每人限领 1 次”“仅限新用户”）、按钮太长。对话把重点放在时间、数字、金额、活动规则、领取条件、限制条款和按钮操作，本站照此设计。 |
| “质量检查”能自动到哪一步？ | 格式、数字、占位符、条件词是否出现，可以自动查；语义是否准确、语气是否自然，只能人工，而且要母语者。 |
| 怎么保证不乱标“通过”？ | 按用户要求：无法确认的翻译不得标记为母语审核通过。本站把“母语审核通过”设成必须同时满足：格式无错误、已做语义对照、填写审核人、勾选“我是该语言母语者”、写审核记录、做过界面测试。 |

### 重写后的需求（①–⑤）

① 目标：给五种语言的商业文案一套可检查的格式标准、术语表、错误样本、人工复核流程和界面显示检查标准。  
② 范围：一则虚构促销文案的 5 个段落（活动时间、满减、领取条件、限制条款、按钮）× 5 种语言；12 条构造的错误样本；7 条术语。  
③ 交付物：网页「多语言文案质检台」、本报告、Babel / PyThaiNLP / pofilter 试跑脚本。  
④ 验收：12 条错误样本都被预期规则抓到；25 条参考译文没有 error 级误报；没有母语审核就不能出现“母语审核通过”；页面 HTTP 200。  
⑤ 约束：不使用未经许可的语料；不把机器检查结果说成母语审核；泰 / 越 / 印尼译文标“未经母语者确认”。

### 和 HMI 主线的关系

中等相关。座舱出海同样要做多语言界面：按钮长度、文本膨胀、泰语断行、越南语声调行高，都是 HMI 本地化的常见问题（推断）。本站的“界面显示检查”部分可以作为 HMI 多语言走查清单的参考，但内容是促销文案，不直接放进作品集。

## 02 年薪分层 AI 思维（全部为推断）

| 层级 | 怎么用 AI 做这件事 | 评估闭环 | 对抗检查 | 目标函数 |
|---|---|---|---|---|
| 30–80w | 让 AI 翻译并整理术语表（就是这段对话） | 人眼扫一遍 | 没有 | 交付文件数 |
| 100–300w | 格式规则自动检查 + 错误样本回归 + 复核流程（本站） | 错误样本召回率、参考译文误报率 | 故意放入金额改错、条件漏掉、意思反转的样本 | 漏检率 |
| 500w–千万 | 多语言内容质检平台：术语库、格式规则、母语审核流转、界面截图检查 | 上线后的投诉与返工 | 审核记录可追溯；防止把机器结果当母语审核 | 返工率 |
| 上亿 | 全球化产品的语言质量基础设施 | 各市场转化与合规 | 法律条款必须人工签字 | 上市速度 × 合规 |

注：层级只是思维方式对照，不代表做这件事能挣到对应收入。

## 03 GitHub 仓库核验

核验时间 2026-12-17 18:46 上海时间；通过 GitHub 连接器逐个读取仓库信息与最新提交。许可证为 NOASSERTION 的表示 GitHub 没能自动识别，需看 LICENSE 原文；为空的标“未标注（待核验）”。分数是我按本方向需要打的，属于推断。

权重：适配 40 / 协同 30 / 追踪恢复 20 / 维护许可 10。

| # | 仓库 | ★ | 许可证 | 最新提交（上海时间） | 适配/协同/追踪/维护 | 总分 | 标注 | 用途 | 说明 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | [unicode-org/cldr-json](https://github.com/unicode-org/cldr-json) | 730 | NOASSERTION | 7d2b9cb · 2026-10-27 01:43 | 38 / 27 / 16 / 6 | **87** | 源码或文档可见 | CLDR 的 JSON 版：数字、货币、日期格式数据 | 格式标准的源头；本站用浏览器 Intl（同源 CLDR 数据） |
| 2 | [unicode-org/cldr](https://github.com/unicode-org/cldr) | 1184 | NOASSERTION | 4a097b0 · 2026-12-16 05:43 | 37 / 26 / 16 / 6 | **85** | 源码或文档可见 | CLDR 主仓库（XML） | 与 cldr-json 同源，体积大 |
| 3 | [python-babel/babel](https://github.com/python-babel/babel) | 1474 | BSD-3-Clause | 1ab5412 · 2026-12-15 20:35 | 34 / 25 / 15 / 8 | **82** | 实测通过（与 Intl 有差异） | Python 里按 CLDR 格式化数字、货币、日期 | t1：25 项里 19 项与 Intl 一致；泰语年份用公历、越南语时间在后、Rp 后无空格 |
| 4 | [translate/translate](https://github.com/translate/translate) | 992 | GPL-3.0 | f5e68b7 · 2026-12-17 18:44 | 30 / 24 / 17 / 8 | **79** | 实测受限 | pofilter：PO/XLIFF 译文质量检查 | t3：12 条错误样本标出 11 条，但 20 条参考译文也有 14 条被标；numbers 检查不认本地化后的金额和佛历 |
| 5 | [formatjs/formatjs](https://github.com/formatjs/formatjs) | 14769 | 未标注（待核验） | ad60dad · 2026-12-17 16:20 | 33 / 26 / 14 / 5 | **78** | 源码或文档可见 | JS 国际化：Intl 的 polyfill 与消息格式 | 许可证字段为空，待核验 |
| 6 | [i18next/i18next](https://github.com/i18next/i18next) | 8673 | MIT | cd57779 · 2026-12-15 23:28 | 28 / 27 / 14 / 9 | **78** | 源码或文档可见 | 前端多语言框架，管理各语言文案 | 适合接入质检结果，本身不查格式 |
| 7 | [WeblateOrg/weblate](https://github.com/WeblateOrg/weblate) | 6211 | GPL-3.0 | fb8994e · 2026-12-17 17:04 | 26 / 28 / 16 / 8 | **78** | 源码或文档可见 | 带版本控制的在线翻译平台 | 适合承接人工复核流程 |
| 8 | [mozilla/pontoon](https://github.com/mozilla/pontoon) | 1684 | BSD-3-Clause | 531474f · 2026-12-17 17:12 | 24 / 27 / 15 / 8 | **74** | 源码或文档可见 | Mozilla 的在线本地化平台 | 同上 |
| 9 | [projectfluent/fluent.js](https://github.com/projectfluent/fluent.js) | 1012 | Apache-2.0 | 9a925d2 · 2026-01-10 18:08 | 27 / 24 / 12 / 8 | **71** | 源码或文档可见 | Mozilla 的本地化语法，支持复数与格式 | 最新提交 2026-01 |
| 10 | [PyThaiNLP/pythainlp](https://github.com/PyThaiNLP/pythainlp) | 1180 | Apache-2.0 | 3e68688 · 2026-12-16 20:19 | 30 / 20 / 12 / 8 | **70** | 实测受限 | 泰语分词、词典 | t2：借助术语表找出 2/3 个词间空格；“ซื้อ ครบ”漏掉，因为术语写作“ซื้อครบ … ลด …” |
| 11 | [languagetool-org/languagetool](https://github.com/languagetool-org/languagetool) | 15374 | LGPL-2.1 | df87074 · 2026-12-17 17:35 | 26 / 22 / 12 / 8 | **68** | 源码或文档可见 | 语法与风格检查，支持 25+ 语言 | 需要 Java；本次未试跑 |
| 12 | [messageformat/messageformat](https://github.com/messageformat/messageformat) | 1778 | MIT | 54caa72 · 2026-11-09 17:21 | 25 / 22 / 11 / 8 | **66** | 源码或文档可见 | ICU MessageFormat 实现 | 占位符与复数 |
| 13 | [globalizejs/globalize](https://github.com/globalizejs/globalize) | 4836 | MIT | 4259f15 · 2026-11-17 22:35 | 27 / 20 / 11 / 8 | **66** | 源码或文档可见 | 基于 CLDR 的 JS 格式化 | 较老但稳定 |
| 14 | [vale-cli/vale](https://github.com/vale-cli/vale) | 6541 | MIT | 2e7c753 · 2026-12-17 07:05 | 24 / 20 / 12 / 9 | **65** | 源码或文档可见 | 可配置规则的文风检查 | 规则面向英文为主 |
| 15 | [unicode-org/icu4x](https://github.com/unicode-org/icu4x) | 1889 | NOASSERTION | d7c72eb · 2026-12-17 17:41 | 28 / 18 / 12 / 6 | **64** | 源码或文档可见 | Rust 实现的 Unicode/CLDR 格式化 | 适合端侧；本次未试跑 |
| 16 | [undertheseanlp/underthesea](https://github.com/undertheseanlp/underthesea) | 1831 | Apache-2.0 | f2ef9bf · 2026-11-27 07:11 | 20 / 14 / 9 / 8 | **51** | 源码或文档可见 | 越南语 NLP | 可做越南语分词，本次未试跑 |
| 17 | [har07/PySastrawi](https://github.com/har07/PySastrawi) | 364 | MIT | 01b85e9 · 2026-05-21 16:21 | 16 / 12 / 7 / 7 | **42** | 源码或文档可见 | 印尼语词干提取 | 与格式质检关系弱 |

每仓一张图：media/repos/01.svg – 17.svg。三分支图：media/branches.svg。

![三分支图](media/branches.svg)

### Top3 试跑

按分数排名，前两名是 unicode-org/cldr-json（87）和 unicode-org/cldr（85），它们是格式数据本身，不是可以直接运行的检查工具。所以实际试跑的是排名第 3 的 Babel（82）、第 4 的 Translate Toolkit（79）和第 5 的 PyThaiNLP（74）。三个都在本机跑过，结果在 trials/t*_result.json。

| 试跑 | 仓库 | 做了什么 | 结果 | 状态 |
|---|---|---|---|---|
| t1 | python-babel/babel 2.19.0 | 用 Babel 按 CLDR 格式化五语的数字、门槛金额、减免金额、开始和结束时间，共 25 项，和本站引擎（Node 的 Intl）逐项比对 | 19 项一致。6 项不同：泰语日期 Babel 用公历 2026、Intl 用佛历 2569，Babel 还在时间后加“น.”；越南语 Intl 把时间放在日期前（10:00 20 thg 12），Babel 放在后面；印尼盾 Babel 写成“Rp150.000”，Intl 写成“Rp 150.000”，中间多个空格。分隔符五语全部一致 | 实测通过（与 Intl 有差异） |
| t2 | PyThaiNLP/pythainlp 5.4.1 | 检查泰语词中间被插了空格。样本 10 条：5 条参考译文、2 条泰语错误样本、3 条构造样本 | 第一版只用词典判断（空格两侧各自不是词、拼起来是词），漏 2 个，还把碎片当成命中。改成借助术语表后：找出 2/3，误报 0。漏掉的是构造样本“ซื้อ ครบ”，因为术语表里写的是“ซื้อครบ … ลด …” | 实测受限 |
| t3 | translate/translate 3.21.4（pofilter） | 把 12 条错误样本和 20 条参考译文写成 PO，跑默认的全部检查 | 12 条错误样本里 11 条被标出，只有泰语空格 E03 没标；但 20 条参考译文里也有 14 条被标。原因：numbers 检查要求数字原样一致，本地化后的金额（¥100 → $15）和佛历年份都会被当成错误；endpunc、sentencecount、brackets 也会因为中外文标点习惯不同而报警。大小写类提示几乎每条都有，统计时已排除 | 实测受限 |

复制运行：

~~~bash
python3 -m venv venv && venv/bin/pip install babel pythainlp translate-toolkit
cd trials
../venv/bin/python t1_babel.py
../venv/bin/python t2_pythainlp.py
../venv/bin/python t3_pofilter.py
~~~

结论：通用的译文检查工具（pofilter）适合查占位符、标签这类“原样保留”的东西；金额、日期一旦按当地格式改写，它就会大量误报。商业文案要按目标语言的格式规则单独判断，再由母语者看语义。另外，Babel 和 Intl 都基于 CLDR，但默认选项不同（佛历、时间顺序、符号后的空格），上线前要定一个口径。

### 最值得移植的机制

**CLDR 的“格式数据与文案分离”**：数字、货币、日期的写法不写死在文案里，而是按语言从 CLDR 取规则，运行时格式化。这样同一句“满 {min} 减 {off}”，在越南语里自动变成“300.000 ₫”，在印尼语里变成“Rp 150.000”。本站的参考译文就是这样生成的，格式对照表也是现场算出来的，不是手抄。

## 04 第一性原理

| 问题 | 回答 |
|---|---|
| 1 商业文案翻译最怕什么？ | 金额、时间、条件错了，造成用户误解或纠纷。 |
| 2 为什么格式也会错？ | 不同语言的分隔符、符号位置、纪年不同；直接复制数字就会错。 |
| 3 机器能判断语义吗？ | 不能可靠判断。只能检查关键词是否出现、数字是否对得上。 |
| 4 条件为什么会被弱化？ | 译者觉得啰嗦就删掉，或者把否定写反（E12）。 |
| 5 谁能确认翻译？ | 目标语言母语者，并且留下审核记录。 |
| 6 界面上还有什么问题？ | 文本变长、泰语断行、越南语声调被裁、按钮点击区域太小。 |
| 7 最小可验证单元？ | 一段文案 + 一种语言 + 一次检查 + 一条复核记录。 |

**结论行动**：先把这 5 段文案的泰语、越南语、印尼语版本分别找一位母语者逐条看，在复核流程里留下审核人和记录。在那之前，页面和导出都保持“未经母语者确认”。然后再扩充到真实业务文案。

## 05 建站说明

- 视觉风格：**护照签证页·出入境印章**。浅灰绿防伪底纹纸、细线团花纹，印章红 / 墨绿 / 棕的圆章和方章，微微旋转；顶部用机读区风格的等宽字。已登记在 STYLES_CLAIMED.md，没有紫蓝渐变。
- 交互工具：**多语言文案质检台**（index.html#tool），包括：
  - 五种语言切换，五段文案逐段检查，可载入 12 条错误样本，可导出 CSV
  - 格式对照表（Intl 现场生成）、术语表
  - 人工复核流程：六步进度，只有全部满足才显示“母语审核通过”，记录存在本机
  - 按钮预览：五种语言加一条过长的错误样本
- 图片：护照签证页、桌面卡片 2 张，均为 AI 生成，已在页面标注。
- 部署：main 与 gh-pages 两个分支，Pages 只从 gh-pages 提供，含 .nojekyll。

### 交付物：格式对照（Intl 现场计算）与错误样本

| 语言 | 1,234,567.5 | 门槛金额 | 开始时间 |
|---|---|---|---|
| 中文 | 1,234,567.5 | ¥100.00 | 2026年12月20日 10:00 |
| 英语 | 1,234,567.5 | $15.00 | Dec 20, 2026, 10:00 |
| 泰语 | 1,234,567.5 | ฿500.00 | 20 ธ.ค. 2569 10:00 |
| 越南语 | 1.234.567,5 | 300.000 ₫ | 10:00 20 thg 12, 2026 |
| 印尼语 | 1.234.567,5 | Rp 150.000 | 20 Des 2026, 10.00 |

错误样本（构造，测试用）：

| 编号 | 语言 | 段落 | 文本 | 预期规则 | 实际报出 | 说明 |
|---|---|---|---|---|---|---|
| E01 | 越南语 | 满 … 减 … | Mua từ 300,000₫ giảm 60,000₫ | NUM_SEP | NUM_SEP、NUM_MISMATCH | 越南语千位分隔应为“.” |
| E02 | 印尼语 | 满 … 减 … | Belanja min. 150.000 Rp, potongan 30.000 Rp | CUR_POS | CUR_POS | Rp 应在数字前 |
| E03 | 泰语 | 立即领取 | รับ เลย | TH_SPACE | TH_SPACE | 泰语词间不加空格 |
| E04 | 英语 | 活动时间：… 至 …（当地时间） | Promotion period: 12/20/2026 10:00 to 03/04/2027 23:59 (local time) | DATE_AMBIG | NUM_MISMATCH、DATE_AMBIG | 03/04 可读成 3 月 4 日或 4 月 3 日；且日期本身也错了 |
| E05 | 英语 | 满 … 减 … | Spend $1,000, get $3 off | NUM_MISMATCH | NUM_MISMATCH | 门槛从 15 变成 1000 |
| E06 | 英语 | 每人限领 … 次，仅限新用户 | New users only. | COND_MISSING | NUM_MISMATCH、COND_MISSING | 漏了“每人限领 1 次” |
| E07 | 越南语 | 立即领取 | Nhấn vào đây để nhận phiếu giảm giá ngay bây giờ | BTN_LONG | BTN_LONG | 按钮太长，手机上放不下 |
| E08 | 印尼语 | 满 … 减 … | Belanja min. Rp 150,000, potongan Rp 30,000 | NUM_SEP | NUM_SEP、NUM_MISMATCH | 印尼语千位分隔应为“.” |
| E09 | 英语 | 活动时间：… 至 …（当地时间） | Promotion period: Dec 20, 2026 10:00 to Dec 31, 2026 11:59 | NUM_MISMATCH | NUM_MISMATCH、TZ_MISSING | 23:59 被写成 11:59，且缺 local time |
| E10 | 泰语 | 活动时间：… 至 …（当地时间） | ระยะเวลากิจกรรม: 20/12/2569 10:00 ถึง 31/12/2026 23:59 (เวลาท้องถิ่น) | TH_YEAR | TH_YEAR | 同一句里佛历 2569 和公历 2026 混用 |
| E11 | 越南语 | 每人限领 … 次，仅限新用户 | Chỉ dành cho người dùng mới. | COND_MISSING | NUM_MISMATCH、COND_MISSING | 漏了次数限制 |
| E12 | 英语 | 不可与其他优惠同时使用 | Can be combined with other offers. | COND_MISSING | COND_MISSING | 意思反了：不可叠加变成可叠加 |

### 交付物：对话里的格式说法与本站核对

| 对话说法（来源：用户 Grok 对话，未独立核验） | 本站核对（Intl / Babel） |
|---|---|
| 越南语 / 印尼语用 . 作千位分隔、, 作小数 | 一致：1.234.567,5 |
| VND 符号后置 | 一致：300.000 ₫ |
| IDR 用 Rp 前置 | 一致；但 Babel 写“Rp150.000”，Intl 写“Rp 150.000”，空格不同 |
| 泰语日期 | Intl 默认佛历 2569，Babel 默认公历 2026，需要定口径 |

## 06 100× 分析（只分析，不改代码）

| 放大 100 倍的是什么 | 会先坏掉什么 | 应对（分析） |
|---|---|---|
| 文案从 5 段到 500 段 | 逐段人工看不过来 | 按规则批量检查，人工只看提醒项 |
| 语言从 5 种到 30 种 | 分隔符、货币位置规则不全 | 全部从 CLDR 读取，不手写 |
| 错误样本从 12 条到 1200 条 | 规则之间互相干扰 | 每条样本标注预期规则，做回归 |
| 复核人从 1 人到多人 | 谁审的、审了什么说不清 | 审核记录带人和时间 |
| 接入真实活动 | 金额随活动变化 | 用占位符，格式化放在运行时 |
| 多端显示 | 按钮在小屏放不下 | 界面截图检查纳入流程 |

## 07 20 个风险（对照 HMI 主线）

| # | 风险 | 对 HMI 主线影响 | 处置 |
|---|---|---|---|
| 1 | 占用转岗准备时间 | 高 | 每周上限 1 小时（建议值） |
| 2 | 译文被当成母语审核过 | 高 | 状态标签全程显示“未经母语者确认” |
| 3 | 自己勾选“母语者” | 中 | 页面只能记录声明，不能验证身份 |
| 4 | 金额格式错导致误解 | 高 | 分隔符、货币位置自动检查 |
| 5 | 条件被漏掉 | 高 | 条件词缺失判为错误 |
| 6 | 意思反转查不出 | 中 | E12 能查出缺少否定词；更复杂的反转要人工 |
| 7 | 佛历与公历混用 | 中 | 泰语年份检查 |
| 8 | 日期歧义 | 低 | 提醒，建议写月份名 |
| 9 | 按钮过长 | 中 | 宽度估算，阈值 16（建议值） |
| 10 | 对话附件无法核对 | 低 | 页面说明，重新写示例 |
| 11 | 术语表不全 | 中 | 先覆盖条件和按钮 |
| 12 | Babel 与 Intl 差异 | 低 | 试跑记录差异 |
| 13 | pofilter 误报多 | 低 | 不直接用作结论 |
| 14 | 许可证不清 | 低 | NOASSERTION 与空值标注 |
| 15 | 字体缺泰文或越南文 | 中 | 依赖系统字体 |
| 16 | 本地记录丢失 | 低 | 可导出 CSV |
| 17 | 与 HMI 作品集关联弱 | 低 | 只借鉴多语言走查方法 |
| 18 | 错误样本被当成真实案例 | 低 | 标注“构造，测试用” |
| 19 | 金额是示例值 | 低 | 标注建议值，不是汇率换算 |
| 20 | 维护成本 | 低 | 纯前端 |

## 08 20 个心智模型 + 额外模型

| # | 模型 | 用法 |
|---|---|---|
| 1 | 第一性原理 | 先保证金额、时间、条件不错 |
| 2 | 数据与表现分离 | 格式规则来自 CLDR |
| 3 | 精确率 / 召回率 | 错误样本看召回，参考译文看误报 |
| 4 | 回归测试 | 12 条错误样本每次都跑 |
| 5 | 人机分工 | 机器查格式，人查语义 |
| 6 | 最小权限 | 没有母语审核就不能标通过 |
| 7 | 可追溯 | 审核记录带人和时间 |
| 8 | 古德哈特定律 | 只看“通过数”会诱使人乱标 |
| 9 | 默认安全 | 默认状态是“待母语确认” |
| 10 | 边界条件 | 佛历、时间顺序、空格 |
| 11 | 冗余 | Babel 与 Intl 互相核对 |
| 12 | 局部化 | 金额按当地货币写，不是换算 |
| 13 | 反例驱动 | 先写错误样本再写规则 |
| 14 | 信息不对称 | 中文作者看不出泰语错误 |
| 15 | 文本膨胀 | 译文变长影响界面 |
| 16 | 预先验尸 | 先想“金额错了会怎样” |
| 17 | 奥卡姆剃刀 | 条件词缺失用关键词检查就够 |
| 18 | 信任阶梯 | 机器检查 → 人工对照 → 母语审核 |
| 19 | 可重复 | 格式表每次现场计算 |
| 20 | 标注诚实 | 参考示例就是参考示例 |
| 额外 | 口径统一 | 同一项目只用一种格式化库的默认值 |
| 额外 | 错误样本标注预期 | 每条样本写明应由哪条规则抓到 |

## 09 五轮去 AI 味

详见 iterations/ROUND_LOG.md。

- **R1 质检区整块是空的**：第一次能看到页面时，语言按钮、五段文案都没有出现，也没有报错。原因是写模板时“<\/script>”被转成了“<\/script>”，三个脚本没有执行。
- **R2 “通过”印章压在文字上**：每段下面的检查结果前有一个小印章“通过”，但左边只留了 26px，印章盖住了后面“格式、数字……”的前两个字。
- **R3 手机上整页被表格撑宽**：390px 宽的手机上页面宽 457px，可以左右拖动。原因是“格式对照”表有 6 列，外面没有横向滚动容器；术语表虽然有容器，但外层没有设 min-width:0。
- **R4 “恢复参考译文”只恢复当前语言**：交互测试里，载入泰语错误样本 E03 后切到别的语言再回来，之前的错误还在；按钮叫“恢复参考译文”，但只清掉当前语言的修改，看起来像没生效。
- **R5 泰语空格检查第一版误判**：PyThaiNLP 试跑第一版只用词典判断，把“รับ เลย”漏掉（รับ 和 เลย 各自都是词），还把“ท ล”这种碎片当成命中。

<a id="verify"></a>
## 10 验证（#verify）

更新于 2026-12-22 17:50 上海时间。本节只放验证结果，命令都可复制重跑。

| 项 | 结果 | 命令 / 证据 |
|---|---|---|
| 引擎单测 | 21 / 21 通过 | node tests/*.test.cjs → tests/unit_result.json |
| 交互测试（本地） | 26 / 26 通过 | node tests/ui.cjs http://localhost:PORT/ → tests/ui_result.json |
| 交互测试（线上） | 26 / 26 通过 | node tests/ui.cjs https://wulinjun007.github.io/chat-39-multilingual-copy-qa/ |
| 试跑 t1（Babel 2.19.0） | 实测通过（有差异，见 diff） | trials/t1_result.json |
| 试跑 t2（PyThaiNLP 5.4.1） | 实测受限 | trials/t2_result.json |
| 试跑 t3（translate-toolkit (pofilter) 3.21.4） | 实测受限 | trials/t3_result.json |
| 部署 | main 2c80deb · gh-pages 2c80deb（Pages 只从 gh-pages 提供，含 .nojekyll）。这是本次更新前的最终提交；更新本行会产生新提交，以仓库最新提交为准 | GitHub 连接器 pushFiles（整批一次提交，未逐文件上传） |

### curl HEAD

```
# curl -sI，2026-12-22 17:49 上海时间
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/.nojekyll
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/index.html
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/app.js
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/styles.css
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/report.md
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/README.md
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/LICENSE
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/iterations/ROUND_LOG.md
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/media/branches.svg
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/media/hero-ai.svg
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/media/sketch-ai.svg
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/media/repos/01.svg
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/samples/verified-repos.json
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/lib/qa.js
200 https://wulinjun007.github.io/chat-39-multilingual-copy-qa/data/copy.js
```

### 说明

- 插图为二进制 JPEG，连接器只能推送文本，所以把压缩后的图以 data URI 包进 media/hero-ai.svg、media/sketch-ai.svg（仍是同一张 AI 生成图）；原图与截图保留在本地 /workspace/chat-sites/39-multilingual-copy-qa/，没有上传。
- GitHub 读取（仓库核验）走连接器，无法直接套 shell 的 flock，改为同一单元内串行、每次间隔 ≥1.1 秒；推送期间由后台进程持有 /tmp/sidebiz-github.lock 与 /tmp/sidebiz-push.lock，浏览器测试套 /tmp/sidebiz-browser.lock。
- trials/node_modules 未推送；重跑请先 npm i。
