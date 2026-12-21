import { useMemo } from 'react';
import { Task, MasterStreakStats } from '../../../../../../types';
import { calculateTaskSubTaskProgress } from '../../../../../../utils/subtaskStorage';

interface UseStreakRecordsDataParams {
    tasks: Task[];
    stats: MasterStreakStats | null;
    searchQuery: string;
    typeFilter: 'all' | 'habits' | 'goals';
    sortBy: 'currentStreak' | 'bestStreak' | 'subtasks' | 'title';
}
