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
            subTasks: [
                {
                    id: 'sub_ru_1',
                    taskId: 'pending_ru',
                    title: 'Cyrillic Alphabet & Sound Drills',
                    description: 'Read and pronounce all 33 Cyrillic letters without relying on Latin transliteration.',
                    dateLabel: 'Completed',
                    dueDate: formatFullDate(fourDaysAgo),
                    timeLeft: 'Completed',
                    status: 'completed',
                    priority: 'High',
                    masterStreak: '5 Days',
                },
                {
                    id: 'sub_ru_2',
                    taskId: 'pending_ru',
                    title: 'Master 50 Essential Words & Flashcards',
                    description: 'Practice high-frequency nouns, greetings, numbers, and kitchen/everyday words.',
                    dateLabel: 'Completed',
                    dueDate: formatFullDate(twoDaysAgo),
                    timeLeft: 'Completed',
                    status: 'completed',
                    priority: 'High',
                    masterStreak: '5 Days',
                },
                {
                    id: 'sub_ru_3',
                    taskId: 'pending_ru',
                    title: 'Core Noun Cases & Verb Conjugations',
                    description: 'Write 5 original sentences daily using Nominative, Accusative, and Prepositional cases.',
                    dateLabel: 'Today',
                    dueDate: formatFullDate(baseDate),
                    timeLeft: 'Today',
                    status: 'in_progress',
                    priority: 'High',
                    masterStreak: '5 Days',
                },
                {
                    id: 'sub_ru_4',
                    taskId: 'pending_ru',
                    title: '20-Min Russian Audio Shadowing',
                    description: 'Listen to slow native Russian audio and repeat phrases aloud to match cadence.',
                    dateLabel: 'Today',
                    dueDate: formatFullDate(daysFromNow(1, baseDate)),
                    timeLeft: '1 day',
                    status: 'in_progress',
                    priority: 'Medium',
                    masterStreak: '3 Days',
                },
                {
                    id: 'sub_ru_5',
                    taskId: 'pending_ru',
                    title: 'Read Short Russian Dialogues Aloud',
                    description: 'Record a 2-minute spoken summary of a short everyday dialogue.',
                    dateLabel: formatShortDate(daysFromNow(3, baseDate)),
                    dueDate: formatFullDate(daysFromNow(3, baseDate)),
                    timeLeft: '3 days',
                    status: 'pending',
                    priority: 'Low',
                    masterStreak: '0 Days',
                },
            ],
            stickyNotes: [
                {
                    id: 'sn_ru_1',
                    title: 'Cyrillic Vowel Cheat Sheet',
                    content: 'Hard vowels: А, О, У, Э, Ы\nSoft vowels: Я, Ё, Ю, Е, И\nAlways practice reading syllables aloud instead of transliterating.',
                    color: 'yellow',
                    isPinned: true,
                    createdAt: fiveDaysAgo.toISOString(),
                    updatedAt: twoDaysAgo.toISOString(),
                },
                {
                    id: 'sn_ru_2',
                    title: 'Daily 20-Min Study Formula',
                    content: '1) 10 min active flashcard recall\n2) 10 min audio shadowing while walking or cooking\nKeep it small so you never skip a day.',
                    color: 'blue',
                    isPinned: false,
                    createdAt: threeDaysAgo.toISOString(),
