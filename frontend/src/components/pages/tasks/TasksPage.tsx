import React, { useState, useMemo } from 'react';
import { Task } from '../../../types';
import { usePersistedViewMode } from '../../../hooks/usePersistedViewMode';
import { TaskControlsBar, FilterCategory } from './components/main/TaskControlsBar';
import { TaskGrid } from './components/main/TaskGrid';
import { HowTasksWorkModal } from './components/main/HowTasksWorkModal';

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

            <TaskGrid
                tasks={tasks}
                searchQuery={searchQuery}
                activeFilter={activeFilter}
                viewMode={viewMode}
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
