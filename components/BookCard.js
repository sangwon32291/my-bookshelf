// R2. Props를 구조분해로 받고, 기본값을 지정한다
export default function BookCard({
  title,
  author = '작자 미상', // 기본값 ①
  rating = 1,           // 기본값 ② (1~5)
  isRead = false,       // 기본값 ③
  isBest = false,       // 기본값 ④
}) {
  // R3-③. 별점: rating이 4면 ★★★★☆
  const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    // 다 읽은 책은 카드 왼쪽 띠 색을 바꾼다 (className 조건)
    <article className={isRead ? 'book-card done' : 'book-card'}>
      <h3 className="book-title">
        {title}
        {/* R3-①. BEST 배지 (&&) */}
        {isBest && <span className="best">BEST</span>}
      </h3>
      <p className="author">{author}</p>
      <p className="stars" aria-label={`별점 ${rating}점`}>{stars}</p>
      {/* R3-②. 읽음 상태 (? :) */}
      <p className={isRead ? 'status read' : 'status reading'}>
        {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
      </p>
    </article>
  );
}
