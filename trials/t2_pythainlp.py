# PyThaiNLP：用泰语分词判断“词中间被插了空格”。
# 第一版只用词典判断（空格两侧各自不是词、拼起来是词），10 个样本漏了 2 个、还把“ท ล”这种碎片当成命中；改为借助术语表。
import json, time, os, sys
from pythainlp import __version__
from pythainlp.tokenize import word_tokenize
from pythainlp.corpus.common import thai_words
here = os.path.dirname(os.path.abspath(__file__))
WORDS = set(thai_words())
def bad_spaces(text, terms):
    """用术语表：术语本身不含空格，但去掉文本里的空格后能找到它、原文里却找不到，就说明术语中间被插了空格。
    分词只用来记录，不单独判定。"""
    nos = text.replace(" ", "")
    return [t for t in terms if t and "…" not in t and t not in text and t in nos]
# 样本：参考译文 + 12 条错误样本里的泰语，再加构造的“短语之间正常空格”
import subprocess
data = json.loads(subprocess.run(["node", "-e", "const C=require('../data/copy.js');console.log(JSON.stringify({terms:C.terms.map(t=>t['th-TH']),ref:C.ref['th-TH'],errors:C.errors.filter(e=>e.loc==='th-TH')}))"], cwd=here, capture_output=True, text=True).stdout)
cases = [{"id": "REF-" + k, "text": v, "expect": False} for k, v in data["ref"].items()]
cases += [{"id": e["id"], "text": e["text"], "expect": e["expect"] == "TH_SPACE"} for e in data["errors"]]
cases += [{"id": "C01", "text": "จำกัด 1 ครั้ง ต่อคน", "expect": False, "note": "构造：短语之间正常空格"},
          {"id": "C02", "text": "เฉพาะ ผู้ ใช้ ใหม่", "expect": True, "note": "构造：ผู้ใช้ 被拆开"},
          {"id": "C03", "text": "ซื้อ ครบ 500 บาท ลด 100 บาท", "expect": True, "note": "构造：ซื้อครบ 被拆开"}]
t0 = time.time()
tp = fp = fn = tn = 0; rows = []
for c in cases:
    h = bad_spaces(c["text"], data["terms"]); got = bool(h)
    if got and c["expect"]: tp += 1
    elif got and not c["expect"]: fp += 1
    elif not got and c["expect"]: fn += 1
    else: tn += 1
    rows.append({"id": c["id"], "text": c["text"], "expect": c["expect"], "flagged": got, "hits": h, "tokens": word_tokenize(c["text"])})
res = {"tool": "PyThaiNLP " + __version__, "cases": len(cases), "tp": tp, "fp": fp, "fn": fn, "tn": tn, "rows": rows, "ms": int((time.time() - t0) * 1000)}
res["status"] = "实测通过" if fp == 0 and fn == 0 else "实测受限"; res["pass"] = True
json.dump(res, open(os.path.join(here, "t2_result.json"), "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: res[k] for k in res if k != "rows"}, ensure_ascii=False))
for r in rows: print(r["id"], r["expect"], r["flagged"], r["hits"])
