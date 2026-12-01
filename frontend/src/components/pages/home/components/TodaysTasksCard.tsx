import React from 'react';
import { CheckCircle2, Circle, Check } from 'lucide-react';
import { Task } from '../../../../types';

interface TodaysTasksCardProps {
    todayTasks: Task[];
    onToggleComplete: (task: Task) => void;
    onOpenCreateModal: () => void;
    onViewTaskDetail: (task: Task) => void;
}

export const TodaysTasksCard: React.FC<TodaysTasksCardProps> = ({
    todayTasks,
    onToggleComplete,
    onOpenCreateModal,
    onViewTaskDetail,
}) => {
    return (
        <div className="lg:col-span-7 neu-card p-5 flex flex-col justify-between">
            <div>
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-[#549acb]" />
 