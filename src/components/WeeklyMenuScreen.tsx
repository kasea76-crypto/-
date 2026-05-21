/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Apple, ThumbsUp, Calendar, AlertCircle } from "lucide-react";
import { MealDetail } from "../types";
import { formatDateKey, getWeekOfMonth, getWeekDates } from "../utils";
import MealCard from "./MealCard";

interface WeeklyMenuScreenProps {
  selectedDate: Date;
  meals: MealDetail[];
  onSelectDate: (date: Date) => void;
  weekDates: Date[];
}

export default function WeeklyMenuScreen({
  selectedDate,
  meals,
  onSelectDate,
  weekDates,
}: WeeklyMenuScreenProps) {
  const selectedKey = formatDateKey(selectedDate);
  const selectedDayMeals = meals.filter((m) => m.dateKey === selectedKey);
  const lunch = selectedDayMeals.find((m) => m.mealType === "중식");
  const dinner = selectedDayMeals.find((m) => m.mealType === "석식");

  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

  return (
    <div className="space-y-6">
      {/* 1. Header label with Week number styling */}
      <section className="bg-white rounded-2xl p-5 custom-shadow border border-[#6B7F1A]/10">
        <p className="text-[11px] font-bold text-[#3c5500] tracking-widest uppercase mb-1">
          WEEKLY MENU
        </p>
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-[#1c1c17]">주간 식단표</h2>
          <span className="text-sm font-semibold text-[#747967] flex items-center gap-1">
            <Calendar size={13} />
            {getWeekOfMonth(selectedDate)}
          </span>
        </div>
      </section>

      {/* 2. Interactive Weekday Date Buttons Selector Row */}
      <section className="overflow-x-auto no-scrollbar py-1">
        <div className="flex gap-2.5 min-w-max">
          {weekDates.map((date, idx) => {
            const dateKey = formatDateKey(date);
            const isActive = dateKey === selectedKey;
            const isToday = formatDateKey(new Date()) === dateKey;
            const dayName = weekdays[date.getDay()];
            const dayNum = date.getDate();

            return (
              <button
                key={`${dateKey}-${idx}`}
                onClick={() => onSelectDate(date)}
                className={`flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer min-w-[62px] ${
                  isActive
                    ? "bg-[#3c5500] text-white shadow-active scale-105"
                    : "bg-[#f6f3eb] text-[#444939] hover:bg-[#e5e2db] border border-[#6B7F1A]/10"
                }`}
              >
                <span className={`text-[11px] font-bold uppercase ${isActive ? "text-white/80" : "text-[#747967]"}`}>
                  {dayName}
                </span>
                <span className="text-[17px] font-extrabold pr-0.5">{dayNum}</span>
                {isToday && (
                  <span className={`w-1 h-1 rounded-full ${isActive ? "bg-white" : "bg-[#3c5500]"}`} />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Meals List Section */}
      <div className="space-y-5">
        {selectedDayMeals.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-[#6B7F1A]/10 custom-shadow space-y-2">
            <AlertCircle size={32} className="mx-auto text-[#747967]" />
            <p className="text-[#1c1c17] font-semibold text-sm">해당 날짜의 급식 일정이 없습니다.</p>
            <p className="text-xs text-[#747967]">평일 식단을 선택하여 영양 성분이나 레시피를 확인해 주세요.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {lunch && (
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#3c5500] px-1">중식 식단 요약</p>
                <MealCard meal={lunch} />
              </div>
            )}
            {dinner && (
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#747967] px-1">석식 식단 요약</p>
                <MealCard meal={dinner} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. Decorative Bento info cards */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-[#4f6f00] p-4.5 rounded-2xl flex flex-col justify-between aspect-square customer-shadow transition-transform hover:scale-[1.02]">
          <Apple className="text-[#c9f17c]" size={24} />
          <div className="space-y-0.5">
            <p className="text-white font-bold text-[15px]">오늘의 영양</p>
            <p className="text-[#c9f17c] opacity-90 text-[11px] font-medium">균형 잡힌 식단입니다</p>
          </div>
        </div>

        <div className="bg-[#d2ea7a] p-4.5 rounded-2xl flex flex-col justify-between aspect-square customer-shadow transition-transform hover:scale-[1.02] border border-[#4f6f00]/5">
          <ThumbsUp className="text-[#576a00]" size={24} />
          <div className="space-y-0.5">
            <p className="text-[#1c1c17] font-bold text-[15px]">메뉴 평가</p>
            <p className="text-[#576a00] opacity-90 text-[11px] font-medium">친구들의 별점 4.8</p>
          </div>
        </div>
      </section>
    </div>
  );
}
