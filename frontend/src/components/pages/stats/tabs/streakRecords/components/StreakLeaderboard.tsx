import React from 'react';
import { Target, Search, RotateCcw } from 'lucide-react';
import { Task } from '../../../../../../types';
import { StreakLeaderboardItem } from './StreakLeaderboardItem';

interface StreakLeaderboardProps {
    totalTasksCount: number;
    habitsCount: number;
    goalsCount: number;
    filteredTasks: Task[];
    searchQuery: string;
    typeFilter: 'all' | 'habits' | 'goals';
    sortBy: 'currentStreak' | 'bestStreak' | 'subtasks' | 'title';
    onSearchChange: (q: string) => void;
    onTypeFilterChange: (t: 'all' | 'habits' | 'goals') => void;
    onSortChange: (s: 'currentStreak' | 'bestStreak' | 'subtasks' | 'title') => void;
    onResetFilters: () => void;
}

export const StreakLeaderboard: React.FC<StreakLeaderboardProps> = ({
    totalTasksCount,
    habitsCount,
    goalsCount,
    filteredTasks,
    searchQuery,
    typeFilter,
    sortBy,
    onSearchChange,
    onTypeFilterChange,
    onSortChange,
    onResetFilters,
}) => {
 