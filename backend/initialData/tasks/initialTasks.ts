import { daysAgo, daysFromNow, formatFullDate, formatShortDate } from '../dateHelpers.js';

export function buildInitialTasks(userId: string, baseDate: Date = new Date()) {
    const yesterday = daysAgo(1, baseDate);
    const twoDaysAgo = daysAgo(2, baseDate);
    const threeDaysAgo = daysAgo(3, baseDate);
    const fourDaysAgo = daysAgo(4, baseDate);
    const fiveDaysAgo = daysAgo(5, baseDate);

    return [
        {
            userId,
            title: 'Learning Russian Language',
            description:
                'Build daily Russian fluency step by step — master the Cyrillic script, lock in core vocabulary, practice noun cases, and shadow spoken dialogues.',
            tags: ['Russian', 'Language', 'Daily'],
            priority: 'High' as const,
            status: 'in_progress' as const,
            isPrivate: false,
            isHabit: true,
            isSample: true,
            consequenceOfSkipping: 'Lose vocabulary retention and break your daily pronunciation rhythm.',
            consequencesOfSkipping: [
                'Lose vocabulary retention and break your daily pronunciation rhythm',
                'Fall behind on noun case drills before speaking practice',
            ],
            startTime: daysAgo(14, baseDate),
            endTime: daysFromNow(16, baseDate),
            currentStreak: 5,
            bestStreak: 7,
            lastCompletedDate: yesterday,
            completionHistory: [fiveDaysAgo, fourDaysAgo, threeDaysAgo, twoDaysAgo, yesterday],
