"use client";

import { Quote, hashtags, categoryHashtags } from "@/data/quotes";
import { useState, useCallback } from "react";

interface InstaCardModalProps {
  quote: Quote;
  onClose: () => void;
}

export default function InstaCardModal({
  quote,
  onClose,
}: InstaCardModalProps) {
  const [copied, setCopied] = useState(false);

  const caption = `${quote.text.replace(/\n/g, "\n")}\n\n${hashtags} ${categoryHashtags[quote.category]}`;

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = caption;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [caption]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* 배경 오버레이 */}
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" />

      {/* 모달 콘텐츠 */}
      <div
        className="relative w-full max-w-sm animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 닫기 버튼 */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-cream/80 hover:text-cream text-sm font-sans z-10"
        >
          닫기 ✕
        </button>

        {/* 인스타 카드 4:5 비율 */}
        <div
          className="relative bg-cream rounded-lg overflow-hidden shadow-2xl"
          style={{ aspectRatio: "4/5" }}
          id="insta-card"
        >
          {/* 상단 장식 */}
          <div className="absolute top-0 left-0 right-0 h-px bg-accent/20" />

          <div className="flex flex-col items-center justify-center h-full px-10">
            {/* 카테고리 */}
            <span className="text-xs font-sans text-accent tracking-widest mb-8">
              — {quote.category} —
            </span>

            {/* 글귀 */}
            <p className="quote-text text-lg text-ink text-center leading-loose">
              {quote.text}
            </p>

            {/* 브랜드 */}
            <div className="mt-10 flex flex-col items-center gap-1">
              <div className="w-8 h-px bg-accent/40" />
              <span className="mt-3 text-[11px] font-sans text-accent/60 tracking-[0.2em]">
                시호일일 時好日日
              </span>
            </div>
          </div>

          {/* 하단 장식 */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-accent/20" />
        </div>

        {/* 캡션 & 해시태그 영역 */}
        <div className="mt-4 bg-white/90 backdrop-blur rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-sans font-medium text-ink">
              캡션 + 해시태그
            </span>
            <button
              onClick={handleCopy}
              className="text-xs font-sans px-3 py-1 rounded-full bg-accent text-cream transition-all duration-300 hover:bg-accent/80 active:scale-95"
            >
              {copied ? "복사됨!" : "복사"}
            </button>
          </div>
          <p className="text-xs font-sans text-sub leading-relaxed whitespace-pre-line max-h-32 overflow-y-auto">
            {caption}
          </p>
        </div>

        {/* 스크린샷 안내 */}
        <p className="mt-3 text-center text-[11px] font-sans text-cream/60">
          카드를 길게 눌러 스크린샷을 저장하세요
        </p>
      </div>
    </div>
  );
}
