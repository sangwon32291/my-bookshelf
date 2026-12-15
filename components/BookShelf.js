'use client';

import { useState, useEffect } from 'react';
import { genres } from '@/data/books';
import Stats from './Stats';
import BookForm from './BookForm';
import GenreSection from './GenreSection';

const STORAGE_KEY = 'my-bookshelf-books';

// W1-1. 책 목록을 그리는 Client Component — 데이터는 page.js가 Props로 내려준다
// W2-1. 책 목록(books)을 이 컴포넌트의 state로 끌어올려 통계·카드가 함께 바뀐다
export default function BookShelf({ initialBooks }) {
  // W2-5. 초기값 함수: 처음 한 번만 localStorage에서 불러온다 (루나 카페 실습14)
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialBooks;
  });
  const [keyword, setKeyword] = useState('');
  const [genre, setGenre] = useState('all');

  // books가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }, [books]);

  // ---------- 파생 데이터 (state로 만들지 않는다) ----------
  const readCount = books.filter((book) => book.isRead).length;
  const percent = books.length > 0 ? Math.round((readCount / books.length) * 100) : 0;
  const topBooks = books.filter((book) => book.rating === 5);

  // W1-2·W1-3. 장르 탭 → 검색어 순으로 거른다
  const filtered = books
    .filter((book) => genre === 'all' || book.genre === genre)
    .filter((book) => book.title.includes(keyword.trim()));

  // ---------- 바꾸는 함수 (자식에게 Props로 내려준다) ----------
  function toggleRead(id) {
    setBooks(books.map((book) => (book.id === id ? { ...book, isRead: !book.isRead } : book)));
  }

  function changeRating(id, rating) {
    setBooks(books.map((book) => (book.id === id ? { ...book, rating } : book)));
  }

  function addBook({ title, author, genre: bookGenre }) {
    const newBook = {
      id: Date.now(), // 이벤트 핸들러 안에서 호출 → 겹치지 않는 id
      title,
      author: author || '작자 미상',
      genre: bookGenre,
      rating: 0,
      isRead: false,
      isBest: false,
      isMine: true, // 직접 추가한 책 표시 (상세 페이지 없음)
    };
    setBooks([...books, newBook]);
  }

  function deleteBook(id) {
    setBooks(books.filter((book) => book.id !== id));
  }

  function resetBooks() {
    setBooks(initialBooks);
  }

  // 보여 줄 장르 섹션: 전체 탭이면 4개 장르 모두, 아니면 선택한 장르 하나
  const visibleGenres = genre === 'all' ? genres : genres.filter((g) => g.key === genre);
  const handlers = { onToggleRead: toggleRead, onChangeRating: changeRating, onDelete: deleteBook };

  return (
    <>
      <Stats total={books.length} readCount={readCount} percent={percent} topBooks={topBooks} />

      <section className="panel">
        <h2 className="panel-title">책 추가</h2>
        <BookForm onAdd={addBook} />
      </section>

      <input
        className="search"
        type="search"
        placeholder="책 제목으로 검색"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        aria-label="책 제목 검색"
      />

      <div className="tabs" role="tablist" aria-label="장르">
        {[{ key: 'all', label: '전체' }, ...genres].map((g) => (
          <button
            key={g.key}
            role="tab"
            aria-selected={genre === g.key}
            className={genre === g.key ? 'tab active' : 'tab'}
            onClick={() => setGenre(g.key)}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* W1-5. 검색·탭 결과 권수, 0권이면 안내 문구 */}
      <div className="result-row">
        <p className="result-count">검색 결과 <b>{filtered.length}</b>권</p>
        <button className="link-btn" onClick={resetBooks}>처음 데이터로 되돌리기</button>
      </div>

      {filtered.length === 0 && keyword.trim() !== '' ? (
        <p className="empty">&lsquo;{keyword.trim()}&rsquo;에 해당하는 책이 없습니다.</p>
      ) : (
        visibleGenres.map((g) => (
          <GenreSection
            key={g.key}
            label={g.label}
            books={filtered.filter((book) => book.genre === g.key)}
            {...handlers}
          />
        ))
      )}
    </>
  );
}
