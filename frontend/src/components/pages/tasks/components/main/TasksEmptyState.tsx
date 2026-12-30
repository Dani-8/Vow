import React from 'react';
import {
    CheckSquare,
    Flame,
    ListChecks,
    Flag,
    StickyNote,
    Plus,
    Search,
} from 'lucide-react';
import { FilterCategory } from './TaskControlsBar';

interface TasksEmptyStateProps {
    isFiltered?: boolean;
    searchQuery?: string;
    activeFilter?: FilterCategory;
    onClearFilters?: () => void;
    onCreateNewGoal: () => void;
}

export const TasksEmptyState: React.FC<TasksEmptyStateProps> = ({
    isFiltered = false,
    searchQuery = '',
    activeFilter = 'all',
    onClearFilters,
    onCreateNewGoal,
}) => {
    if (isFiltered) {
        return (
            <div className="neu-card p-10 sm:p-14 bg-[#E0E5EC] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#549acb] bg-sky-50/60 shadow-inner">
