/*
 * TradeNote-Obsidian
 * Copyright (C) 2026 北漠海 (beimohai)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

export type ReviewPeriod = "daily" | "weekly" | "monthly";
export function plainReviewText(text: string): string {
  return text.replace(/!\[\[[^\]]*\]\]/g, "").replace(/!\[[^\]]*\]\((?:[^()]|\([^()]*\))*\)/g, "").replace(/!\[[^\]]*\](?:\[[^\]]*\])?/g, "").replace(/<img\b[^>]*>/gi, "").replace(/data:image\/[^\s)"']+/gi, "").trim();
}
export function reviewRange(date: string, period: ReviewPeriod): { start: string; end: string } {
  const day = new Date(`${date}T12:00:00Z`);
  if (!Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date) throw new Error("无效的复盘日期");
  if (period === "daily") return { start: date, end: date };
  if (period === "monthly") {
    const start = `${date.slice(0, 8)}01`;
    day.setUTCMonth(day.getUTCMonth() + 1, 0);
    return { start, end: day.toISOString().slice(0, 10) };
  }
  const offset = (day.getUTCDay() + 6) % 7;
  day.setUTCDate(day.getUTCDate() - offset);
  const start = day.toISOString().slice(0, 10);
  day.setUTCDate(day.getUTCDate() + 6);
  return { start, end: day.toISOString().slice(0, 10) };
}
