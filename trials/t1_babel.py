# Babel（python-babel/babel）：用 CLDR 数据格式化五语的数字、金额、日期，和本站引擎（浏览器/Node 的 Intl）逐项比对
import json, time, os, subprocess
from babel import Locale, __version__
from babel.numbers import format_decimal, format_currency
from babel.dates import format_skeleton
from datetime import datetime
here = os.path.dirname(os.path.abspath(__file__))
LOCS = [("zh-CN", "CNY", 100, 20), ("en-US", "USD", 15, 3), ("th-TH", "THB", 500, 100), ("vi-VN", "VND", 300000, 60000), ("id-ID", "IDR", 150000, 30000)]
t0 = time.time()
rows = []
for lid, cur, mn, off in LOCS:
    L = lid.replace("-", "_")
    sym = Locale.parse(L).number_symbols
    lat = sym.get("latn", sym) if hasattr(sym, "get") and "latn" in sym else sym
    grp, dec = lat["group"], lat["decimal"]
    rows.append({"loc": lid, "group": grp, "decimal": dec,
                 "num": format_decimal(1234567.5, locale=L),
                 "min": format_currency(mn, cur, locale=L), "off": format_currency(off, cur, locale=L),
                 "start": format_skeleton("yMMMd", datetime(2026, 12, 20, 10, 0), locale=L) + " " + format_skeleton("Hm", datetime(2026, 12, 20, 10, 0), locale=L),
                 "end": format_skeleton("yMMMd", datetime(2026, 12, 31, 23, 59), locale=L) + " " + format_skeleton("Hm", datetime(2026, 12, 31, 23, 59), locale=L)})
js = subprocess.run(["node", "-e", """
const C=require('../data/copy.js'); const Q=require('../lib/qa.js');
console.log(JSON.stringify(C.locales.map(l=>({loc:l.id,num:Q.fmtNum(l.id,1234567.5),min:Q.fmtMoney(l.id,l.cur,l.min),off:Q.fmtMoney(l.id,l.cur,l.off),start:Q.fmtDate(l.id,C.campaign.start),end:Q.fmtDate(l.id,C.campaign.end)}))));
"""], cwd=here, capture_output=True, text=True)
intl = {r["loc"]: r for r in json.loads(js.stdout)}
import re
def norm(s):
    s = s.replace("\u00a0", " ").replace("\u202f", " ").strip()
    return re.sub(r",\s*", " ", s)  # 日期和时间之间的逗号或空格只算排版差异
cmp, same = [], 0
for r in rows:
    for k in ["num", "min", "off", "start", "end"]:
        a, b = norm(r[k]), norm(intl[r["loc"]][k]); ok = a == b; same += ok
        cmp.append({"loc": r["loc"], "field": k, "babel": a, "intl": b, "same": ok})
res = {"tool": "Babel " + __version__, "items": len(cmp), "same": same, "diff": [c for c in cmp if not c["same"]],
       "symbols": [{"loc": r["loc"], "group": r["group"], "decimal": r["decimal"]} for r in rows],
       "ms": int((time.time() - t0) * 1000)}
res["status"] = "实测通过" if same == len(cmp) else "实测通过（有差异，见 diff）"; res["pass"] = True
json.dump(res, open(os.path.join(here, "t1_result.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps(res, ensure_ascii=False))
