/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Coffee, Moon, Sun, TrendingUp, Info } from "lucide-react";
import { MealDetail } from "../types";
import { formatDateKey, formatKoreanDate, isWeekend } from "../utils";
import HeroMealCard from "./HeroMealCard";
import MealCard from "./MealCard";

interface HomeScreenProps {
  selectedDate: Date;
  meals: MealDetail[];
  onSetScreen?: (screen: "home" | "weekly" | "nutrition" | "profile") => void;
}

export default function HomeScreen({ selectedDate, meals, onSetScreen }: HomeScreenProps) {
  const currentKey = formatDateKey(selectedDate);
  const dayMeals = meals.filter((m) => m.dateKey === currentKey);
  const lunch = dayMeals.find((m) => m.mealType === "중식");
  const dinner = dayMeals.find((m) => m.mealType === "석식");

  const isWeekendToday = isWeekend(selectedDate);

  return (
    <div className="space-y-6">
      {/* 1. Hero Food Image Card */}
      <HeroMealCard selectedDate={selectedDate} isWeekendToday={isWeekendToday} />

      {/* Weekend Notification banner if empty */}
      {dayMeals.length === 0 && (
        <div className="bg-[#FFE7DD] border border-[#ba1a1a]/10 rounded-2xl p-5 text-center space-y-2 custom-shadow">
          <Info size={28} className="mx-auto text-[#ba1a1a]" />
          <p className="text-[#1c1c17] font-bold text-sm">
            해당 날짜의 급식 정보가 아직 없습니다.
          </p>
          <p className="text-xs text-[#747967]">
            토요일 및 일요일, 또는 공휴일에는 급식이 제공되지 않습니다. 다음 월요일 식단을 확인해 주세요!
          </p>
          {onSetScreen && (
            <button
              onClick={() => onSetScreen("weekly")}
              className="mt-2 text-xs font-bold text-[#3c5500] underline"
            >
              주간 식단표에서 다음 날짜 확인하기
            </button>
          )}
        </div>
      )}

      {/* 2. Menu Sections Grid */}
      {dayMeals.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {lunch && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <Sun size={16} className="text-[#3c5500]" />
                <h3 className="font-bold text-sm text-[#3c5500]">오늘의 추천 중식</h3>
              </div>
              <MealCard meal={lunch} />
            </div>
          )}

          {dinner && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <Moon size={16} className="text-[#444939]" />
                <h3 className="font-bold text-sm text-[#444939]">가벼운 저녁 석식</h3>
              </div>
              <MealCard meal={dinner} />
            </div>
          )}
        </div>
      )}

      {/* 3. Nutrition Ingredient Summary Row (Bento/Card) */}
      <section className="bg-[#FAF7EF] rounded-2xl p-6 custom-shadow border border-[#6B7F1A]/10 space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h4 className="font-bold text-[#3c5500] text-sm">오늘의 대표 영양성분 비율</h4>
            <p className="text-[11px] text-[#747967]">에너지 권장 섭취 비중 기준</p>
          </div>
          <TrendingUp size={16} className="text-[#3c5500]" />
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#1c1c17] font-semibold">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3c5500]" />
                탄수화물
              </span>
              <span>65%</span>
            </div>
            <div className="w-full h-2 bg-[#EEF0EA] rounded-full overflow-hidden">
              <div className="h-full bg-[#3c5500] w-[65%] rounded-full transition-all duration-1000" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#1c1c17] font-semibold">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#6db33f]" />
                단백질
              </span>
              <span>20%</span>
            </div>
            <div className="w-full h-2 bg-[#EEF0EA] rounded-full overflow-hidden">
              <div className="h-full bg-[#6db33f] w-[20%] rounded-full transition-all duration-1000" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#1c1c17] font-semibold">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c1cc98]" />
                지방
              </span>
              <span>15%</span>
            </div>
            <div className="w-full h-2 bg-[#EEF0EA] rounded-full overflow-hidden">
              <div className="h-full bg-[#c1cc98] w-[15%] rounded-full transition-all duration-1000" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
