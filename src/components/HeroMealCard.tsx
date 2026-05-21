/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Heart, Star } from "lucide-react";
import { formatKoreanDate } from "../utils";

interface HeroMealCardProps {
  selectedDate: Date;
  onFavoriteToggle?: (isFav: boolean) => void;
  isWeekendToday?: boolean;
}

export default function HeroMealCard({ selectedDate, onFavoriteToggle, isWeekendToday }: HeroMealCardProps) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newLiked = !isLiked;
    setIsLiked(newLiked);
    if (onFavoriteToggle) {
      onFavoriteToggle(newLiked);
    }
  };

  return (
    <div className="relative h-64 w-full rounded-2xl overflow-hidden group cursor-pointer active:scale-[0.99] transition-all duration-300 custom-shadow border border-[#6B7F1A]/10">
      {/* Background Image */}
      <img
        alt="치즈돈까스 정식"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        referrerPolicy="no-referrer"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjH9-patcVWHpMpMRm-p5g1sjSBCWts3I9uQykJptRkJNjHuNnyIRQHzxoGaQ7rFfKvqXwarUjKE_brnqlkN6QCIi-fw5Mf_gF4LVfjMyw42jmNpJvxB4FEQS4I3P3A1U29bokpJFcjGaCv8rKxssxYbkPEfFjncFjeXcMeVUtsla4ft04piM9lip_mMCmXDFANbEtg6igxtJlWPi_plsEJUzs3ytn3AycAtEpjLuc0Cea2dpLwAOuR8NmPyeVtEgmQ3VlCF6HWRk"
      />
      
      {/* Dark overlay for text contrast */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Header Badges */}
      <div className="absolute top-4 left-4 flex flex-col gap-1">
        <span className="bg-[#4F6F00] text-white text-[10px] font-bold px-3 py-1 rounded-full w-fit uppercase tracking-wider shadow-sm">
          오늘의 추천 급식
        </span>
        <div className="flex items-center gap-1.5 mt-1">
          <p className="text-white/90 font-medium text-xs">
            {formatKoreanDate(selectedDate)}
          </p>
          {isWeekendToday && (
            <span className="bg-[#FFE7DD] text-[#ba1a1a] text-[9px] font-bold px-1.5 py-0.5 rounded-md">
              다음 급식일
            </span>
          )}
        </div>
      </div>

      {/* Heart Toggle Button */}
      <button
        onClick={handleLike}
        className="absolute top-4 right-4 bg-black/30 backdrop-blur-md p-2.5 rounded-full text-white hover:bg-black/50 hover:scale-110 active:scale-90 transition-all duration-200"
        title="찜하기"
      >
        <Heart
          size={18}
          className={`transition-colors duration-300 ${isLiked ? "fill-[#ba1a1a] text-[#ba1a1a]" : "text-white"}`}
        />
      </button>

      {/* Bottom Specs */}
      <div className="absolute bottom-5 left-5 right-5 flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl md:text-2xl font-bold text-white drop-shadow-md tracking-tight leading-tight">
            치즈돈까스 정식
          </h2>
          <div className="flex items-center gap-2">
            <span className="text-[#c9f17c] font-bold text-sm tracking-wide">
              845 kcal
            </span>
            <span className="text-white/70 text-xs hidden sm:inline">
              · 친환경현미밥, 수제치즈돈까스와 특제소스
            </span>
          </div>
        </div>
        
        {/* Rating Badge */}
        <div className="bg-[#d2ea7a]/95 backdrop-blur-sm px-3.5 py-1.5 rounded-xl text-[#1c1c17] flex items-center gap-1 shadow-sm font-semibold text-xs border border-[#4f6f00]/10 shrink-0">
          <Star size={12} className="fill-[#1c1c17] text-[#1c1c17]" />
          <span>4.9</span>
        </div>
      </div>
    </div>
  );
}
