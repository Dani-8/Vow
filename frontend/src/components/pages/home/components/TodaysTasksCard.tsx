import React from 'react';
import { CheckCircle2, Circle, Check } from 'lucide-react';
import { Task } from '../../../../types';

interface TodaysTasksCardProps {
    todayTasks: Task[];
    onToggleComplete: (task: Task) => void;
    onOpenCreateModal: () => void;
    onViewTaskDetail: (task: Task) => void;
}