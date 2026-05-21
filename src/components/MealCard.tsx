/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, HelpCircle, Flame } from "lucide-react";
import { MealDetail } from "../types";
import AllergyChips from "./AllergyChips";

interface MealCardProps {
  meal: MealDetail;
}

export default function MealCard({ meal }: MealCardProps) {
  const isLunch = meal.mealType === "중식";
  
  // Custom design specs based on types
  const badgeBg = isLunch ? "bg-[#d5ed7d] text-[#3e4c00]" : "bg-[#e5e2db] text-[#444939]";
  const borderCol = isLunch ? "border-[#4f6f00]" : "border-[#747967]";
  
  // Protein progress based on blueprints
  const proteinProgress = isLunch ? 85 : 60;
  const progressBg = isLunch ? "bg-[#3c5500]" : "bg-[#c1cc98]";

  return (
    <div className={`bg-white rounded-2xl p-6 custom-shadow border-l-4 ${borderCol} transition-all duration-300 hover:translate-y-[-2px] hover:shadow-md`}>
      {/* Card Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className={`px-3 py-1 ${badgeBg} rounded-full text-[11px] font-bold tracking-wider mb-2.5 inline-block uppercase`}>
            {meal.mealType} {isLunch ? "LUNCH" : "DINNER"}
          </span>
          <h3 className="text-lg font-bold text-[#1c1c17] tracking-tight flex items-center gap-1.5">
            {meal.title}
            {isLunch && <Sparkles size={14} className="text-[#3c5500]" />}
          </h3>
        </div>
        
        <div className="flex flex-col items-end shrink-0">
          <span className="text-[17px] font-bold text-[#3c5500] flex items-center gap-1">
            <Flame size={14} className="text-[#6B7F1A]" />
            {meal.totalCalories} kcal
          </span>
        </div>
      </div>

      {/* Menu Dishes */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-x-1.5 gap-y-1 text-[#444939] leading-relaxed text-[15px] font-medium">
          {meal.dishes.map((dish, idx) => {
            // Check if it's the main dish to highlight it slightly like the screenshot
            const isMain = idx === 2 || (isLunch && dish.includes("돈육")) || (!isLunch && dish.includes("참치"));
            return (
              <span key={`${dish}-${idx}`} className="inline-block">
                <span className={isMain ? "text-[#3c5500] font-bold" : ""}>
                  {dish}
                </span>
                {idx < meal.dishes.length - 1 && <span className="text-[#747967]/40 font-normal">,</span>}
              </span>
            );
          })}
        </div>
      </div>

      {/* Allergens Warn Section */}
      {meal.allergens && meal.allergens.length > 0 && (
        <div className="mb-4 pt-1 border-t border-[#EEF0EA]">
          <p className="text-[11px] text-[#747967] mb-1.5 font-semibold">알레르기 정보</p>
          <AllergyChips allergens={meal.allergens} />
        </div>
      )}

      {/* Protein Achievement Progress Bar */}
      <div className="pt-2 border-t border-[#EEF0EA]">
        <div className="flex justify-between items-end mb-1.5 text-xs">
          <span className="text-[#444939] font-medium">단백질 달성률</span>
          <span className={`font-bold ${isLunch ? "text-[#3c5500]" : "text-[#747967]"}`}>
            {proteinProgress}%
          </span>
        </div>
        
        {/* Progress track */}
        <div className="w-full h-2 bg-[#EEF0EA] rounded-full overflow-hidden">
          <div
            className={`h-full ${progressBg} rounded-full transition-all duration-1000`}
            style={{ width: `${proteinProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
