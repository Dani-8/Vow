import React from 'react';
import { Task } from '../../../../../types';
import { ViewMode } from '../../../../../hooks/usePersistedViewMode';
import { TaskCard } from './TaskCard';
import { TasksEmptyState } from './TasksEmptyState';
import { FilterCategory } from './TaskControlsBar';

interface TaskGridProps {
    tasks: Task[];
    searchQuery: string;
    activeFilter?: FilterCategory;
    viewMode?: ViewMode;
    isVaultView?: boolean;
    onClearFilters?: () => void;
    onToggleComplete: (task: Task) => void;
    onTogglePrivate: (task: Task) => void;
    onOpenAIAssist: (task: Task) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (task: Task) => void;
    onViewDetails: (task: Task) => void;
    onCreateNewGoal: () => void;
}

export const TaskGrid: React.FC<TaskGridProps> = ({
    tasks,
    searchQuery,
    activeFilter = 'all',
    viewMode = 'grid',
    isVaultView = false,
    onClearFilters,
    onToggleComplete,
    onTogglePrivate,
    onOpenAIAssist,
    onEditTask,
    onDeleteTask,
    onViewDetails,
    onCreateNewGoal,
}) => {
    if (tasks.length === 0) {
        return (
            <TasksEmptyState
                isFiltered={Boolean(searchQuery.trim()) || activeFilter !== 'all'}
                searchQuery={searchQuery}
                activeFilter={activeFilter}
                isVaultView={isVaultView}
                onClearFilters={onClearFilters}
                onCreateNewGoal={onCreateNewGoal}
            />
        );
    }

    return (
        <div
            className={
                viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                    : 'space-y-3'
            }
        >
            {tasks.map((task) => (
                <TaskCard
                    key={task._id}
                    task={task}
                    viewMode={viewMode}
                    onToggleComplete={onToggleComplete}
                    onTogglePrivate={onTogglePrivate}
                    onOpenAIAssist={onOpenAIAssist}
                    onEditTask={onEditTask}
                    onDeleteTask={onDeleteTask}
                    onViewDetails={onViewDetails}
                />
            ))}
        </div>
    );
};
