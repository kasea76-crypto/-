/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MealDetail, MenuItem } from "./types";
import { formatDateKey } from "./utils";

// Static definitions of meal plans (Mon-Fri) that we will map to the target week.
const mealBlueprint = [
  {
    dayIndex: 1, // Mon
    dayOfWeek: "월",
    lunch: {
      title: "마파두부 덮밥 정식",
      dishes: ["마파두부덮밥", "가쓰오장국", "꿔바로우", "짜사이무침", "배추김치", "망고푸딩"],
      totalCalories: 810,
      nutrition: { protein: 28, carbs: 125, fat: 18 },
      allergens: ["대두", "밀", "돼지고기"]
    },
    dinner: {
      title: "든든한 설렁탕 한그릇",
      dishes: ["설렁탕정식", "소면사리", "오징어초무침", "깍두기", "사과주스"],
      totalCalories: 750,
      nutrition: { protein: 35, carbs: 95, fat: 20 },
      allergens: ["쇠고기", "대두", "밀"]
    }
  },
  {
    dayIndex: 2, // Tue
    dayOfWeek: "화",
    lunch: {
      title: "환절기 영양 삼계탕",
      dishes: ["차수수밥", "한방삼계탕", "오리훈제구이", "머스타드디핑", "아삭이고추된장무침", "석박지"],
      totalCalories: 890,
      nutrition: { protein: 45, carbs: 115, fat: 30 },
      allergens: ["닭고기", "대두", "밀"]
    },
    dinner: {
      title: "가벼운 파스타 식사",
      dishes: ["미트볼스파게티", "마늘바게트구이", "양송이스프", "수제모듬피클", "오렌지주스"],
      totalCalories: 780,
      nutrition: { protein: 30, carbs: 110, fat: 22 },
      allergens: ["우유", "대두", "밀", "토마토", "돼지고기"]
    }
  },
  {
    dayIndex: 3, // Wed
    dayOfWeek: "수",
    lunch: {
      title: "전통 한식 소불고기 비빔밥",
      dishes: ["불고기비빔밥", "팽이버섯두부국", "수제약고추장", "수수부꾸미", "백김치", "꿀수박"],
      totalCalories: 790,
      nutrition: { protein: 26, carbs: 120, fat: 16 },
      allergens: ["쇠고기", "대두", "밀"]
    },
    dinner: {
      title: "치킨마요 정규 식단",
      dishes: ["치킨마요덮밥", "맑은콩나물국", "국물국수떡볶이", "새콤단무지", "딸기요구르트"],
      totalCalories: 815,
      nutrition: { protein: 29, carbs: 130, fat: 21 },
      allergens: ["닭고기", "난류", "대두", "밀", "우유"]
    }
  },
  {
    dayIndex: 4, // Thu
    dayOfWeek: "목",
    lunch: {
      title: "오늘의 추천 메뉴", // Required for Thursday recommendation screen
      dishes: ["친환경현미밥", "쇠고기미역국", "매콤돈육강정", "숙주미나리무침", "배추김치"],
      totalCalories: 845,
      nutrition: { protein: 32, carbs: 110, fat: 25 },
      allergens: ["대두", "밀", "쇠고기", "돼지고기"]
    },
    dinner: {
      title: "가벼운 저녁 식사",
      dishes: ["참치마요덮밥", "유부장국", "매콤떡볶이", "깍두기", "요구르트"],
      totalCalories: 720,
      nutrition: { protein: 20, carbs: 105, fat: 22 },
      allergens: ["난류", "우유", "대두", "밀"]
    }
  },
  {
    dayIndex: 5, // Fri
    dayOfWeek: "금",
    lunch: {
      title: "든든한 부대찌개와 삼겹살",
      dishes: ["혼합잡곡밥", "햄모듬부대찌개", "삼겹살오븐구이", "새콤달콤파채무침", "쌈장", "배추김치", "시원한식혜"],
      totalCalories: 920,
      nutrition: { protein: 38, carbs: 105, fat: 35 },
      allergens: ["돼지고기", "대두", "밀"]
    },
    dinner: {
      title: "매콤해물우동 디너",
      dishes: ["해물볶음우동", "미소된장국", "버터갈릭감자튀김", "아삭깍두기", "레몬에이드"],
      totalCalories: 690,
      nutrition: { protein: 22, carbs: 98, fat: 24 },
      allergens: ["새우", "오징어", "대두", "밀"]
    }
  }
];

/**
 * Generates dynamic meal list for the week of the selected date.
 * Maps the 5 days (Mon-Fri) dynamically to their corresponding YYYY-MM-DD strings and date keys.
 * 
 * TODO: Replace dynamic mock data with real NEIS meal data.
 * TODO: Use dateKey to request meal data from the NEIS API.
 * TODO: Handle weekends and school holidays from NEIS calendar data.
 */
export function generateMealsForWeek(weekDates: Date[]): MealDetail[] {
  const result: MealDetail[] = [];
  
  weekDates.forEach((date, index) => {
    const dayIndex = date.getDay(); // 1 = Mon, ..., 5 = Fri
    // Locate the matching blueprint day
    const blueprint = mealBlueprint.find(b => b.dayIndex === dayIndex) || mealBlueprint[index] || mealBlueprint[3];
    
    const dateStr = date.toISOString().split("T")[0];
    const key = formatDateKey(date);
    
    // Add lunch
    result.push({
      id: `${key}-L`,
      schoolName: "씨마스고등학교",
      date: dateStr,
      dateKey: key,
      dayOfWeek: blueprint.dayOfWeek,
      mealType: "중식",
      title: blueprint.lunch.title,
      dishes: blueprint.lunch.dishes,
      totalCalories: blueprint.lunch.totalCalories,
      nutrition: blueprint.lunch.nutrition,
      allergens: blueprint.lunch.allergens
    });

    // Add dinner
    result.push({
      id: `${key}-D`,
      schoolName: "씨마스고등학교",
      date: dateStr,
      dateKey: key,
      dayOfWeek: blueprint.dayOfWeek,
      mealType: "석식",
      title: blueprint.dinner.title,
      dishes: blueprint.dinner.dishes,
      totalCalories: blueprint.dinner.totalCalories,
      nutrition: blueprint.dinner.nutrition,
      allergens: blueprint.dinner.allergens
    });
  });

  return result;
}

/**
 * Dynamic sample menu items for the Nutrition Calculator Screen
 */
export const calculatorMenuItems: MenuItem[] = [
  {
    id: "item-1",
    name: "현미밥",
    category: "밥류",
    description: "300 kcal · 탄수화물 60g",
    calories: 300,
    protein: 6,
    carbs: 60,
    fat: 1,
    allergens: []
  },
  {
    id: "item-2",
    name: "돼지고기 김치찌개",
    category: "국/찌개",
    description: "250 kcal",
    calories: 250,
    protein: 14,
    carbs: 15,
    fat: 12,
    allergens: ["돼지고기"]
  },
  {
    id: "item-3",
    name: "시금치 나물",
    category: "반찬",
    description: "45 kcal · 식이섬유 3g",
    calories: 45,
    protein: 2,
    carbs: 6,
    fat: 0.5,
    allergens: []
  },
  {
    id: "item-4",
    name: "고등어 구이",
    category: "반찬",
    description: "250 kcal",
    calories: 250,
    protein: 20,
    carbs: 0,
    fat: 18,
    allergens: ["고등어"]
  },
  {
    id: "item-5",
    name: "쇠고기 미역국",
    category: "국/찌개",
    description: "120 kcal",
    calories: 120,
    protein: 10,
    carbs: 5,
    fat: 6,
    allergens: ["쇠고기"]
  },
  {
    id: "item-6",
    name: "매콤돈육강정",
    category: "반찬",
    description: "280 kcal",
    calories: 280,
    protein: 15,
    carbs: 22,
    fat: 11,
    allergens: ["돼지고기", "대두", "밀"]
  },
  {
    id: "item-7",
    name: "요구르트",
    category: "디저트",
    description: "80 kcal",
    calories: 80,
    protein: 1,
    carbs: 18,
    fat: 0,
    allergens: ["우유"]
  },
  {
    id: "item-8",
    name: "망고 푸딩",
    category: "디저트",
    description: "120 kcal",
    calories: 120,
    protein: 1.5,
    carbs: 28,
    fat: 0.5,
    allergens: ["우유"]
  },
  {
    id: "item-9",
    name: "초코 칩 쿠키",
    category: "디저트",
    description: "150 kcal",
    calories: 150,
    protein: 2,
    carbs: 20,
    fat: 7,
    allergens: ["우유", "밀", "난류"]
  }
];
