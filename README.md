# 📚 나의 책장

React 2단계 최종 과제 — 「나의 책장」 완성 · 배포 (이상원 · 22071045)

- 배포 주소: https://(배포 후 입력).vercel.app
- 기술: Next.js 16 (App Router) · React 19 · JavaScript

## 기능

| 주차 | 기능 | 파일 |
|---|---|---|
| 1주차 | 제목 검색 · 장르 탭 · 읽음 토글 · 결과 권수/0권 안내 | `components/BookShelf.js`, `BookCard.js` |
| 2주차 | 책 목록 state 끌어올리기(통계 연동) · 별점 수정 · 책 추가/삭제 · localStorage 저장 | `BookShelf.js`, `StarRating.js`, `BookForm.js`, `BookShelfNoSSR.js` |
| 3주차 | 공통 Header · 상세 페이지 `/books/[id]` · not-found · 도서 API `/api/books?genre=it` · 메타데이터 · generateStaticParams | `app/` |

직접 추가한 책은 내 브라우저(localStorage)에만 있으므로 &ldquo;내가 추가&rdquo; 배지를 달고 상세 링크를 걸지 않았습니다.

## 실행

```bash
npm install
npm run dev
```
