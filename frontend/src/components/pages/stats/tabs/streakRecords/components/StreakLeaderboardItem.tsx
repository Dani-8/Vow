import React from 'react';
import { Clock, CheckCircle2, Flame, Trophy } from 'lucide-react';
import { Task } from '../../../../../../types';
import { getCategoryIconComponent } from '../../../../../common/categoryIcons';
import { calculateTaskSubTaskProgress } from '../../../../../../utils/subtaskStorage';

interface StreakLeaderboardItemProps {
    task: Task;
    rank: number;
}