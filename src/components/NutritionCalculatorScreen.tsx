/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Check, Save, Sparkles, SlidersHorizontal, Plus } from "lucide-react";
import { MenuItem } from "../types";
import { calculatorMenuItems } from "../mealsData";

export default function NutritionCalculatorScreen() {
  const [items, setItems] = useState<MenuItem[]>(() =>
    calculatorMenuItems.map((item) => {
      // Pre-select "현미밥" and "돼지고기 김치찌개" to match screenshot default state!
      if (item.name === "현미밥" || item.name === "돼지고기 김치찌개") {
        return { ...item, selected: true };
      }
      return { ...item, selected: false };
    })
  );
  
  const [activeCategory, setActiveCategory] = useState<string>("전체");
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Sum up totals
  const selectedItems = items.filter((item) => item.selected);
  const totalCalories = selectedItems.reduce((acc, item) => acc + item.calories, 0);
  const totalProtein = selectedItems.reduce((acc, item) => acc + item.protein, 0);
  const totalCarbs = selectedItems.reduce((acc, item) => acc + item.carbs, 0);
  const totalFat = selectedItems.reduce((acc, item) => acc + item.fat, 0);

  // Recommendation rate percent (based on 1100kcal average standard meal targets for high school students)
  const percentRec = Math.min(Math.round((totalCalories / 1120) * 100), 100);

  // Handle item checklist selection
  const handleToggle = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item))
    );
  };

  const handleSave = () => {
    setSaveMessage("계산 결과가 학급 급식 영양 수첩에 성공적으로 저장되었습니다!");
    setTimeout(() => {
      setSaveMessage(null);
    }, 4000);
  };

  // Categories config
  const categories = ["전체", "밥류", "국/찌개", "반찬", "디저트"];
  const filteredItems = activeCategory === "전체" 
    ? items 
    : items.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-6">
      {/* 1. Dynamic Nutrition Summary Card */}
      <section className="bg-white rounded-2xl p-6 shadow-soft border-2 border-[#4f6f00]/10 space-y-5">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-xs font-bold text-[#747967] mb-1">오늘의 선택 영양</h2>
            <p className="text-2xl font-black text-[#3c5500]">
              {totalCalories} <span className="text-sm font-bold text-[#444939]">kcal</span>
            </p>
          </div>
          <div className="bg-[#4F6F00] text-white px-3 py-1 rounded-full text-[11px] font-bold shadow-sm tracking-wide">
            권장량 {percentRec}%
          </div>
        </div>

        <div className="space-y-4 pt-1">
          {/* Protein */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-[#444939]">
              <span>단백질</span>
              <span className="text-[#3c5500] font-bold">{totalProtein}g / 60g</span>
            </div>
            <div className="w-full bg-[#f6f3eb] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#3c5500] h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.min((totalProtein / 60) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Carbs */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-[#444939]">
              <span>탄수화물</span>
              <span className="text-[#3c5500] font-bold">{totalCarbs}g / 250g</span>
            </div>
            <div className="w-full bg-[#f6f3eb] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#3c5500] h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.min((totalCarbs / 250) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Fat */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium text-[#444939]">
              <span>지방</span>
              <span className="text-[#3c5500] font-bold">{totalFat}g / 50g</span>
            </div>
            <div className="w-full bg-[#f6f3eb] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#3c5500] h-full rounded-full transition-all duration-300"
                style={{ width: `${Math.min((totalFat / 50) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Category Filter Chips Row */}
      <section className="flex gap-2 overflow-x-auto pb-1.5 no-scrollbar">
        {categories.map((cat) => {
          const isActive = cat === activeCategory;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-150 shrink-0 cursor-pointer border ${
                isActive
                  ? "bg-[#3c5500] text-white border-transparent shadow-sm"
                  : "bg-white text-[#444939] border-[#6B7F1A]/10 hover:bg-[#FAF7EF]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </section>

      {/* 3. Filtered Selectable Menu Items Checklist */}
      <section className="space-y-3">
        {filteredItems.map((item) => {
          const isSelected = !!item.selected;
          return (
            <div
              key={item.id}
              onClick={() => handleToggle(item.id)}
              className={`bg-white rounded-2xl p-4 flex items-center justify-between group cursor-pointer border-2 transition-all duration-200 active:scale-[0.99] ${
                isSelected
                  ? "border-[#3c5500] shadow-active"
                  : "border-transparent custom-shadow hover:border-[#3c5500]/25"
              }`}
            >
              <div className="flex items-center gap-4.5">
                {/* Custom Checkbox circle */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isSelected ? "bg-[#3c5500] text-white scale-105" : "border-2 border-[#c4c9b4]"
                  }`}
                >
                  {isSelected && <Check size={16} strokeWidth={3} />}
                </div>

                <div className="space-y-0.5">
                  <h3 className={`text-[15px] transition-colors ${isSelected ? "text-[#3c5500] font-bold" : "text-[#1c1c17] font-semibold"}`}>
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-[#747967]">{item.description}</p>
                    {item.allergens.map((alg) => (
                      <span
                        key={alg}
                        className="bg-[#FFE7DD] text-[#ba1a1a] text-[9px] px-2 py-0.5 rounded-full font-bold"
                      >
                        {alg}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative category marker */}
              <div className={`transition-opacity duration-200 ${isSelected ? "text-[#3c5500]" : "text-[#747967]"}`}>
                <span className="text-xs font-bold bg-[#FAF7EF] px-2.5 py-1 rounded-lg border border-[#6B7F1A]/10">
                  {item.category}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Save Notification message banner */}
      {saveMessage && (
        <div className="bg-[#DDE8B2] text-[#4F6F00] p-4 rounded-xl text-center text-xs font-bold shadow-sm transition-all animate-bounce">
          {saveMessage}
        </div>
      )}

      {/* 4. Save calculations primary button */}
      <button
        onClick={handleSave}
        className="w-full bg-[#3c5500] hover:bg-[#4F6F00] text-white font-bold py-4 rounded-2xl shadow-active active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
      >
        <Save size={18} />
        <span>계산 결과 저장하기</span>
      </button>
    </div>
  );
}
