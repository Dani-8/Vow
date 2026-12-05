import React from 'react';
import { Tag, Check, Flame, Clock } from 'lucide-react';
import { Task } from '../../../../../types';
import { ViewMode } from '../../../../../hooks/usePersistedViewMode';
import { useTaskTimer } from '../../hooks/useTaskTimer';
import { TaskCardHeader } from './taskcardcomponents/TaskCardHeader';
import { TaskCardMenu } from './taskcardcomponents/TaskCardMenu';
import { TaskCardFooter } from './taskcardcomponents/TaskCardFooter';

export interface TaskCardProps {
    task: Task;
    viewMode?: ViewMode;
    onToggleComplete: (task: Task) => void;
    onTogglePrivate: (task: Task) => void;
    onOpenAIAssist: (task: Task) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (task: Task) => void;
    onViewDetails?: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
    task,
    viewMode = 'grid',
    onToggleComplete,
    onTogglePrivate,
    onOpenAIAssist,
    onEditTask,
    onDeleteTask,
    onViewDetails,
}) => {
    const { timeLeftStr, isStruggling } = useTaskTimer(task);

    const currentStreak = task.effectiveCurrentStreak ?? task.currentStreak ?? 0;
    const bestStreak = task.effectiveBestStreak ?? task.bestStreak ?? 0;
    const isCompleted = task.status === 'completed';

    if (viewMode === 'list') {
        return (
            <div
                onClick={() => onViewDetails && onViewDetails(task)}
                className={`neu-card p-3.5 sm:px-5 rounded-2xl transition-all duration-200 relative group cursor-pointer hover:shadow-md flex items-center justify-between gap-4 ${
                    isCompleted
                        ? 'opacity-85 bg-[#E0E5EC]/80 border-emerald-300/50'
                        : isStruggling
                            ? 'border-amber-300/80 neu-glow-orange'
                            : ''
                }`}
            >
                <div className="flex items-center space-x-3.5 min-w-0 flex-1">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleComplete(task);
                        }}
                        className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                            isCompleted
                                ? 'bg-emerald-500 text-white shadow-sm'
                                : 'neu-inset text-transparent hover:border-[#549acb]'
                        }`}
                        title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
                    >
                        <Check className="w-3.5 h-3.5" />
                    </button>

                    <div className="min-w-0 flex-1">
                        <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                            <h3
                                className={`text-sm font-black truncate ${
                                    isCompleted
                                        ? 'line-through text-[#717699]'
                                        : 'text-[#1a1c35] group-hover:text-[#549acb] transition-colors'
                                }`}
                            >
                                {task.title}
                            </h3>
                            <span
                                className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                                    task.isHabit
                                        ? 'bg-amber-100/90 text-amber-800'
                                        : 'bg-sky-100/90 text-[#549acb]'
                                }`}
                            >
                                {task.isHabit ? 'Habit' : 'Task'}
                            </span>
                            {task.priority && (
                                <span
                                    className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                                        task.priority === 'High'
                                            ? 'bg-rose-100 text-rose-700'
                                            : task.priority === 'Medium'
                                            ? 'bg-amber-100 text-amber-700'
                                            : 'bg-slate-200 text-[#717699]'
                                    }`}
                                >
                                    {task.priority}
                                </span>
                            )}
                            {task.isSample && (
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-amber-100/80 text-amber-800 border border-amber-200/80 shrink-0">
                                    Sample • Can Delete
                                </span>
                            )}
                        </div>
                        {task.description && (
                            <p className="text-xs text-[#717699] truncate font-medium mt-0.5">
                                {task.description}
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex items-center space-x-3 sm:space-x-5 shrink-0">
                    <div className="hidden md:flex items-center space-x-4 text-xs font-extrabold">
                        <span className="flex items-center space-x-1 text-amber-600">
                            <Flame className="w-3.5 h-3.5" />
                            <span>{currentStreak}d</span>
                        </span>
                        {timeLeftStr && (
                            <span className="flex items-center space-x-1 text-[#717699] text-[11px]">
                                <Clock className="w-3.5 h-3.5 text-[#549acb]" />
                                <span>{timeLeftStr}</span>
                            </span>
                        )}
                    </div>

                    <TaskCardMenu
                        task={task}
                        isStruggling={isStruggling}
                        onOpenAIAssist={onOpenAIAssist}
                        onTogglePrivate={onTogglePrivate}
                        onEditTask={onEditTask}
                        onDeleteTask={onDeleteTask}
                    />
                </div>
            </div>
        );
    }

    return (
        <div
            onClick={() => onViewDetails && onViewDetails(task)}
            className={`neu-card p-4 transition-all duration-300 relative group cursor-pointer hover:shadow-md ${isCompleted
                    ? 'opacity-85 bg-[#E0E5EC]/80 border-emerald-300/50'
                    : isStruggling
                        ? 'border-amber-300/80 neu-glow-orange'
                        : ''
                }`}
        >
            <div className="flex items-start justify-between gap-3 mb-2">
                <TaskCardHeader
                    task={task}
                    isCompleted={isCompleted}
                    onToggleComplete={onToggleComplete}
                />
                <TaskCardMenu
                    task={task}
                    isStruggling={isStruggling}
                    onOpenAIAssist={onOpenAIAssist}
                    onTogglePrivate={onTogglePrivate}
                    onEditTask={onEditTask}
                    onDeleteTask={onDeleteTask}
                />
            </div>

            {task.tags && task.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3 pl-10">
                    {task.tags.map((tag, i) => (
                        <span
                            key={i}
                            className="text-[10px] font-bold text-[#717699] neu-inset bg-[#E0E5EC] px-2 py-0.5 rounded-lg flex items-center space-x-1 uppercase tracking-wider"
                        >
                            <Tag className="w-2.5 h-2.5 text-[#717699]" />
                            <span>{tag}</span>
                        </span>
                    ))}
                </div>
            )}

            <TaskCardFooter
                currentStreak={currentStreak}
                bestStreak={bestStreak}
                isCompleted={isCompleted}
                timeLeftStr={timeLeftStr}
                isStruggling={isStruggling}
            />
        </div>
    );
};
