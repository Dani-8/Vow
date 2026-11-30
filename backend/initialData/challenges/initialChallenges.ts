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
