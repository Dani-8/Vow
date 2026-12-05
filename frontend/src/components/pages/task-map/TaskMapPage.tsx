import React, { useState, useEffect, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Task, TaskMap, MapAccentColor } from '../../../types';
import { usePersistedViewMode } from '../../../hooks/usePersistedViewMode';
import {
  SUBTASKS_UPDATED_EVENT,
  getNodeDynamicStatusAndProgress,
} from '../../../utils/subtaskStorage';

import { EmptyTaskMapsState } from './components/main/EmptyTaskMapsState';
import {
  TaskMapControlsBar,
  TaskMapFilter,
} from './components/main/TaskMapControlsBar';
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
  const [activeFilter, setActiveFilter] = useState<TaskMapFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = usePersistedViewMode(
    'vow_view_mode_task_maps',
    'grid'
  );
  const [activeMenuMapId, setActiveMenuMapId] = useState<string | null>(null);
  const [editingMap, setEditingMap] = useState<TaskMap | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isLearnModalOpen, setIsLearnModalOpen] = useState(false);
  const [, setTick] = useState(0);

