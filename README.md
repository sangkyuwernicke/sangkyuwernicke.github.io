# sangkyu.wernicke

인간-AI 협업과 트레이딩 AI 에이전트 연구를 읽고 정리한 노트를 모아 두는 개인 사이트입니다.
Gatsby 테마는 `gatsby-theme-code-notes`에서 [smooth-doc](https://github.com/gregberge/smooth-doc)으로 옮겼습니다.

## 구조

| 경로 | 설명 |
| --- | --- |
| `pages/index.mdx` | 첫 화면 |
| `pages/docs/*.md` | 사이드바에 나오는 노트(문서 페이지) |
| `pages/report.js` | 예전에 쓰던 페이지 컴포넌트(현재 빌드에 포함되지 않음) |
| `gatsby-config.js` | smooth-doc 테마 설정 (`name`, `description`, `siteUrl`, `sections` …) |
| `.github/workflows/pages.yml` | `main`에 push하면 빌드해 `gh-pages`로 배포 |

## 노트 추가하기

`pages/docs/`에 `.md` 파일을 만들고 frontmatter를 채웁니다.

```markdown
---
title: 노트 제목
section: '논문 노트'
order: 8
slug: /my-note-slug/
---

본문…
```

- `section`은 사이드바 그룹 이름입니다. `gatsby-config.js`의 `sections` 배열과 값이 같아야 그룹 순서가 정해집니다.
- `order`는 그룹 안에서의 정렬 순서입니다(작을수록 위). 없으면 제목 가나다순으로 정렬됩니다.
- `slug`를 생략하면 `/docs/파일명/`이 주소가 됩니다. 기존 주소를 유지하려면 `slug`를 직접 적습니다.

## 개발

```bash
npm install
npm run dev     # http://localhost:8000
npm run build   # public/ 에 정적 사이트 생성
npm run serve   # 빌드 결과 미리보기
```

## 배포

`main` 브랜치에 push하면 GitHub Actions(`pages.yml`)가 `npm install && npm run build`를 실행하고
`public/`을 `gh-pages` 브랜치로 올립니다. GitHub Pages는 `gh-pages` 브랜치를 바라봅니다.
