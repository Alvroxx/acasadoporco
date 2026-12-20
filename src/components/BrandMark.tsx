import React from "react";
import Image from "next/image";
import { assetPath } from "@/lib/asset";

interface BrandMarkProps {
  compact?: boolean;
  tone?: "light" | "dark";
}

export function BrandMark({ compact = false, tone = "light" }: BrandMarkProps) {
  const textColor = tone === "light" ? "text-[#F4EFE6]" : "text-[#1A1512]";
  const subColor = tone === "light" ? "text-[#C5A059]" : "text-[#8B6B2E]";

  return (
    <div className="flex items-center gap-3.5 select-none">
      <div
        className={`relative shrink-0 overflow-hidden ${
          compact ? "h-10 w-14 sm:h-11 sm:w-16" : "h-14 w-20"
        }`}
      >
        <Image
          src={assetPath("/images/official/logo-oficial.png")}
          alt="Logo Oficial A Casa do Porco Bar"
          fill
          sizes="96px"
          className={`object-contain ${
            tone === "light" ? "invert brightness-110" : ""
          }`}
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-editorial tracking-[0.12em] uppercase ${textColor} ${
            compact ? "text-base sm:text-lg" : "text-xl sm:text-2xl"
          } font-medium`}
        >
          A Casa do Porco
        </span>
        <span
          className={`mt-1 text-[9.5px] font-medium tracking-[0.34em] uppercase ${subColor}`}
        >
          Bar · República · SP
        </span>
      </div>
    </div>
  );
}
