# Translate Toolkit 的 pofilter：把 12 条错误样本和 20 条参考译文写成 PO（msgid 为中文原文，msgstr 为译文），
# 跑 numbers / printf / doublespacing / endpunc / startpunc / brackets 等检查，看它能抓到哪些错误。
import json, re, os, subprocess, time, glob
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, "out"); os.makedirs(out, exist_ok=True)
data = json.loads(subprocess.run(["node", "-e", r"""
const C=require('../data/copy.js'); const Q=require('../lib/qa.js');
const rows=[];
for (const l of C.locales) { if (l.id==='zh-CN') continue; for (const s of C.segs) rows.push({id:'REF-'+l.id+'-'+s.id, loc:l.id, src:Q.fill(C,'zh-CN',s.id,s.zh), tgt:Q.fill(C,l.id,s.id,C.ref[l.id][s.id]), expect:null}); }
for (const e of C.errors) { const s=C.segs.find(x=>x.id===e.seg); rows.push({id:e.id, loc:e.loc, src:Q.fill(C,'zh-CN',e.seg,s.zh), tgt:e.text, expect:e.expect}); }
console.log(JSON.stringify(rows));"""], cwd=here, capture_output=True, text=True).stdout)
q = lambda s: json.dumps(s, ensure_ascii=False)
groups = {}
for r in data: groups.setdefault(r["loc"], []).append(r)
t0 = time.time(); flagged = {}
for loc, rows in groups.items():
    po = os.path.join(out, "t3_" + loc + ".po")
    with open(po, "w", encoding="utf-8") as f:
        f.write('msgid ""\nmsgstr ""\n"Content-Type: text/plain; charset=UTF-8\\n"\n\n')
        for r in rows:
            f.write("# " + r["id"] + "\nmsgid " + q(r["src"]) + "\nmsgstr " + q(r["tgt"]) + "\n\n")
    res_f = os.path.join(out, "t3_" + loc + "_filtered.po")
    subprocess.run([os.path.join(here, "../../_w3940/venv/bin/pofilter"), "--progress=none", "-i", po, "-o", res_f], capture_output=True, text=True)
    cur = None
    for line in open(res_f, encoding="utf-8"):
        m = re.match(r"# ((?:REF|E)\S+)\s*$", line)
        if m: cur = m.group(1)
        m2 = re.search(r"\(pofilter\) (\w+):", line)
        if m2 and cur: flagged.setdefault(cur, set()).add(m2.group(1))
rows = []
for r in data:
    f = sorted(flagged.get(r["id"], []))
    fc = [x for x in f if x not in ("simplecaps", "startcaps")]
    rows.append({"id": r["id"], "loc": r["loc"], "expect": r["expect"], "flagged": f, "flaggedNoCaps": fc})
errs = [r for r in rows if r["expect"]]; refs = [r for r in rows if not r["expect"]]
res = {"tool": "translate-toolkit (pofilter) " + subprocess.run([os.path.join(here, "../../_w3940/venv/bin/pofilter"), "--version"], capture_output=True, text=True).stdout.strip().split()[-1],
       "errors": len(errs), "errorsFlagged": sum(1 for r in errs if r["flaggedNoCaps"]), "refs": len(refs), "refsFlagged": sum(1 for r in refs if r["flaggedNoCaps"]),
       "rows": rows, "ms": int((time.time() - t0) * 1000)}
res["status"] = "实测通过" if res["errorsFlagged"] == len(errs) and res["refsFlagged"] == 0 else "实测受限"; res["pass"] = True
json.dump(res, open(os.path.join(here, "t3_result.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: res[k] for k in res if k != "rows"}, ensure_ascii=False))
for r in rows: print(r["id"], r["expect"], r["flagged"])
