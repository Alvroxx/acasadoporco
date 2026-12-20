import React from "react";

interface BrandMarkProps {
  compact?: boolean;
  tone?: "light" | "dark";
}

export function BrandMark({ compact = false, tone = "light" }: BrandMarkProps) {
  const textColor = tone === "light" ? "text-[#F4EFE6]" : "text-[#1A1512]";
  const subColor = tone === "light" ? "text-[#C5A059]" : "text-[#8B6B2E]";

  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#0E0C0B]/70 shadow-[0_0_24px_rgba(197,160,89,0.12)]">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="h-7 w-7 text-[#C5A059]"
        >
          <circle
            cx="20"
            cy="20"
            r="17.5"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="2 2.5"
            opacity="0.65"
          />
          <text
            x="20"
            y="24.5"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Georgia, serif"
            fontSize="13.5"
            letterSpacing="1.2"
            fontWeight="500"
          >
            CP
          </text>
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-editorial tracking-[0.14em] uppercase ${textColor} ${
            compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"
          } font-medium`}
        >
          A Casa do Porco
        </span>
        <span
          className={`mt-1 text-[9.5px] font-medium tracking-[0.34em] uppercase ${subColor}`}
        >
          Bar · São Paulo
        </span>
      </div>
    </div>
  );
}
