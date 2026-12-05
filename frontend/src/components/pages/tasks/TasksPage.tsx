import React, { useState, useMemo } from 'react';
import { Unlock } from 'lucide-react';
import { Task } from '../../../types';
import { usePersistedViewMode } from '../../../hooks/usePersistedViewMode';
import { TaskControlsBar, FilterCategory } from './components/main/TaskControlsBar';
import { TaskGrid } from './components/main/TaskGrid';
import { HowTasksWorkModal } from './components/main/HowTasksWorkModal';
import { LockedVaultCard } from '../../dashboard/LockedVaultCard';

interface TasksPageProps {
    tasks: Task[];
    allTasks?: Task[];
    searchQuery: string;
    onSearchChange: (query: string) => void;
    activeFilter: FilterCategory;
    onFilterChange: (filter: FilterCategory) => void;
    onToggleComplete: (task: Task) => void;
    onTogglePrivate: (task: Task) => void;
    onOpenAIAssist: (task: Task) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (task: Task) => void;
    onViewDetails: (task: Task) => void;
    onCreateNewGoal: () => void;
    isVaultView?: boolean;
    isVaultUnlocked?: boolean;
    onOpenPinModal?: () => void;
    onLockVault?: () => void;
}

export const TasksPage: React.FC<TasksPageProps> = ({
    tasks,
    allTasks,
    searchQuery,
    onSearchChange,
    activeFilter,
    onFilterChange,
    onToggleComplete,
    onTogglePrivate,
    onOpenAIAssist,
    onEditTask,
    onDeleteTask,
    onViewDetails,
    onCreateNewGoal,
    isVaultView = false,
    isVaultUnlocked = false,
    onOpenPinModal,
    onLockVault,
}) => {
    const [viewMode, setViewMode] = usePersistedViewMode('vow_view_mode_tasks', 'grid');
    const [isGuideOpen, setIsGuideOpen] = useState(false);

    const sourceList = allTasks ?? tasks;

    const counts = useMemo(
        () => ({
            all: sourceList.length,
            habits: sourceList.filter((t) => t.isHabit).length,
            tasks: sourceList.filter((t) => !t.isHabit).length,
            todo: sourceList.filter((t) => t.status !== 'completed').length,
            completed: sourceList.filter((t) => t.status === 'completed').length,
        }),
        [sourceList]
    );

    if (isVaultView && !isVaultUnlocked) {
        return <LockedVaultCard onEnterPin={onOpenPinModal || (() => { })} />;
    }

    const isTrulyEmpty = sourceList.length === 0;

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {!isTrulyEmpty && (
                <TaskControlsBar
                    searchQuery={searchQuery}
                    onSearchChange={onSearchChange}
                    activeFilter={activeFilter}
                    onFilterChange={onFilterChange}
                    counts={counts}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                    onOpenGuide={() => setIsGuideOpen(true)}
                    onCreateNewGoal={onCreateNewGoal}
                />
            )}

            {isVaultView && (
                <div className="neu-badge p-4 rounded-2xl flex items-center justify-between border border-purple-200">
                    <div className="flex items-center space-x-3">
                        <Unlock className="w-5 h-5 text-purple-600" />
                        <div>
                            <h3 className="text-sm font-extrabold text-[#1a1c35]">
                                Growth Vault Unlocked
                            </h3>
                            <p className="text-xs text-[#717699]">
                                Confidential personal habits and growth targets
                            </p>
                        </div>
                    </div>
                    {onLockVault && (
                        <button
                            onClick={onLockVault}
                            className="neu-button px-3 py-1.5 rounded-xl text-xs font-bold text-[#717699] hover:text-purple-600"
                        >
                            Lock Vault
                        </button>
                    )}
                </div>
            )}

            <TaskGrid
                tasks={tasks}
                searchQuery={searchQuery}
                activeFilter={activeFilter}
                viewMode={viewMode}
                isVaultView={isVaultView}
                onClearFilters={() => {
                    onSearchChange('');
                    onFilterChange('all');
                }}
                onToggleComplete={onToggleComplete}
                onTogglePrivate={onTogglePrivate}
                onOpenAIAssist={onOpenAIAssist}
                onEditTask={onEditTask}
                onDeleteTask={onDeleteTask}
                onViewDetails={onViewDetails}
                onCreateNewGoal={onCreateNewGoal}
            />

            <HowTasksWorkModal
                isOpen={isGuideOpen}
                onClose={() => setIsGuideOpen(false)}
            />
        </div>
    );
};
