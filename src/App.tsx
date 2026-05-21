/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from "react";
import { 
  Utensils, 
  Home, 
  Calendar, 
  Calculator, 
  User, 
  Bell, 
  Info,
  CalendarDays,
  Menu
} from "lucide-react";
import { getTodayKST, getWeekDates, getDefaultSelectedDate, formatDateKey, getWeekOfMonth } from "./utils";
import { generateMealsForWeek } from "./mealsData";
import { MealDetail } from "./types";

// Import Screen Components
import HomeScreen from "./components/HomeScreen";
import WeeklyMenuScreen from "./components/WeeklyMenuScreen";
import NutritionCalculatorScreen from "./components/NutritionCalculatorScreen";
import ProfileScreen from "./components/ProfileScreen";

export default function App() {
  const [activeScreen, setActiveScreen] = useState<"home" | "weekly" | "nutrition" | "profile">("home");
  
  // Initialize date coordinates to KST (Asia/Seoul)
  const today = useMemo(() => getTodayKST(), []);
  const [selectedDate, setSelectedDate] = useState<Date>(() => getDefaultSelectedDate(today));

  // Determine week dates based on active selected date
  const weekDates = useMemo(() => getWeekDates(selectedDate), [selectedDate]);

  // Dynamic meal generator for weekDates
  const meals = useMemo(() => generateMealsForWeek(weekDates), [weekDates]);

  // Display a toast of custom actions on desktop
  const [simpleToast, setSimpleToast] = useState<string | null>(null);

  const displayToast = (msg: string) => {
    setSimpleToast(msg);
    setTimeout(() => {
      setSimpleToast(null);
    }, 3000);
  };

  // Switch home and update selected date if weekend
  const handleSelectDateFromCalendar = (date: Date) => {
    setSelectedDate(date);
    displayToast(`${date.getMonth() + 1}월 ${date.getDate()}일 식단이 선택되었습니다.`);
  };

  return (
    <div className="app-shell flex flex-col min-h-screen bg-[#FAF7EF] text-[#2A241A] transition-colors duration-300">
      
      {/* 
        TODO: Prepare GitHub and Vercel deployment.
        TODO: Add actual Gmarket Sans font files to /public/fonts before deployment.
      */}

      {/* Global Toast Alert */}
      {simpleToast && (
        <div className="fixed top-18 right-4 md:right-8 bg-[#4F6F00] text-white px-4 py-2.5 rounded-xl shadow-active text-xs font-bold z-50 animate-bounce">
          {simpleToast}
        </div>
      )}

      {/* responsive Top App Header (.app-header) */}
      <header className="app-header sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-[#EEF0EA] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Logo & Name (씨마스고등학교) */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveScreen("home")}>
            <div className="w-9 h-9 bg-[#DDE8B2] hover:bg-[#c9f17c] rounded-xl flex items-center justify-center transition-transform active:scale-95 duration-200 shadow-sm border border-[#6B7F1A]/10">
              <Utensils size={18} className="text-[#3c5500]" />
            </div>
            <h1 className="text-base sm:text-lg font-bold text-[#3c5500] tracking-tight">
              씨마스고등학교 급식
            </h1>
          </div>

          {/* Desktop Navigation links (.desktop-nav) */}
          <nav className="desktop-nav hidden md:flex items-center gap-1.5">
            <button
              onClick={() => setActiveScreen("home")}
              className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeScreen === "home"
                  ? "bg-[#3c5500] text-white shadow-sm"
                  : "text-[#444939] hover:bg-[#FAF7EF] hover:text-[#3c5500]"
              }`}
            >
              홈
            </button>
            <button
              onClick={() => setActiveScreen("weekly")}
              className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeScreen === "weekly"
                  ? "bg-[#3c5500] text-white shadow-sm"
                  : "text-[#444939] hover:bg-[#FAF7EF] hover:text-[#3c5500]"
              }`}
            >
              식단표
            </button>
            <button
              onClick={() => setActiveScreen("nutrition")}
              className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeScreen === "nutrition"
                  ? "bg-[#3c5500] text-white shadow-sm"
                  : "text-[#444939] hover:bg-[#FAF7EF] hover:text-[#3c5500]"
              }`}
            >
              영양계산
            </button>
            <button
              onClick={() => setActiveScreen("profile")}
              className={`px-4.5 py-2 rounded-xl text-xs font-bold transition-all ${
                activeScreen === "profile"
                  ? "bg-[#3c5500] text-white shadow-sm"
                  : "text-[#444939] hover:bg-[#FAF7EF] hover:text-[#3c5500]"
              }`}
            >
              프로필
            </button>
          </nav>

          {/* Header Action Tools */}
          <div className="flex items-center gap-2">
            <button 
              onClick={() => displayToast("알림 목록이 비어 있습니다.")}
              className="p-2 text-[#444939] hover:bg-[#FAF7EF] rounded-xl active:scale-90 transition-transform relative cursor-pointer"
              title="알림"
            >
              <Bell size={18} />
              <span className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-[#ba1a1a]" />
            </button>

            {/* Desktop Setting visual placeholder indicator */}
            <button 
              onClick={() => setActiveScreen("profile")}
              className="p-1.5 md:p-2 select-none active:scale-95 text-[#444939] hover:bg-[#FAF7EF] rounded-xl cursor-pointer"
              title="아바타"
            >
              <div className="w-7.5 h-7.5 rounded-full overflow-hidden border border-[#DDE8B2]">
                <img
                  alt="Avatar"
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7Fvsp0TKR-L-YHUa4sgl04VnctrTuSTH5UrXmLdY5CNvlBsqUupeHZMTxpCJ2vTVcea5k2MmjetA0YK-UqFLzZqc8-DpYFql8dGPOK1-s-gCxKL8juNzhxdCdayDarjrM2Mq5zAXGyhzv2GG4xUQ5E1oF5z4JqmPyIz4OR72s2gKOtOAi0lbnA2YHogimwJfjWgR540HM6Qhi4NDkshBTyPFKkuridLw7a_3L-fhRscGQhF1lOWQcCc-yBeQICNMIIi62kVlgAf8"
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* Main responsive App Content Area (.app-content) */}
      <main className="app-content flex-grow py-6 sm:py-8">
        <div className="responsive-container max-w-[430px] sm:max-w-[700px] lg:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="screen">
            {activeScreen === "home" && (
              <HomeScreen 
                selectedDate={selectedDate} 
                meals={meals} 
                onSetScreen={setActiveScreen}
              />
            )}

            {activeScreen === "weekly" && (
              <WeeklyMenuScreen
                selectedDate={selectedDate}
                meals={meals}
                onSelectDate={handleSelectDateFromCalendar}
                weekDates={weekDates}
              />
            )}

            {activeScreen === "nutrition" && (
              <NutritionCalculatorScreen />
            )}

            {activeScreen === "profile" && (
              <ProfileScreen />
            )}
          </div>

          {/* 
            TODO: Use dateKey to request meal data from the NEIS API.
            TODO: Replace dynamic mock data with real NEIS meal data.
            TODO: Handle weekends and school holidays from NEIS calendar data.
          */}

        </div>
      </main>

      {/* Footer support credits info */}
      <footer className="w-full text-center py-6 sm:py-8 border-t border-[#EEF0EA] bg-[#FAF7EF] text-[11px] text-[#747967] space-y-1 select-none">
        <p className="font-bold tracking-wider color-[#1c1c17]">
          © 2024 씨마스고등학교 급식
        </p>
        <p className="opacity-75">
          건강하고 맛있는 학교 식단을 지원합니다.
        </p>
      </footer>

      {/* Fixed bottom navigation drawer bar for Mobile screen sizes (.mobile-bottom-nav) */}
      <nav className="mobile-bottom-nav md:hidden fixed bottom-0 left-0 w-full z-50 bg-white border-t border-[#EEF0EA] h-16 flex items-center justify-around px-4 pb-safe shadow-[0px_-4px_20px_rgba(79,111,0,0.06)]">
        <button
          onClick={() => setActiveScreen("home")}
          className={`flex flex-col items-center justify-center py-1 px-4.5 rounded-2xl cursor-pointer transition-all ${
            activeScreen === "home"
              ? "bg-[#3c5500] text-white shadow-sm"
              : "text-[#747967]"
          }`}
        >
          <Home size={18} />
          <span className="text-[10px] font-bold mt-1">홈</span>
        </button>

        <button
          onClick={() => setActiveScreen("weekly")}
          className={`flex flex-col items-center justify-center py-1 px-4.5 rounded-2xl cursor-pointer transition-all ${
            activeScreen === "weekly"
              ? "bg-[#3c5500] text-white shadow-sm"
              : "text-[#747967]"
          }`}
        >
          <CalendarDays size={18} />
          <span className="text-[10px] font-bold mt-1">식단표</span>
        </button>

        <button
          onClick={() => setActiveScreen("nutrition")}
          className={`flex flex-col items-center justify-center py-1 px-4.5 rounded-2xl cursor-pointer transition-all ${
            activeScreen === "nutrition"
              ? "bg-[#3c5500] text-white shadow-sm"
              : "text-[#747967]"
          }`}
        >
          <Calculator size={18} />
          <span className="text-[10px] font-bold mt-1">영양계산</span>
        </button>

        <button
          onClick={() => setActiveScreen("profile")}
          className={`flex flex-col items-center justify-center py-1 px-4.5 rounded-2xl cursor-pointer transition-all ${
            activeScreen === "profile"
              ? "bg-[#3c5500] text-white shadow-sm"
              : "text-[#747967]"
          }`}
        >
          <User size={18} />
          <span className="text-[10px] font-bold mt-1">프로필</span>
        </button>
      </nav>

    </div>
  );
}

