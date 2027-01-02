import React from 'react';
import { CheckCircle2, Circle, Repeat } from 'lucide-react';
import { Task } from '../../../../../../types';

interface TaskCardHeaderProps {
    task: Task;
    isCompleted: boolean;
    onToggleComplete: (task: Task) => void;
}

export const TaskCardHeader: React.FC<TaskCardHeaderProps> = ({
    task,
    isCompleted,
    onToggleComplete,
}) => {
    return (
        <div className="flex items-start space-x-3 flex-1 min-w-0">
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onToggleComplete(task);
