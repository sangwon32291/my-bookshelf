import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1 className="page-title">🔍 책을 찾을 수 없습니다</h1>
      <p className="sub">없는 책이거나 주소가 잘못되었습니다.</p>
      <Link href="/" className="back">← 책장으로 돌아가기</Link>
    </main>
  );
}
