import { daysAgo, daysFromNow, toDateISO } from '../dateHelpers.js';

export function buildInitialChallenges(userId: string, baseDate: Date = new Date()) {
    // Challenge 1: Learning Russian Language (3 Phases: Phase 1 & 2 Completed, Phase 3 Active)
    const phase1Notes = [
        'Learned vowels А, О, У, Э, Ы and basic consonant sounds.',
        'Practiced reading 15 simple Russian signs and syllables aloud.',
        'Locked in 15 essential greetings and polite phrases.',
        'Reviewed 25 core nouns and tested Cyrillic handwriting.',
        'Hit 35 words with flashcard recall and fixed tricky letter sounds (Ж, Щ, Ы).',
        'Reached 45 words and read short 2-line introductions smoothly.',
        'Completed all 33 Cyrillic letters + 50 words review without transliteration.',
    ];

    const phase1Logs = phase1Notes.map((note, idx) => {
        const d = daysAgo(24 - idx, baseDate);
        return {
            id: `log_ru_p1_${idx + 1}`,
            dayNumber: idx + 1,
            date: toDateISO(d),
            status: 'completed' as const,
            note,
            timeSpent: `${25 + (idx % 3) * 5}m`,
            createdAt: d.toISOString(),
        };
    });

    const phase2Notes = [
        'Started first 10 essential verbs (быть, делать, знать, говорить, хотеть).',
        'Practiced present tense endings for Group 1 verbs (-ать/-ять).',
        'Added 10 movement and daily routine verbs plus simple sentences.',
        'Studied Nominative vs. Accusative direct objects with real examples.',
        'Wrote 6 original sentences pairing new verbs with kitchen and food nouns.',
        'Practiced Group 2 verb conjugations (-ить) and listened to slow drills.',
        'Active recovery review: skimmed flashcards and listened to Russian radio.',
        'Reached 30 verbs and introduced Prepositional case (в / на + -е endings).',
        'Drilled past tense verb endings (-л, -ла, -ло, -ли) with short stories.',
        'Built 10 conversational question-and-answer pairs from memory.',
        'Reached 45 core verbs and tested case switching between Accusative and Prepositional.',
        'Spoke 5 minutes aloud describing my daily tasks using learned verbs.',
        'Finalized 50 verbs list and fixed common preposition mistakes.',
        'Phase 2 checkpoint passed: 50 verbs and core noun cases locked in.',
    ];

    const phase2Logs = phase2Notes.map((note, idx) => {
        const d = daysAgo(17 - idx, baseDate);
        const isRest = idx === 6;
        return {
            id: `log_ru_p2_${idx + 1}`,
            dayNumber: idx + 1,
            date: toDateISO(d),
            status: (isRest ? 'rest' : 'completed') as 'completed' | 'rest',
            note,
            timeSpent: isRest ? '15m' : `${30 + (idx % 4) * 5}m`,
            createdAt: d.toISOString(),
        };
    });

    const phase3Notes = [
        'Shadowed 15 minutes of slow Russian podcast dialogue during evening prep.',
        'Practiced café ordering and grocery phrases aloud with native audio pacing.',
        'Summarized what I cooked yesterday in 5 spoken Russian sentences.',
    ];

    const phase3Logs = phase3Notes.map((note, idx) => {
        const d = daysAgo(3 - idx, baseDate);
        return {
            id: `log_ru_p3_${idx + 1}`,
            dayNumber: idx + 1,
            date: toDateISO(d),
            status: 'completed' as const,
            note,
            timeSpent: '30m',
            createdAt: d.toISOString(),
        };
    });

    const continuousRussianLogs = [
        ...phase1Logs,
        ...phase2Logs.map((l, i) => ({ ...l, id: `log_ru_all_${7 + i + 1}`, dayNumber: 7 + i + 1 })),
        ...phase3Logs.map((l, i) => ({ ...l, id: `log_ru_all_${21 + i + 1}`, dayNumber: 21 + i + 1 })),
    ].sort((a, b) => b.dayNumber - a.dayNumber);

    const russianPhase1 = {
        id: 'sprint_ru_phase_1',
        phaseNumber: 1,
        title: 'Phase 1: Cyrillic Alphabet & 50 New Words',
        targetDays: 7,
        startDate: daysAgo(24, baseDate).toISOString(),
        targetEndDate: daysAgo(18, baseDate).toISOString(),
        rule: 'Learn all 33 Cyrillic letters and retain 50 high-frequency words without transliteration.',
        consequenceOfSkipping: 'Alphabet hesitation slows down every future reading and listening session.',
        consequencesOfSkipping: [
            'Alphabet hesitation slows down every future reading and listening session',
            'First 50 core words fade before grammar practice begins',
        ],
        status: 'completed' as const,
        logs: [...phase1Logs].reverse(),
        retrospective: {
            completedAt: daysAgo(18, baseDate).toISOString(),
            summary: 'Mastered reading Cyrillic smoothly and retained all 50 starter words.',
            score: 5,
            keyLearnings: 'Reading real words aloud on Day 2 accelerated letter recognition far faster than charts.',
        },
        createdAt: daysAgo(24, baseDate).toISOString(),
        updatedAt: daysAgo(18, baseDate).toISOString(),
    };

    const russianPhase2 = {
        id: 'sprint_ru_phase_2',
        phaseNumber: 2,
        title: 'Phase 2: 50 Essential Verbs & Noun Cases',
        targetDays: 14,
        startDate: daysAgo(17, baseDate).toISOString(),
        targetEndDate: daysAgo(4, baseDate).toISOString(),
        rule: 'Practice 50 core verbs and apply Nominative, Accusative, and Prepositional cases in daily sentences.',
        consequenceOfSkipping: 'Words remain isolated flashcards instead of forming real spoken sentences.',
        consequencesOfSkipping: [
            'Words remain isolated flashcards instead of forming real spoken sentences',
            'Case endings become guesswork under speaking pressure',
        ],
        status: 'completed' as const,
        logs: [...phase2Logs].reverse(),
        retrospective: {
            completedAt: daysAgo(4, baseDate).toISOString(),
            summary: 'Locked in 50 core verbs and comfortable sentence framing with three key cases.',
            score: 5,
            keyLearnings: 'Writing 5 original daily sentences made verb conjugations feel natural.',
        },
        createdAt: daysAgo(17, baseDate).toISOString(),
        updatedAt: daysAgo(4, baseDate).toISOString(),
    };

    const russianPhase3 = {
        id: 'sprint_ru_phase_3',
        phaseNumber: 3,
        title: 'Phase 3: Daily Listening & Short Conversations',
        targetDays: 14,
        startDate: daysAgo(3, baseDate).toISOString(),
        targetEndDate: daysFromNow(10, baseDate).toISOString(),
        rule: 'Shadow 20 minutes of native Russian audio daily and speak short summaries aloud.',
        consequenceOfSkipping: 'Reading knowledge stays passive and listening speed fails to improve.',
        consequencesOfSkipping: [
            'Reading knowledge stays passive and listening speed fails to improve',
            'Break a 24-day immersion streak right as conversation skills unlock',
        ],
        status: 'active' as const,
        logs: [...phase3Logs].reverse(),
        createdAt: daysAgo(3, baseDate).toISOString(),
        updatedAt: daysAgo(1, baseDate).toISOString(),
    };

    // Challenge 2: 60 Days Fitness Transformation
    const fitnessNotes = [
        'Day 1 baseline: 45m full-body strength session + 3L hydration hit.',
        'Upper body push/pull focus + 20m brisk incline walk.',
        'Lower body compound lifts & core stability circuit.',
        'Active recovery: 30m mobility stretch, foam rolling, and 9k steps.',
        'Push day PR on incline press + 15m conditioning intervals.',
        'Saturday morning 5km tempo run and full stretch cooldown.',
    ];

    const fitnessLogs = fitnessNotes.map((note, idx) => {
        const d = daysAgo(6 - idx, baseDate);
        const isRest = idx === 3;
        return {
            id: `log_fit_${idx + 1}`,
            dayNumber: idx + 1,
            date: toDateISO(d),
            status: (isRest ? 'rest' : 'completed') as 'completed' | 'rest',
            note,
            timeSpent: isRest ? '30m' : '50m',
            createdAt: d.toISOString(),
        };
    });

    const fitnessSprint1 = {
        id: 'sprint_fit_phase_1',
        phaseNumber: 1,
        title: 'Phase 1: Strength & Consistency Foundation',
        targetDays: 60,
        startDate: daysAgo(6, baseDate).toISOString(),
        targetEndDate: daysFromNow(53, baseDate).toISOString(),
        rule: 'Complete 45+ minutes of strength or cardio training and hit daily hydration and sleep goals.',
        consequenceOfSkipping: 'Energy drops, posture worsens, and workout consistency slips before week 2.',
        consequencesOfSkipping: [
            'Energy drops and afternoon mental focus suffers',
            'Breaks training rhythm before the 60-day habit becomes automatic',
            'Loses progressive strength gains from earlier sessions',
        ],
        status: 'active' as const,
        logs: [...fitnessLogs].reverse(),
        createdAt: daysAgo(6, baseDate).toISOString(),
        updatedAt: daysAgo(1, baseDate).toISOString(),
    };

    return [
        {
            userId,
            title: 'Learning Russian Language',
            description:
                'Phase-by-phase fluency challenge progressing from Cyrillic alphabet and 50 starter words to verbs, noun cases, and real spoken dialogues.',
            category: 'Language',
            color: 'purple',
            icon: 'languages',
            targetDays: 35,
            startDate: daysAgo(24, baseDate).toISOString(),
            targetEndDate: daysFromNow(10, baseDate).toISOString(),
            rule: 'Practice at least 25 minutes every day — vocabulary recall, grammar drills, or native audio shadowing.',
            consequenceOfSkipping: 'Lose daily immersion momentum and let recently learned grammar fade.',
            consequencesOfSkipping: [
                'Lose daily immersion momentum and let recently learned grammar fade',
                'Break a 24-day streak right before conversational fluency clicks',
                'Fall back to translating word-by-word instead of thinking in phrases',
            ],
            tags: ['Russian', 'Language', 'Phases'],
            status: 'active' as const,
            isSample: true,
            logs: continuousRussianLogs,
            sprints: [russianPhase1, russianPhase2, russianPhase3],
            currentSprintId: russianPhase3.id,
        },
        {
            userId,
            title: '60 Days Fitness Transformation',
            description:
                'Sixty consecutive days of structured strength training, cardio conditioning, mobility work, and clean recovery habits.',
            category: 'Fitness',
            color: 'emerald',
            icon: 'dumbbell',
            targetDays: 60,
            startDate: daysAgo(6, baseDate).toISOString(),
            targetEndDate: daysFromNow(53, baseDate).toISOString(),
            rule: 'Complete 45 minutes of intentional movement daily (strength, cardio, or structured mobility).',
            consequenceOfSkipping: 'Energy dips, consistency breaks early, and weekly training volume stalls.',
            consequencesOfSkipping: [
                'Energy and afternoon focus drop without daily movement',
                'Skipping consecutive days breaks the 60-day transformation chain',
                'Progressive overload stalls before noticeable physical results',
            ],
            tags: ['Fitness', 'Strength', '60Days'],
            status: 'active' as const,
            isSample: true,
            logs: [...fitnessLogs].reverse(),
            sprints: [fitnessSprint1],
            currentSprintId: fitnessSprint1.id,
        },
    ];
}
