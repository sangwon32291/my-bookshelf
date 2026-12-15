// R1. 책 데이터 — 장르: novel(소설) / essay(에세이) / it(IT) / poem(시)
// rating: 1~5, isRead: 다 읽었는지, isBest: 인생 책(BEST)인지
const books = [
  { id: 1, title: '소년이 온다', author: '한강', genre: 'novel',
    rating: 5, isRead: true, isBest: true },
  { id: 2, title: '파친코', author: '이민진', genre: 'novel',
    rating: 4, isRead: true, isBest: false },
  { id: 3, title: '아주 희미한 빛으로도', author: '최은영', genre: 'novel',
    rating: 3, isRead: false, isBest: false },
  { id: 4, title: '언어의 온도', author: '이기주', genre: 'essay',
    rating: 4, isRead: true, isBest: false },
  { id: 5, title: '역행자', author: '자청', genre: 'essay',
    rating: 2, isRead: false, isBest: false },
  { id: 6, title: '이것이 자바다', author: '신용권', genre: 'it',
    rating: 5, isRead: true, isBest: true },
  { id: 7, title: '리팩터링 2판', author: '마틴 파울러', genre: 'it',
    rating: 3, isRead: false, isBest: false },
  { id: 8, title: '모던 리액트 Deep Dive', author: '김용찬', genre: 'it',
    rating: 5, isRead: false, isBest: true },
];

export default books;
