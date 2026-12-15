'use client';

export default function Error({ error, retry }) {
  return (
    <main>
      <h1 className="page-title">⚠️ 문제가 발생했습니다</h1>
      <p className="sub">{error?.message}</p>
      <button className="btn-primary" onClick={() => retry()}>다시 시도</button>
    </main>
  );
}
