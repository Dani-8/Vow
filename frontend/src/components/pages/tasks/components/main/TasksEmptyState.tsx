import React from 'react';
import {
    CheckSquare,
    Flame,
    ListChecks,
    Flag,
    StickyNote,
    Plus,
    Search,
    Lock,
} from 'lucide-react';
import { FilterCategory } from './TaskControlsBar';

interface TasksEmptyStateProps {
    isFiltered?: boolean;
    searchQuery?: string;
    activeFilter?: FilterCategory;
    isVaultView?: boolean;
    onClearFilters?: () => void;
    onCreateNewGoal: () => void;
}

export const TasksEmptyState: React.FC<TasksEmptyStateProps> = ({
    isFiltered = false,
    searchQuery = '',
    activeFilter = 'all',
    isVaultView = false,
    onClearFilters,
    onCreateNewGoal,
}) => {
    if (isFiltered) {
        return (
            <div className="neu-card p-10 sm:p-14 bg-[#E0E5EC] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#549acb] bg-sky-50/60 shadow-inner">
                    <Search className="w-8 h-8 text-[#549acb]" />
                </div>
                <div className="space-y-1.5 max-w-md">
                    <h3 className="text-lg font-black text-[#1a1c35]">
                        {searchQuery
                            ? 'No Matching Goals Found'
                            : `No ${activeFilter === 'habits' ? 'Habits' : activeFilter === 'tasks' ? 'Tasks' : activeFilter === 'completed' ? 'Completed Goals' : 'To-Do Goals'} Yet`}
                    </h3>
                    <p className="text-xs font-medium text-[#717699] leading-relaxed">
                        {searchQuery
                            ? `Nothing matched "${searchQuery}". Try another keyword or reset your filters.`
                            : 'Nothing matches this filter right now. Switch back to all goals or create a new one.'}
                    </p>
                </div>
                <div className="flex items-center space-x-3 pt-1">
                    {onClearFilters && (
                        <button
                            onClick={onClearFilters}
                            className="neu-button px-5 py-2 rounded-xl font-bold text-xs text-[#549acb] hover:text-[#1a1c35] transition-all"
                        >
                            Reset Filters
                        </button>
                    )}
                    <button
                        onClick={onCreateNewGoal}
                        className="neu-button-primary px-5 py-2 rounded-xl font-bold text-xs text-white flex items-center space-x-1.5 shadow-md hover:scale-105 transition-transform"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Create Goal</span>
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full py-12 flex flex-col items-center justify-center animate-in fade-in duration-300">
            <div className="max-w-xl w-full text-center space-y-8">
                {/* Soft 3D Neumorphic Illustration Container */}
                <div className="relative w-64 h-64 mx-auto neu-card p-6 rounded-3xl flex items-center justify-center bg-gradient-to-br from-white/70 via-[#E0E5EC] to-sky-50/50 shadow-2xl border border-white">
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-48 h-48 rounded-full border border-dashed border-[#549acb]/30 animate-pulse" />
                    </div>

                    <div className="relative w-full h-full flex items-center justify-center">
                        {/* Center Node */}
                        <div className="w-16 h-16 rounded-2xl neu-button bg-[#549acb] text-white flex items-center justify-center shadow-lg z-10">
                            {isVaultView ? (
                                <Lock className="w-8 h-8" />
                            ) : (
                                <CheckSquare className="w-8 h-8" />
                            )}
                        </div>

                        {/* Top Left: Daily Habit Streak */}
                        <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 shadow-md flex items-center justify-center z-10">
                            <Flame className="w-4 h-4 text-amber-600" />
                        </div>

                        {/* Top Right: Sub-tasks */}
                        <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 shadow-md flex items-center justify-center z-10">
                            <ListChecks className="w-4 h-4 text-emerald-600" />
                        </div>

                        {/* Bottom Left: Priority */}
                        <div className="absolute bottom-4 left-4 w-10 h-10 rounded-xl bg-purple-100 border border-purple-300 shadow-md flex items-center justify-center z-10">
                            <Flag className="w-4 h-4 text-purple-600" />
                        </div>

                        {/* Bottom Right: Sticky Notes */}
                        <div className="absolute bottom-4 right-4 w-10 h-10 rounded-xl bg-sky-100 border border-sky-300 shadow-md flex items-center justify-center z-10">
                            <StickyNote className="w-4 h-4 text-[#549acb]" />
                        </div>

                        {/* Connecting soft lines */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-[#549acb]/40 stroke-2">
                            <line x1="25%" y1="25%" x2="50%" y2="50%" strokeDasharray="3 3" />
                            <line x1="75%" y1="25%" x2="50%" y2="50%" strokeDasharray="3 3" />
                            <line x1="25%" y1="75%" x2="50%" y2="50%" strokeDasharray="3 3" />
                            <line x1="75%" y1="75%" x2="50%" y2="50%" strokeDasharray="3 3" />
                        </svg>
                    </div>
                </div>

                {/* Text and Actions */}
                <div className="space-y-3">
                    <h2 className="text-2xl sm:text-3xl font-black text-[#1a1c35] tracking-tight">
                        {isVaultView ? 'Growth Vault is Empty' : 'No Tasks or Habits Yet'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#717699] max-w-md mx-auto leading-relaxed font-medium">
                        {isVaultView
                            ? 'Store private goals and personal habits behind your PIN lock, complete with sub-tasks and notes.'
                            : 'Create your first task or daily habit with sub-tasks, sticky notes, priority levels, and streak tracking.'}
                    </p>
                </div>

                <div className="flex flex-col items-center space-y-4 pt-2">
                    <button
                        onClick={onCreateNewGoal}
                        className="neu-button-primary px-8 py-3.5 rounded-2xl font-extrabold text-xs text-white shadow-xl flex items-center space-x-2 hover:scale-105 transition-transform"
                    >
                        <Plus className="w-4 h-4" />
                        <span>{isVaultView ? 'Add Private Goal' : 'Create Your First Goal'}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
