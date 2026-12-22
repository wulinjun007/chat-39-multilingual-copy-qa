/* 多语言文案质检台：页面逻辑。所有记录只存在本机浏览器。 */
(function () {
  var C = window.COPY, Q = window.QA;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var KEY = 'qa39.review.v1';
  var st = { loc: 'vi-VN', text: {} };
  function L(id) { return C.locales.filter(function (l) { return l.id === id; })[0]; }
  function refText(id, seg) { if (id === 'zh-CN') { var s = C.segs.filter(function (x) { return x.id === seg; })[0]; return Q.fill(C, id, seg, s.zh); } return Q.fill(C, id, seg, C.ref[id][seg]); }
  function cur(seg) { var k = st.loc + '/' + seg; return st.text[k] != null ? st.text[k] : refText(st.loc, seg); }
  var RV = { zh: { source: '原文', draft: '草稿，未母语确认' }, label: function (l) { return l.review === 'source' ? '原文' : (l.review === 'draft' ? '草稿，未母语确认' : '参考示例，未经母语者确认'); } };

  $('locs').innerHTML = C.locales.map(function (l) { return '<button type="button" role="radio" data-l="' + l.id + '" aria-checked="false"><span>' + l.zh + '</span></button>'; }).join('');
  $('errSel').innerHTML = C.errors.map(function (e) { return '<option value="' + e.id + '">' + e.id + ' · ' + L(e.loc).zh + ' · ' + esc(e.why) + '</option>'; }).join('');

  var results = {};
  function render() {
    document.querySelectorAll('#locs button').forEach(function (b) { b.setAttribute('aria-checked', String(b.dataset.l === st.loc)); });
    var nErr = 0, nWarn = 0;
    var html = C.segs.map(function (s) {
      var t = cur(s.id), iss = Q.check(C, st.loc, s.id, t); results[s.id] = { t: t, iss: iss };
      iss.forEach(function (i) { if (i.lv === 'error') nErr++; else nWarn++; });
      var lis = iss.length ? iss.map(function (i) { return '<li class="' + (i.lv === 'error' ? 'e' : 'w') + '">' + esc(i.zh) + '：' + esc(i.msg) + '</li>'; }).join('') : '<li class="ok">格式、数字、条件没有发现问题（语义仍需人工对照）</li>';
      return '<div class="seg" data-s="' + s.id + '"><span class="cnt">约 ' + Q.width(t) + ' 字符宽</span><h3>' + esc(s.zh.replace(/\{[^}]+\}/g, '…')) + '</h3><p class="src">中文原文：' + esc(refText('zh-CN', s.id)) + '</p>' +
        '<textarea aria-label="' + L(st.loc).zh + '译文" data-seg="' + s.id + '"' + (st.loc === 'zh-CN' ? ' readonly' : '') + '>' + esc(t) + '</textarea><ul class="issues">' + lis + '</ul></div>';
    }).join('');
    $('segs').innerHTML = html;
    var l = L(st.loc);
    $('sum').innerHTML = '<b>' + l.zh + '</b>：' + nErr + ' 个错误，' + nWarn + ' 个提醒。状态：<b>' + RV.label(l) + '</b>' + (st.loc === 'zh-CN' ? '（中文是原文，只读）' : '');
    $('locNote').textContent = l.zh + '：' + RV.label(l) + '。检查通过只说明格式和数字对得上，不等于翻译正确。';
    renderReview();
  }
  $('locs').addEventListener('click', function (e) { var b = e.target.closest('[data-l]'); if (b) { st.loc = b.dataset.l; render(); b.focus(); } });
  $('segs').addEventListener('input', function (e) { var s = e.target.dataset.seg; if (!s) return; st.text[st.loc + '/' + s] = e.target.value; var pos = e.target.selectionStart; render(); var n = document.querySelector('textarea[data-seg="' + s + '"]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } });
  $('reset').onclick = function () { st.text = {}; render(); };
  $('loadErr').onclick = function () { var e = C.errors.filter(function (x) { return x.id === $('errSel').value; })[0]; if (!e) return; st.loc = e.loc; st.text[e.loc + '/' + e.seg] = e.text; render(); var n = document.querySelector('.seg[data-s="' + e.seg + '"]'); if (n) n.scrollIntoView({ block: 'center' }); };
  function dl(name, txt) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + txt], { type: 'text/csv;charset=utf-8' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  var q = function (s) { return '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"'; };
  $('csv').onclick = function () {
    var rows = ['语言,段落,中文原文,译文,问题级别,问题,说明,审核状态'];
    C.segs.forEach(function (s) { var r = results[s.id]; var base = [L(st.loc).zh, s.id, refText('zh-CN', s.id), r.t];
      if (!r.iss.length) rows.push(base.concat(['', '无', '', RV.label(L(st.loc))]).map(q).join(','));
      r.iss.forEach(function (i) { rows.push(base.concat([i.lv === 'error' ? '错误' : '提醒', i.zh, i.msg, RV.label(L(st.loc))]).map(q).join(',')); }); });
    window.__lastCSV = rows.join('\n'); dl('文案质检-' + L(st.loc).zh + '.csv', window.__lastCSV);
  };

  // 格式对照
  var fr = C.locales.map(function (l) { return '<tr><td>' + l.zh + ' <small>' + l.id + '</small></td><td>' + esc(Q.fmtNum(l.id, 1234567.5)) + '</td><td>' + esc(Q.fmtMoney(l.id, l.cur, l.min)) + '</td><td>' + esc(Q.fmtMoney(l.id, l.cur, l.off)) + '</td><td>' + esc(Q.fmtDate(l.id, C.campaign.start)) + '</td><td>' + esc(Q.fmtDate(l.id, C.campaign.end)) + '</td></tr>'; }).join('');
  $('fmtTbl').innerHTML = '<tr><th>语言</th><th>1,234,567.5</th><th>门槛金额</th><th>减免金额</th><th>开始</th><th>结束</th></tr>' + fr;
  $('fmtNote').textContent = '各语言的门槛和减免金额是我为示例设定的当地金额（建议值），不是汇率换算。泰语日期默认显示佛历（2569 = 2026 + 543）。';
  // 术语
  $('termTbl').innerHTML = '<tr><th>中文</th><th>英语</th><th>泰语</th><th>越南语</th><th>印尼语</th><th>说明</th></tr>' + C.terms.map(function (t) { return '<tr><td>' + esc(t.zh) + '</td><td>' + esc(t['en-US']) + '</td><td>' + esc(t['th-TH']) + '</td><td>' + esc(t['vi-VN']) + '</td><td>' + esc(t['id-ID']) + '</td><td>' + esc(t.note) + '</td></tr>'; }).join('');
  // 按钮预览
  $('btnPrev').innerHTML = C.locales.map(function (l) { var t = refText(l.id, 'button'); return '<div class="bp"><small>' + l.zh + ' · 约 ' + Q.width(t) + ' 字符宽</small><button type="button" tabindex="-1">' + esc(t) + '</button></div>'; }).join('') +
    '<div class="bp"><small>E07 错误样本 · 约 ' + Q.width(C.errors[6].text) + ' 字符宽</small><button type="button" tabindex="-1">' + esc(C.errors[6].text) + '</button></div>';

  // 复核流程
  $('rvLoc').innerHTML = C.locales.filter(function (l) { return l.id !== 'zh-CN'; }).map(function (l) { return '<option value="' + l.id + '">' + l.zh + '</option>'; }).join('');
  $('rvSeg').innerHTML = C.segs.map(function (s) { return '<option value="' + s.id + '">' + esc(s.zh.replace(/\{[^}]+\}/g, '…')) + '</option>'; }).join('');
  function loadLog() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function rvState() {
    var loc = $('rvLoc').value, seg = $('rvSeg').value, t = st.text[loc + '/' + seg] != null ? st.text[loc + '/' + seg] : refText(loc, seg);
    var errs = Q.check(C, loc, seg, t).filter(function (i) { return i.lv === 'error'; }).length;
    return { loc: loc, seg: seg, text: t, errors: errs, semantic: $('rvSem').checked, reviewer: $('rvWho').value, isNative: $('rvNative').checked, evidence: $('rvEv').value, uiChecked: $('rvUi').checked };
  }
  function renderReview() {
    var r = rvState(), s = Q.reviewStatus(r);
    $('steps').innerHTML = Q.STEPS.map(function (x) { return '<li class="' + (s.done.indexOf(x) > -1 ? 'done' : '') + '">' + x + '</li>'; }).join('');
    $('rvLabel').textContent = '当前：' + s.label + (r.errors ? '（这段译文还有 ' + r.errors + ' 个错误）' : '') + (s.block ? '。' + s.block : '');
    $('rvLabel').className = 'rvlabel ' + (s.canPass ? 'pass' : 'wait');
    var log = loadLog();
    $('rvTbl').innerHTML = log.length ? '<tr><th>时间</th><th>语言 / 段落</th><th>结论</th><th>审核人</th></tr>' + log.slice().reverse().slice(0, 12).map(function (x) { return '<tr><td>' + esc(x.at) + '</td><td>' + esc(L(x.loc).zh) + ' / ' + esc(x.seg) + '</td><td>' + esc(x.label) + '</td><td>' + esc(x.reviewer || '—') + '</td></tr>'; }).join('') : '<tr><td class="hint">还没有复核记录。</td></tr>';
  }
  $('rvForm').addEventListener('input', renderReview); $('rvForm').addEventListener('change', renderReview);
  $('rvSave').onclick = function () { var r = rvState(), s = Q.reviewStatus(r), log = loadLog(); log.push({ at: new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 16).replace('T', ' '), loc: r.loc, seg: r.seg, label: s.label, reviewer: s.done.indexOf('母语审核') > -1 ? r.reviewer : '', evidence: r.evidence }); try { localStorage.setItem(KEY, JSON.stringify(log)); } catch (e) {} renderReview(); };
  $('rvCsv').onclick = function () { var log = loadLog(); var txt = ['时间(上海),语言,段落,结论,审核人,审核记录'].concat(log.map(function (x) { return [x.at, L(x.loc).zh, x.seg, x.label, x.reviewer, x.evidence].map(q).join(','); })).join('\n'); window.__lastRvCSV = txt; dl('复核记录.csv', txt); };
  window.__qa = { st: st, render: render };
  render();
})();
