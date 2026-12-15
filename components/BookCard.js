import Link from 'next/link';
import StarRating from './StarRating';

// 책 카드 — Props를 구조분해로 받고 기본값 지정 (입문 R2)
// 바꾸는 일은 모두 부모가 내려준 함수(on~)를 호출해 요청한다 (W2-1)
export default function BookCard({
  id,
  title,
  author = '작자 미상',
  rating = 0,
  isRead = false,
  isBest = false,
  isMine = false,
  onToggleRead,
  onChangeRating,
  onDelete,
}) {
  return (
    <article className={isRead ? 'book-card done' : 'book-card'}>
      <h3 className="book-title">
        {/* W3-3. 제목을 상세 페이지로 연결 — 직접 추가한 책은 서버에 없으므로 링크 없음 */}
        {isMine ? title : <Link href={`/books/${id}`}>{title}</Link>}
        {isBest && <span className="best">BEST</span>}
        {isMine && <span className="mine">내가 추가</span>}
      </h3>
      <p className="author">{author}</p>

      <StarRating rating={rating} onChange={(n) => onChangeRating(id, n)} />

      <div className="card-actions">
        {/* W1-4. 읽음 토글 */}
        <button
          className={isRead ? 'status-btn read' : 'status-btn reading'}
          onClick={() => onToggleRead(id)}
        >
          {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
        </button>
        {/* W2-4. 삭제 */}
        <button className="delete-btn" onClick={() => onDelete(id)} aria-label={`${title} 삭제`}>
          삭제
        </button>
      </div>
    </article>
  );
}
