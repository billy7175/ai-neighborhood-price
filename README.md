# AI가 살기 좋다고 한 동네, 실제 집값은?

GenRank.com 개발·영상 공모전 2027 개발 부문 출품작입니다.

GenRank.com API의 `places-realestate`(동네 및 주거 지역) 카테고리에서 AI 모델들이 추천한 동네 TOP 30 순위를 가져와, 점수와 지난주 대비 순위 변동을 시각화하고, 각 동네의 실제 아파트 실거래가를 [알고살래](https://algosallae.com)에서 바로 확인할 수 있게 연결한 정적 웹사이트입니다.

- 순위 데이터 출처: **GenRank.com** (페이지에 출처 표기)
- 실거래가: 알고살래 (국토교통부 실거래 기반)
- API 키는 코드·저장소에 포함하지 않으며, 데이터는 스냅샷 JSON(`data/rankings.json`)으로 포함합니다.

## 실행

정적 파일이라 빌드가 필요 없습니다. `fetch`로 JSON을 읽으므로 로컬 서버로 여세요.

```bash
cd genrank-entry
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000
```

## 데이터 갱신

```bash
GENRANK_API_KEY=grk_... python3 fetch.py
```

환경변수로만 키를 전달합니다. 키를 파일에 저장하거나 커밋하지 마세요.

## 배포

정적 호스팅 어디에나 올릴 수 있습니다 (GitHub Pages, Vercel, Netlify 등). 이 폴더를 그대로 배포하면 됩니다.

## AI 도구 사용 명시

이 작품은 AI 코딩 도구 **Muse**를 사용해 제작했습니다. 기획·코드 작성·디자인에 Muse를 활용했고, 순위 데이터는 GenRank.com API, 실거래가 링크는 알고살래를 사용합니다.
