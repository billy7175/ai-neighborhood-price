#!/usr/bin/env python3
"""GenRank.com API에서 동네 순위를 받아 data/rankings.json 스냅샷을 갱신한다.

API 키는 환경변수 GENRANK_API_KEY 로만 전달한다. 키를 코드나 저장소에 넣지 마세요.
사용법: GENRANK_API_KEY=grk_... python3 fetch.py
"""
import json
import os
import sys
import urllib.request

API = "https://www.genrank.com/api/v2/categories/places-realestate/rankings?limit=30"


def main() -> int:
    key = os.environ.get("GENRANK_API_KEY")
    if not key:
        print("환경변수 GENRANK_API_KEY 가 필요합니다.", file=sys.stderr)
        return 1
    req = urllib.request.Request(API, headers={"Authorization": f"Bearer {key}"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = json.load(resp)
    out = os.path.join(os.path.dirname(__file__), "data", "rankings.json")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"저장 완료: {out} (week_start={data.get('week_start')}, {len(data.get('rankings', []))}건)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
