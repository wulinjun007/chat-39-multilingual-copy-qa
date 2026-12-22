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