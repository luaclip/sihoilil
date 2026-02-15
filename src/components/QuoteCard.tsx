"use client";

import { Quote } from "@/data/quotes";

interface QuoteCardProps {
  quote: Quote;
}

export default function QuoteCard({ quote }: QuoteCardProps) {
  return (
    <div className="animate-fade-in" key={quote.text}>
      <div className="max-w-lg mx-auto px-6">
        {/* 카테고리 뱃지 */}
        <div className="flex justify-center mb-8">
          <span className="text-xs font-sans text-accent tracking-widest uppercase">
            — {quote.category} —
          </span>
        </div>

        {/* 글귀 */}
        <p className="quote-text text-xl md:text-2xl text-ink text-center leading-relaxed">
          {quote.text}
        </p>

        {/* 브랜드 서명 */}
        <div className="mt-10 text-center">
          <span className="text-xs font-sans text-accent/60 tracking-wider">
            시호일일 時好日日
          </span>
        </div>
      </div>
    </div>
  );
}
