/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Returns today's Date object adjusted to Asia/Seoul (KST)
 */
export function getTodayKST(): Date {
  const now = new Date();
  try {
    const seoulTime = now.toLocaleString("en-US", { timeZone: "Asia/Seoul" });
    return new Date(seoulTime);
  } catch (e) {
    // Fallback if localestring timezone is not supported
    return now;
  }
}

/**
 * Formats date as "M월 D일 요일" (e.g. "10월 24일 목요일")
 */
export function formatKoreanDate(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdays = ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
  const weekday = weekdays[date.getDay()];
  return `${month}월 ${day}일 ${weekday}`;
}

/**
 * Formats date as YYYYMMDD string
 */
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

/**
 * Returns Date objects for Monday to Friday of the week containing the given date
 */
export function getWeekDates(date: Date): Date[] {
  const currentDay = date.getDay();
  // Monday is 1, Sunday is 0. If Sunday, go back 6 days. Else go back currentDay - 1.
  const diff = currentDay === 0 ? -6 : 1 - currentDay;
  const monday = new Date(date);
  monday.setDate(date.getDate() + diff);

  const dates: Date[] = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d);
  }
  return dates;
}

/**
 * Formats date as "M월 N주차" (e.g. "10월 3주차")
 */
export function getWeekOfMonth(date: Date): string {
  const month = date.getMonth() + 1;
  const weekNum = Math.ceil(date.getDate() / 7);
  return `${month}월 ${weekNum}주차`;
}

/**
 * If today is a weekday, returns today.
 * If today is Saturday or Sunday, returns the next Monday.
 */
export function getDefaultSelectedDate(today: Date): Date {
  const day = today.getDay();
  if (day === 0) { // Sunday -> Next Monday
    const nextMon = new Date(today);
    nextMon.setDate(today.getDate() + 1);
    return nextMon;
  }
  if (day === 6) { // Saturday -> Next Monday
    const nextMon = new Date(today);
    nextMon.setDate(today.getDate() + 2);
    return nextMon;
  }
  return today;
}

/**
 * Cleans NEIS dish string by removing bullet icons, allergy numbers, special chars, and extra space
 */
export function cleanDishName(dish: string): string {
  if (!dish) return "";
  let cleaned = dish;
  
  // Replace html br tags with spaces
  cleaned = cleaned.replace(/<br\s*\/?>/gi, " ");
  
  // Remove parenthesized allergy lists (e.g. "(1.2.5.6.13)" or "(5)")
  cleaned = cleaned.replace(/\s*\([\d.,\s]+\)/g, "");
  
  // Remove trailing allergy keys or dots like "돈까스5.6." or "우동10." or "쇠고기국1"
  // Handles numbers followed by optional dots at word ends or boundaries
  cleaned = cleaned.replace(/\d+\.*/g, "");
  
  // Remove bullet and punctuation stars, dots, bullets
  cleaned = cleaned.replace(/[*ㆍ.•·\-\[\]]/g, "");
  
  // Cleanup multiple spaces
  cleaned = cleaned.replace(/\s+/g, " ");
  
  return cleaned.trim();
}

/**
 * Checks if a date represents a weekend (Sat or Sun)
 */
export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}
