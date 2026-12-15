// 상단 통계 — 값은 모두 부모(BookShelf)가 books state로 계산해 내려준다 (파생 데이터)
export default function Stats({ total, readCount, percent, topBooks }) {
  return (
    <>
      <div className="stats">
        <div className="stat"><span>전체</span><b>{total}</b>권</div>
        <div className="stat"><span>다 읽은 책</span><b>{readCount}</b>권</div>
        <div className="stat"><span>독서 진행률</span><b>{percent}</b>%</div>
      </div>
      <div className="bar" aria-label={`독서 진행률 ${percent}%`}>
        <div className="bar-fill" style={{ width: `${percent}%` }} />
      </div>
      {topBooks.length > 0 && (
        <p className="notice">
          ⭐ 별점 5점 추천: {topBooks.map((book) => book.title).join(', ')}
        </p>
      )}
    </>
  );
}
