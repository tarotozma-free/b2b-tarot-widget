# 화이트라벨 타로 위젯 (B2B) · OZMA

브랜드 색·로고·CTA만 바꿔서 쓰는 **‘오늘의 타로’ 위젯**입니다. iframe 한 줄로 카페24·아임웹·스마트스토어·노션·앱 웹뷰에 바로 삽입됩니다.

- 랜딩 + 라이브 빌더: <https://sen3434-lab.github.io/b2b-tarot-widget/>
- 위젯 단독: <https://sen3434-lab.github.io/b2b-tarot-widget/widget.html>

## 파일

| 파일 | 설명 |
|---|---|
| `index.html` | B2B 도입 안내 랜딩 + 실시간 화이트라벨 빌더(미리보기·임베드 코드 생성) |
| `widget.html` | 화이트라벨 위젯 본체. 단일 파일, 외부 라이브러리 0개 |
| `embed.js` | (선택) iframe 높이 자동 조정용 헬퍼 0.5KB |

## URL 파라미터

`widget.html?brand=브랜드명&color=%23E11D74&cta_text=문구&cta_url=링크`

| 파라미터 | 기본값 | 설명 |
|---|---|---|
| `brand` | `OZMA TAROT` | 상단 브랜드명 |
| `sub` | `Daily Tarot` | 브랜드명 아래 영문 태그 |
| `color` | `#6D28D9` | 포인트 컬러(HEX). 테마 전체가 이 색에서 파생됨 |
| `headline` | 자동 | 헤드라인 문구 |
| `cta_text` | 오늘의 행운 컬러로 쇼핑하기 | CTA 버튼 문구 |
| `cta_url` | `https://ozfortune.site` | CTA 링크 |
| `theme` | `light` | `light` \| `dark` |
| `lang` | `ko` | `ko` \| `en` |
| `logo` | 없음 | 로고 이미지 URL (없으면 이니셜 배지) |
| `credit` | `on` | `off` 면 하단 제작사 표기 제거 |
| `daily` | `0` | `1` 이면 같은 방문자에게 하루 동안 같은 카드 |

색상 코드의 `#`은 URL에서 `%23`으로 인코딩해야 합니다.

## 삽입 예시

```html
<iframe
  src="https://sen3434-lab.github.io/b2b-tarot-widget/widget.html?brand=MUSE%20BEAUTY&color=%23E11D74&cta_text=%EC%98%A4%EB%8A%98%EC%9D%98%20%ED%96%89%EC%9A%B4%20%EC%BB%AC%EB%9F%AC&cta_url=https%3A%2F%2Fozfortune.site"
  width="100%" height="690"
  style="width:100%;max-width:440px;height:690px;border:0;border-radius:22px;display:block;margin:0 auto"
  title="오늘의 타로" loading="lazy"></iframe>
```

자동 높이(권장):

```html
<script src="https://sen3434-lab.github.io/b2b-tarot-widget/embed.js"></script>
<div class="ozma-tarot" data-src="https://sen3434-lab.github.io/b2b-tarot-widget/widget.html?brand=MUSE%20BEAUTY"></div>
```

## 개인정보

회원정보·쿠키·위치를 수집하지 않습니다. 카드 결과는 방문자 브라우저 안에서만 계산됩니다.

## 문의

㈜오즈마 · ozmaj@naver.com · <https://ozfortune.site>
