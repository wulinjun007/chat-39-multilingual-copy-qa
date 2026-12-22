/* 多语言商业文案检查引擎（原创，MIT）。格式规则用浏览器 / Node 自带的 Intl（基于 Unicode CLDR）现场计算。 */
(function (root) {
  var GROUP = { 'zh-CN': ',', 'en-US': ',', 'th-TH': ',', 'vi-VN': '.', 'id-ID': '.' };
  var CUR = { CNY: { sym: ['¥', '元'], pre: ['¥'], post: ['元'] }, USD: { sym: ['$', 'USD'], pre: ['$'], post: [] }, THB: { sym: ['฿', 'บาท'], pre: ['฿'], post: ['บาท'] }, VND: { sym: ['₫', 'đ', 'VND'], pre: [], post: ['₫', 'đ', 'VND'] }, IDR: { sym: ['Rp', 'IDR'], pre: ['Rp'], post: [] } };
  var BTN_MAX = 16; // 建议值：按钮最多约 16 个“英文字符宽”（320px 宽屏、16px 字号、两侧留白）
  var RULES = {
    NUM_SEP: { zh: '数字分隔符用错', lv: 'error' }, NUM_MISMATCH: { zh: '数字与原文对不上', lv: 'error' }, CUR_POS: { zh: '货币符号位置不对', lv: 'error' },
    DATE_AMBIG: { zh: '日期有歧义', lv: 'warn' }, TH_SPACE: { zh: '泰语词间多了空格', lv: 'error' }, TH_YEAR: { zh: '佛历与公历混用', lv: 'error' },
    COND_MISSING: { zh: '条件或限制被弱化', lv: 'error' }, TZ_MISSING: { zh: '缺少时区说明', lv: 'warn' }, PH_MISSING: { zh: '占位符丢失', lv: 'error' }, BTN_LONG: { zh: '按钮过长', lv: 'warn' }
  };
  function loc(C, id) { return C.locales.filter(function (l) { return l.id === id; })[0]; }
  function fmtMoney(id, cur, v) { return new Intl.NumberFormat(id, { style: 'currency', currency: cur }).format(v); }
  function fmtNum(id, v) { return new Intl.NumberFormat(id).format(v); }
  function fmtDate(id, iso) { var d = new Date(iso + ':00'); return new Intl.DateTimeFormat(id, { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(d); }
  function fill(C, id, seg, tpl) {
    var L = loc(C, id), c = C.campaign;
    return tpl.replace('{start}', fmtDate(id, c.start)).replace('{end}', fmtDate(id, c.end)).replace('{min}', fmtMoney(id, L.cur, L.min)).replace('{off}', fmtMoney(id, L.cur, L.off)).replace('{n}', String(c.limit));
  }
  // 按语言习惯把文本里的数字读出来（千位分隔符先去掉）
  function numbers(text, id) {
    var g = GROUP[id] || ',', out = [], re = /\d[\d.,]*/g, m;
    text = String(text).replace(/(^|[^\d.,])(\d{1,2})[:.](\d{2})(?![\d.,]*\d)/g, '$1$2 $3'); // 时刻：印尼语用 23.59
    while ((m = re.exec(text))) {
      var s = m[0].replace(/[.,]$/, ''), parts = s.split(/[\/:]/);
      parts.forEach(function (p) {
        if (!p) return; var v;
        if (g === '.') v = p.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'); else v = p.replace(/,(?=\d{3}(\D|$))/g, '');
        var n = parseFloat(v); if (!isNaN(n)) out.push(n);
      });
    }
    return out;
  }
  function width(s) { var w = 0; for (var ch of s) { var c = ch.codePointAt(0); if (c >= 0x0E31 && c <= 0x0E3A || c >= 0x0E47 && c <= 0x0E4E || c >= 0x0300 && c <= 0x036F) continue; w += (c >= 0x2E80 && c <= 0x9FFF) || (c >= 0xFF00 && c <= 0xFFEF) ? 2 : 1; } return w; }
  function check(C, id, segId, target) {
    var L = loc(C, id), seg = C.segs.filter(function (s) { return s.id === segId; })[0], src = fill(C, 'zh-CN', segId, seg.zh), issues = [], T = String(target || '');
    var add = function (r, msg) { issues.push({ rule: r, zh: RULES[r].zh, lv: RULES[r].lv, msg: msg }); };
    if (!T.trim()) return [{ rule: 'EMPTY', zh: '没有译文', lv: 'error', msg: '请粘贴或输入译文' }];
    // 1 分隔符
    if (GROUP[id] === '.' && /\d{1,3}(,\d{3})+(?!\d)/.test(T)) add('NUM_SEP', id + ' 的千位分隔符是“.”，这里用了“,”');
    if (GROUP[id] === ',' && /\d{1,3}(\.\d{3}){1,}(?!\d)/.test(T) && !/\d\.\d{3}\s*(%|ms)/.test(T)) add('NUM_SEP', id + ' 的千位分隔符是“,”，这里像是用了“.”');
    // 2 货币位置
    var cu = CUR[L.cur];
    cu.post.forEach(function (s) { if (cu.pre.indexOf(s) < 0 && new RegExp(esc(s) + '\\s?\\d').test(T)) add('CUR_POS', s + ' 应放在数字后面'); });
    cu.pre.forEach(function (s) { if (cu.post.indexOf(s) < 0 && new RegExp('\\d\\s?' + esc(s) + '(?![\\w])').test(T)) add('CUR_POS', s + ' 应放在数字前面'); });
    // 3 泰语
    if (id === 'th-TH') {
      // 泰语短语之间本来就用空格，只有“去掉空格后才是术语表里的一个词”时才报错（完整分词见试跑 t3 PyThaiNLP）
      C.terms.forEach(function (t) { var w = String(t['th-TH'] || ''); if (!w || w.indexOf('…') > -1 || T.indexOf(w) > -1) return; if (T.replace(/ +/g, '').indexOf(w) > -1) add('TH_SPACE', '“' + w + '”是一个词，中间不能加空格'); });
      var ys = (T.match(/\b(19|20|25)\d{2}\b/g) || []).map(Number), be = ys.filter(function (y) { return y > 2400; }), ce = ys.filter(function (y) { return y < 2400; });
      if (be.length && ce.length) add('TH_YEAR', '同时出现佛历 ' + be[0] + ' 和公历 ' + ce[0]);
    }
    // 4 数字对照（泰语佛历按 −543 换算）
    if (segId !== 'button') {
      var a = numbers(src, 'zh-CN'), b = numbers(T, id).map(function (n) { return id === 'th-TH' && n > 2400 && n < 2700 ? n - 543 : n; });
      var srcAmt = segId === 'rule' ? [L.min, L.off] : null;
      if (srcAmt) a = srcAmt;
      if (segId === 'time') { var c = C.campaign, sp = function (iso) { var p = iso.split(/[-T:]/).map(Number); return [p[0], p[2], p[3], p[4]]; }; a = sp(c.start).concat(sp(c.end)); b = b.filter(function (n, i) { return !(n === 12 || n === 1) || a.indexOf(n) > -1; }); }
      var miss = a.filter(function (n) { var i = b.indexOf(n); if (i > -1) { b.splice(i, 1); return false; } return true; });
      if (miss.length) add('NUM_MISMATCH', '原文的 ' + miss.join('、') + ' 在译文里找不到' + (b.length ? '；多出 ' + b.join('、') : ''));
    }
    // 5 日期歧义
    var dm = T.match(/\b(\d{1,2})\/(\d{1,2})\/\d{2,4}\b/g) || [];
    dm.forEach(function (d) { var p = d.split('/').map(Number); if (p[0] <= 12 && p[1] <= 12 && p[0] !== p[1]) add('DATE_AMBIG', d + ' 可以读成两种日期，建议写月份名或 ISO 格式'); });
    // 6 条件与时区
    var term = function (k) { return C.terms.filter(function (t) { return t.key === k; })[0][id]; };
    var has = function (k) { return id === 'zh-CN' || T.toLowerCase().indexOf(String(term(k)).toLowerCase()) > -1; };
    if (segId === 'limit') { if (!has('limit')) add('COND_MISSING', '缺“' + term('limit') + '”（每人限领）'); if (!has('new')) add('COND_MISSING', '缺“' + term('new') + '”（仅限新用户）'); }
    if (segId === 'exclude' && !has('excl')) add('COND_MISSING', '缺“' + term('excl') + '”，限制条款可能被改写或反转');
    if (segId === 'time' && !has('tz')) add('TZ_MISSING', '缺“' + term('tz') + '”');
    // 7 占位符
    (T.match(/\{[^}]*\}/g) || []).forEach(function (p) { if (['{start}', '{end}', '{min}', '{off}', '{n}'].indexOf(p) < 0) add('PH_MISSING', p + ' 不是合法占位符'); });
    // 8 按钮宽度
    if (segId === 'button' && width(T) > BTN_MAX) add('BTN_LONG', '约 ' + width(T) + ' 个字符宽，超过建议值 ' + BTN_MAX);
    return issues;
  }
  function esc(s) { return s.replace(/[.*+?^$()|[\]\\]/g, '\\$&'); }
  // 人工复核流程：母语审核没有证据就不能通过
  var STEPS = ['初译', '格式校验', '语义对照', '母语审核', '界面测试', '记录'];
  function reviewStatus(r) {
    var done = [];
    if (r.text) done.push('初译');
    if (r.text && r.errors === 0) done.push('格式校验');
    if (r.semantic) done.push('语义对照');
    var nativeOk = !!(r.reviewer && r.reviewer.trim() && r.isNative && r.evidence && r.evidence.trim().length >= 4);
    if (nativeOk) done.push('母语审核');
    if (r.uiChecked) done.push('界面测试');
    var all = STEPS.slice(0, 5).every(function (s) { return done.indexOf(s) > -1; });
    var label = all ? '母语审核通过' : (done.indexOf('母语审核') < 0 ? '待母语确认' : '未完成');
    if (all) done.push('记录');
    var block = !nativeOk && (r.reviewer || r.isNative || r.evidence) ? '母语审核需要同时填写：审核人、勾选“我是该语言母语者”、审核记录（至少 4 个字）' : '';
    return { done: done, label: label, block: block, canPass: all };
  }
  var api = { RULES: RULES, BTN_MAX: BTN_MAX, STEPS: STEPS, fmtMoney: fmtMoney, fmtNum: fmtNum, fmtDate: fmtDate, fill: fill, numbers: numbers, width: width, check: check, reviewStatus: reviewStatus };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.QA = api;
})(typeof self !== 'undefined' ? self : this);
