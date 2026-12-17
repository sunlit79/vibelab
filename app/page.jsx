"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [cnt, setCnt] = useState(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  // 처음 열 때 MongoDB에 저장된 숫자 불러오기
  useEffect(() => {
    fetch("/api/count")
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => setCnt(data.cnt))
      .catch(() => setError("숫자를 불러오지 못했습니다."));
  }, []);

  // 버튼 클릭 → MongoDB 숫자 1 증가
  async function handleClick() {
    setPending(true);
    setError("");
    try {
      const res = await fetch("/api/count", { method: "POST" });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setCnt(data.cnt);
    } catch {
      setError("저장하지 못했습니다. 잠시 후 다시 눌러 주세요.");
    } finally {
      setPending(false);
    }
  }

  return (
    <main>
      <h1>VibeLab</h1>
      <p className="lead">AI 바이브 코딩으로 만든 결과물을 배포하고 확인하는 실험 공간</p>

      <section className="counter">
        <div>
          <span className="counter-label">지금까지 누른 횟수</span>
          <span className="counter-value" aria-live="polite">
            {cnt === null ? "…" : cnt.toLocaleString("ko-KR")}
          </span>
        </div>
        <button type="button" onClick={handleClick} disabled={pending || cnt === null}>
          {pending ? "저장 중…" : "눌러보기"}
        </button>
      </section>

      {error && <p className="error" role="alert">{error}</p>}
    </main>
  );
}
