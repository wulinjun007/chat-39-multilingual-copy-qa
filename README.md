# chat-39-multilingual-copy-qa

多语言文案质检台：中文、英语、泰语、越南语、印尼语促销文案的格式、数字、条件与按钮检查。格式按 Intl（基于 CLDR）现场计算。人工复核流程里，没有母语者确认就不能标“母语审核通过”。

- 在线：https://wulinjun007.github.io/chat-39-multilingual-copy-qa/
- 报告：report.md（网页 #report）
- 需求来源：用户 Grok 对话，未独立核验。对话附件不在导出里，文案、术语、错误样本为重新撰写的原创示例。
- 泰语、越南语、印尼语译文未经母语者确认。

## 测试

~~~bash
node tests/qa.test.cjs
node tests/ui.cjs http://127.0.0.1:8739/
~~~

试跑见 trials/TRIALS.md。许可：MIT。
