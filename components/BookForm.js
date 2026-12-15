'use client';

import { useState } from 'react';
import { genres } from '@/data/books';

// W2-3. 책 추가 폼 — Controlled Input 3개, 제목이 비면 추가 불가
export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('novel');

  const canSubmit = title.trim() !== ''; // 파생 데이터

  function handleSubmit(e) {
    e.preventDefault(); // 페이지 새로고침 막기
    if (!canSubmit) return;
    onAdd({ title: title.trim(), author: author.trim(), genre });
    setTitle('');
    setAuthor('');
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="책 제목 (필수)"
        aria-label="책 제목"
      />
      <input
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        placeholder="저자"
        aria-label="저자"
      />
      <select value={genre} onChange={(e) => setGenre(e.target.value)} aria-label="장르">
        {genres.map((g) => (
          <option key={g.key} value={g.key}>{g.label}</option>
        ))}
      </select>
      <button type="submit" className="btn-primary" disabled={!canSubmit}>
        추가
      </button>
    </form>
  );
}
