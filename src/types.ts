/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MealDetail {
  id: string;
  schoolName: "씨마스고등학교";
  date: string; // YYYY-MM-DD
  dateKey: string; // YYYYMMDD
  dayOfWeek: string; // 월, 화, 수, 목, 금
  mealType: "중식" | "석식";
  title: string; // "오늘의 추천 메뉴", "가벼운 저녁 식사", etc.
  dishes: string[]; // e.g. ['친환경현미밥', '쇠고기미역국']
  totalCalories: number; // e.g. 845
  nutrition: {
    protein: number; // grams
    carbs: number;   // grams
    fat: number;     // grams
  };
  allergens: string[]; // ['돼지고기', '쇠고기', '대두', '밀']
}

export interface MenuItem {
  id: string;
  name: string;
  category: "밥류" | "국/찌개" | "반찬" | "디저트";
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  allergens: string[];
}

export interface UserProfile {
  name: string;
  role: string; // "2학년 3반 15번"
  avatarUrl: string;
  allergens: string[]; // ['우유', '땅콩']
  allergyAlertEnabled: boolean;
  dailyAlertEnabled: boolean;
}
