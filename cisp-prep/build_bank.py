#!/usr/bin/env python3
"""Merge and validate all domain_01.json..domain_10.json into questions-data.js."""
import json
import glob
import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
OUT_JS = os.path.join(BASE_DIR, "questions-data.js")
OUT_JSON = os.path.join(BASE_DIR, "questions-all.json")

files = sorted(glob.glob(os.path.join(DATA_DIR, "domain_*.json")))
if not files:
    print("No domain_*.json files found!", file=sys.stderr)
    sys.exit(1)

all_q = []
seen_questions = set()
seen_ids = set()
domain_counts = {}
answer_counts = {"A": 0, "B": 0, "C": 0, "D": 0}

for path in files:
    with open(path, "r", encoding="utf-8") as f:
        items = json.load(f)
    for item in items:
        qid = item.get("id", "").strip()
        qtext = item.get("question", "").strip()
        ans = str(item.get("answer", "")).strip().upper()
        opts = item.get("options", {})
        if not qid or not qtext or ans not in answer_counts:
            raise ValueError(f"Invalid item in {path}: {qid}")
        for k in ("A", "B", "C", "D"):
            if k not in opts or not str(opts[k]).strip():
                raise ValueError(f"Missing option {k} in {qid}")
        if qid in seen_ids:
            raise ValueError(f"Duplicate ID: {qid}")
        if qtext in seen_questions:
            print(f"Skipping duplicate question text: {qid}")
            continue
        seen_ids.add(qid)
        seen_questions.add(qtext)
        all_q.append(item)
        d_key = f"{item['domainId']}. {item['domain']}"
        domain_counts[d_key] = domain_counts.get(d_key, 0) + 1
        answer_counts[ans] += 1

with open(OUT_JSON, "w", encoding="utf-8") as f:
    json.dump(all_q, f, ensure_ascii=False, indent=2)

with open(OUT_JS, "w", encoding="utf-8") as f:
    f.write("// Auto-generated CISP Traditional Chinese Question Bank\n")
    f.write("window.CISP_QUESTIONS = ")
    json.dump(all_q, f, ensure_ascii=False, indent=2)
    f.write(";\n")

print(f"Successfully merged {len(all_q)} unique questions from {len(files)} files.")
print("Domain breakdown:")
for k, v in sorted(domain_counts.items(), key=lambda x: int(x[0].split('.')[0])):
    print(f"  {k}: {v}")
print("Answer distribution:", answer_counts)
