import React, { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';
import { Task, TaskMap, MapAccentColor } from '../../../types';
import {
  SUBTASKS_UPDATED_EVENT,
  getNodeDynamicStatusAndProgress,
} from '../../../utils/subtaskStorage';

import { EmptyTaskMapsState } from './components/main/EmptyTaskMapsState';
import { TaskMapStatsBar } from './components/main/TaskMapStatsBar';
import { TaskMapControlsBar } from './components/main/TaskMapControlsBar';
import { TaskMapCard } from './components/main/TaskMapCard';

import { CreateMapModal } from './modals/CreateMapModal';
import { EditMapModal } from './modals/EditMapModal';
import { LearnTaskMapModal } from './modals/LearnTaskMapModal';

interface TaskMapPageProps {
  maps: TaskMap[];
  tasks: Task[];
  onOpenMap: (mapId: string) => void;
  onCreateMap: (
    name: string,
    description?: string,
    color?: MapAccentColor,
    category?: string,
    icon?: string
  ) => void;
  onUpdateMap: (updatedMap: TaskMap) => void;
  onDeleteMap: (mapId: string) => void;
}

export const TaskMapPage: React.FC<TaskMapPageProps> = ({
  maps,
  tasks,
  onOpenMap,
  onCreateMap,
  onUpdateMap,
  onDeleteMap,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
 