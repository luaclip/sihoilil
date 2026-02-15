"use client";

import { Category, categories } from "@/data/quotes";

interface CategoryFilterProps {
  selected: Category | null;
  onSelect: (cat: Category | null) => void;
}

export default function CategoryFilter({
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-full text-sm font-sans transition-all duration-300 ${
          selected === null
            ? "bg-accent text-cream"
            : "bg-cream text-sub border border-accent/30 hover:border-accent/60"
        }`}
      >
        전체
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full text-sm font-sans transition-all duration-300 ${
            selected === cat
              ? "bg-accent text-cream"
              : "bg-cream text-sub border border-accent/30 hover:border-accent/60"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
