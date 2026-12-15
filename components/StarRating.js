// W2-2. 별점 수정 — 별 5개를 버튼으로, 누른 위치까지 ★
// 값(rating)은 부모가 가지고, 바꿀 때는 onChange로 요청만 한다
export default function StarRating({ rating = 0, onChange }) {
  return (
    <div className="stars" role="group" aria-label={`별점 ${rating}점`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className="star-btn"
          onClick={() => onChange(n)}
          aria-label={`${n}점`}
        >
          {n <= rating ? '★' : '☆'}
        </button>
      ))}
    </div>
  );
}
