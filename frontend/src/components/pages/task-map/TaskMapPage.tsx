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

  useEffect(() => {
    const handleClickOutside = () => setActiveMenuMapId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleSubtaskUpdate = () => setTick((t) => t + 1);
    window.addEventListener(SUBTASKS_UPDATED_EVENT, handleSubtaskUpdate);
    return () => {
      window.removeEventListener(SUBTASKS_UPDATED_EVENT, handleSubtaskUpdate);
    };
  }, []);

  const counts = useMemo(
    () => ({
      all: maps.length,
      primary: maps.filter((m) => m.isPrimary).length,
      linked: maps.filter((m) => (m.nodes || []).length > 0).length,
    }),
    [maps]
  );

  const calculateMapProgress = (map: TaskMap): number => {
    if (!map.nodes || map.nodes.length === 0) return 0;
    let sum = 0;
    map.nodes.forEach((node) => {
      const dynamic = getNodeDynamicStatusAndProgress(node, tasks);
      sum += dynamic.progress;
    });
    return Math.round(sum / map.nodes.length);
  };

  const filteredMaps = maps.filter((m) => {
    if (activeFilter === 'primary' && !m.isPrimary) return false;
    if (activeFilter === 'linked' && (m.nodes || []).length === 0) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) ||
      (m.description || '').toLowerCase().includes(q) ||
      (m.category || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {maps.length === 0 ? (
        <EmptyTaskMapsState
          onCreateFirstMap={() => setIsCreateModalOpen(true)}
          onOpenLearnModal={() => setIsLearnModalOpen(true)}
        />
      ) : (
        <div className="space-y-6">
          <TaskMapControlsBar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            counts={counts}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            onOpenGuide={() => setIsLearnModalOpen(true)}
            onCreateMap={() => setIsCreateModalOpen(true)}
          />
