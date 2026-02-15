"use client";

import { useState, useCallback, useMemo } from "react";
import { Quote, Category, quotes } from "@/data/quotes";
import CategoryFilter from "@/components/CategoryFilter";
import QuoteCard from "@/components/QuoteCard";
import ShuffleButton from "@/components/ShuffleButton";
import InstaCardModal from "@/components/InstaCardModal";

function getDailyQuote(filteredQuotes: Quote[]): Quote {
  if (filteredQuotes.length === 0) return quotes[0];
  const today = new Date();
  const dayIndex =
    today.getFullYear() * 366 +
    (today.getMonth() + 1) * 31 +
    today.getDate();
  return filteredQuotes[dayIndex % filteredQuotes.length];
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [shuffledQuote, setShuffledQuote] = useState<Quote | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const filteredQuotes = useMemo(
    () =>
      selectedCategory
        ? quotes.filter((q) => q.category === selectedCategory)
        : quotes,
    [selectedCategory]
  );

  const currentQuote = shuffledQuote ?? getDailyQuote(filteredQuotes);

  const handleCategoryChange = useCallback((cat: Category | null) => {
    setSelectedCategory(cat);
    setShuffledQuote(null);
    setAnimKey((k) => k + 1);
  }, []);

  const handleShuffle = useCallback(() => {
    const pool = filteredQuotes.filter((q) => q.text !== currentQuote.text);
    if (pool.length === 0) return;
    const randomIdx = Math.floor(Math.random() * pool.length);
    setShuffledQuote(pool[randomIdx]);
    setAnimKey((k) => k + 1);
  }, [filteredQuotes, currentQuote]);

  return (
    <main className="min-h-screen bg-cream flex flex-col">
      {/* 헤더 */}
      <header className="pt-12 pb-6 text-center">
        <h1 className="font-serif text-2xl md:text-3xl text-ink tracking-tight">
          시호일일
        </h1>
        <p className="mt-1 text-xs font-sans text-accent tracking-[0.15em]">
          時好日日
        </p>
        <p className="mt-3 text-sm font-sans text-sub max-w-xs mx-auto leading-relaxed">
          좋은 날을 기다리기보다,
          <br />
          좋음의 마음으로 매일을 살아가는 삶의 태도
        </p>
      </header>

      {/* 카테고리 필터 */}
      <section className="px-4 pb-6">
        <CategoryFilter
          selected={selectedCategory}
          onSelect={handleCategoryChange}
        />
      </section>

      {/* 오늘의 글귀 라벨 */}
      <div className="text-center mb-2">
        <span className="text-xs font-sans text-sub/60 tracking-wider">
          오늘의 글귀
        </span>
      </div>

      {/* 글귀 카드 */}
      <section className="flex-1 flex items-center justify-center px-4 py-8">
        <div key={animKey}>
          <QuoteCard quote={currentQuote} />
        </div>
      </section>

      {/* 하단 액션 버튼 */}
      <section className="pb-12 flex flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <ShuffleButton onClick={handleShuffle} />
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-cream text-sm font-sans transition-all duration-300 hover:bg-accent/80 active:scale-95"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            카드 만들기
          </button>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="pb-8 text-center">
        <div className="w-8 h-px bg-accent/20 mx-auto mb-4" />
        <p className="text-[11px] font-sans text-sub/40">
          &copy; 시호일일 sihoilil
        </p>
      </footer>

      {/* 인스타 카드 모달 */}
      {showModal && (
        <InstaCardModal
          quote={currentQuote}
          onClose={() => setShowModal(false)}
        />
      )}
    </main>
  );
}
