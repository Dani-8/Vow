import React from 'react';
import { CheckCircle2, ListTodo, ChevronRight } from 'lucide-react';
import { Task } from '../../../../../../types';
import { RotatingConsequenceBanner } from '../../../../../common/RotatingConsequenceBanner';
import { TaskTabType } from '../components/TaskDetailTabs';

interface TaskCoreStatusCardProps {
    task: Task;
    completedCount: number;
    totalCount: number;