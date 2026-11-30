import { daysAgo, daysFromNow, formatFullDate, formatShortDate } from '../dateHelpers.js';

export function buildInitialTasks(userId: string, baseDate: Date = new Date()) {
    const yesterday = daysAgo(1, baseDate);
    const twoDaysAgo = daysAgo(2, baseDate);
    const threeDaysAgo = daysAgo(3, baseDate);
    const fourDaysAgo = daysAgo(4, baseDate);
    const fiveDaysAgo = daysAgo(5, baseDate);
