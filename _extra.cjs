const C = require('./data/copy.js'), Q = require('./lib/qa.js');
const L = id => C.locales.find(l => l.id === id).zh, S = id => C.segs.find(s => s.id === id).zh.replace(/\{[^}]+\}/g, '…');
const rows = C.errors.map(e => { const r = Q.check(C, e.loc, e.seg, e.text); return '| ' + e.id + ' | ' + L(e.loc) + ' | ' + S(e.seg) + ' | ' + e.text + ' | ' + e.expect + ' | ' + (r.map(x => x.rule).join('、') || '无') + ' | ' + e.why + ' |'; }).join('\n');
const fmt = C.locales.map(l => '| ' + l.zh + ' | ' + Q.fmtNum(l.id, 1234567.5) + ' | ' + Q.fmtMoney(l.id, l.cur, l.min) + ' | ' + Q.fmtDate(l.id, C.campaign.start) + ' |').join('\n');
module.exports = { ERRTABLE: '| 语言 | 1,234,567.5 | 门槛金额 | 开始时间 |\n|---|---|---|---|\n' + fmt + '\n\n错误样本（构造，测试用）：\n\n| 编号 | 语言 | 段落 | 文本 | 预期规则 | 实际报出 | 说明 |\n|---|---|---|---|---|---|---|\n' + rows };
