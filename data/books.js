// 장르 목록 — key는 데이터의 genre 값, label은 화면에 보일 이름
export const genres = [
  { key: 'novel', label: '📖 소설' },
  { key: 'essay', label: '✍️ 에세이' },
  { key: 'it', label: '💻 IT' },
  { key: 'poem', label: '🌸 시' },
];

// 책 데이터 — rating: 1~5, isRead: 다 읽었는지, isBest: 인생 책(BEST)인지, desc: 소개
const books = [
  { id: 1, title: '소년이 온다', author: '한강', genre: 'novel',
    rating: 5, isRead: true, isBest: true,
    desc: '1980년 5월 광주를 배경으로, 계엄군에 맞서다 숨진 소년 동호와 남겨진 사람들의 이야기를 따라가는 장편소설.' },
  { id: 2, title: '파친코', author: '이민진', genre: 'novel',
    rating: 4, isRead: true, isBest: false,
    desc: '일제강점기부터 20세기 후반까지, 일본으로 건너간 재일조선인 가족 4대의 삶을 그린 장편소설.' },
  { id: 3, title: '아주 희미한 빛으로도', author: '최은영', genre: 'novel',
    rating: 3, isRead: false, isBest: false,
    desc: '관계 속에서 생긴 상처와 그 곁을 지키는 마음을 섬세하게 그린 소설집.' },
  { id: 4, title: '언어의 온도', author: '이기주', genre: 'essay',
    rating: 4, isRead: true, isBest: false,
    desc: '일상에서 마주친 말과 글을 통해 언어가 가진 온도를 돌아보는 에세이.' },
  { id: 5, title: '나는 나로 살기로 했다', author: '김수현', genre: 'essay',
    rating: 2, isRead: false, isBest: false,
    desc: '타인의 기준이 아닌 나답게 살기 위한 태도를 글과 그림으로 전하는 에세이.' },
  { id: 6, title: '이것이 자바다', author: '신용권', genre: 'it',
    rating: 5, isRead: true, isBest: true,
    desc: '자바의 기초 문법부터 객체지향 프로그래밍, 컬렉션까지 차근차근 다루는 입문서.' },
  { id: 7, title: '리팩터링 2판', author: '마틴 파울러', genre: 'it',
    rating: 3, isRead: false, isBest: false,
    desc: '코드의 동작은 그대로 두고 구조를 개선하는 리팩터링 기법을 자바스크립트 예제로 설명하는 책.' },
  { id: 8, title: '모던 리액트 Deep Dive', author: '김용찬', genre: 'it',
    rating: 5, isRead: false, isBest: true,
    desc: '리액트의 동작 원리와 훅, 서버 렌더링과 Next.js까지 깊이 있게 다루는 책.' },
];

export default books;
