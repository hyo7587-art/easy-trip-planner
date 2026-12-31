# 쉽게 여행 하자

전 세계 65개 도시(34개국)의 추천 코스·경비 정산·구글 지도 길찾기까지 한 화면에 담은 여행 플래너입니다.

**바로 열기:** https://easy-trip-planner.pages.dev/

## 주요 기능

- 권역 → 나라 → 도시(65곳) 또는 직접 입력 도시로 여행 일정 자동 생성 (테마 5종)
- 동선 약도 + 실제 구글 지도
- 추천 식사 · 추천 숙소 · **추천 관광명소** — `+ 일정에 추가`(날짜 선택 후 최적 시간대 자동 배치), `일정 바꾸기`(같은 자리에서 교체), 장소 상세
- 모든 구간 길찾기 — **도보 / 대중교통 / 택시·차** 버튼을 누르면 출발지·도착지 좌표가 구글 지도에 자동으로 입력됩니다
- 장소 상세 카드 — 주변 3곳, 별점, 메뉴·가격, Google 지도에서 열기
- 경비 계산 · 1/N 더치페이 정산 · 한줄 일기
- 생존 회화 큰 글씨 · 여행 실전 가이드(출국·입국·대중교통) · 구글 번역기 현지 언어 원탭 · 맞춤 가이드 · 준비물 체크리스트
- Android 크롬 메뉴 → **홈 화면에 추가**로 앱처럼 열기 (PWA)

## 저장과 개인정보

- 만든 여행 기록은 브라우저의 `localStorage`에만 저장되며 서버로 보내지 않습니다.
- 이 저장소에는 개인정보가 없습니다.

## 구성

정적 사이트입니다. `index.html` + `img/`(대표 이미지 `og-preview.png` 포함) + `icons/` + `manifest.json` + `sw.js` + `robots.txt` + `sitemap.xml`. 정본 배포는 Cloudflare Pages(`https://easy-trip-planner.pages.dev/`)이며, 이 저장소의 `main` 브랜치와 연결돼 있습니다.

## 설정 (`window.EASY_TRIP_CONFIG`, `index.html`)

- `siteUrl` — 사이트 주소(정본 `https://easy-trip-planner.pages.dev/`). 옮기면 이 값과 `<head>`의 `canonical`·`og:url`·`og:image`, `robots.txt`의 Sitemap, `sitemap.xml`의 `<loc>`만 바꾸면 됩니다.
- `analytics` — `gaMeasurementId` · `cloudflareBeaconToken` · `amplitudeApiKey`. 비어 있으면 외부 스크립트를 부르지 않습니다.
- `affiliates` — `myrealtrip` · `agoda` · `tripcom` · `coupang`. `enabled: false` 또는 ID가 비어 있으면 제휴 링크 없이 일반 검색 링크로 동작하고, 준비물 탭 제휴 영역은 숨겨집니다. 켜면 해당 위치에 대가성 문구가 함께 표시됩니다.
