import Link from 'next/link';

// W3-1. 공통 헤더 — layout.js에 한 번만 넣으면 모든 페이지에 나온다
export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="logo">📚 나의 책장</Link>
        <nav className="nav">
          <Link href="/">책장</Link>
          <Link href="/about">소개</Link>
        </nav>
      </div>
    </header>
  );
}
