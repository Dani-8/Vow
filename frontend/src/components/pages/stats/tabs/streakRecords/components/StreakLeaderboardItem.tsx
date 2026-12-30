import React from 'react';
import { Clock, CheckCircle2, Flame, Trophy } from 'lucide-react';
import { Task } from '../../../../../../types';
import { getCategoryIconComponent } from '../../../../../common/categoryIcons';
import { calculateTaskSubTaskProgress } from '../../../../../../utils/subtaskStorage';

interface StreakLeaderboardItemProps {
    task: Task;
    rank: number;
}

export const StreakLeaderboardItem: React.FC<StreakLeaderboardItemProps> = ({ task, rank }) => {
    const Icon = getCategoryIconComponent(task.icon || task.category);
    const subProgress = calculateTaskSubTaskProgress(task._id, task.subTasks);
    const curStreak = task.currentStreak || 0;
    const bestStreak = task.bestStreak || 0;
    const isRecordMatched = curStreak >= bestStreak && curStreak > 0;
    const isDoneToday = Boolean(task.completedToday || task.status === 'completed');

    return (
 