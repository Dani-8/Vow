import React, { useState, useEffect } from 'react';
import { Task, TaskMap, TaskMapNode, MapAccentColor } from '../../../types';
import { getNodeDynamicStatusAndProgress } from '../../../utils/subtaskStorage';

import { CanvasHeader } from './components/canvas/CanvasHeader';
import { CanvasFooter } from './components/canvas/CanvasFooter';
import { CanvasEmptyState } from './components/canvas/CanvasEmptyState';
import { TaskNodeCard } from './components/canvas/TaskNodeCard';
import { CanvasConnectionsOverlay } from './components/canvas/CanvasConnectionsOverlay';

import { useCanvasViewport } from './components/canvas/hooks/useCanvasViewport';
import { useCanvasNodes } from './components/canvas/hooks/useCanvasNodes';
import { useCanvasConnections } from './components/canvas/hooks/useCanvasConnections';
import { useCanvasAutoLayout } from './components/canvas/hooks/useCanvasAutoLayout';

import { AddTasksToMapModal } from './modals/AddTasksToMapModal';
import { AddConnectionModal } from './modals/AddConnectionModal';
import { CreateMapModal } from './modals/CreateMapModal';

interface TaskMapCanvasPageProps {
  currentMap: TaskMap;
  maps: TaskMap[];
  tasks: Task[];
  onSelectMap: (mapId: string) => void;
  onBackToMaps: () => void;
  onCreateMap: (
    name: string,
    description?: string,
    color?: MapAccentColor,
    category?: string,
    icon?: string
  ) => void;
  onUpdateMap: (updatedMap: TaskMap) => void;
}

export const TaskMapCanvasPage: React.FC<TaskMapCanvasPageProps> = ({
  currentMap,
  maps,
  tasks,
  onSelectMap,
  onBackToMaps,
  onCreateMap,
  onUpdateMap,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [activeMenuNodeId, setActiveMenuNodeId] = useState<string | null>(null);
  const [connectFromNodeId, setConnectFromNodeId] = useState<string | undefined>(undefined);

  const [isAddTasksOpen, setIsAddTasksOpen] = useState(false);
  const [isAddConnectionOpen, setIsAddConnectionOpen] = useState(false);
  const [isCreateMapOpen, setIsCreateMapOpen] = useState(false);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.node-action-menu')) {
        setActiveMenuNodeId(null);
      }
    };
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  const {
    zoom,
    isPanMode,
    panOffset,
    zoomIn,
    zoomOut,
    resetZoom,
    togglePanMode,
    handleStageMouseDown,
  } = useCanvasViewport();

  const {
    taskMapById,
    handlePositionChange,
    handleNodeStatusChange,
    handleDeleteNode,
    handleImportTasks,
  } = useCanvasNodes(currentMap, tasks, onUpdateMap);

  const { handleAddConnection, handleDeleteConnection } = useCanvasConnections(
    currentMap,
    onUpdateMap
  );

  const { handleAutoLayout } = useCanvasAutoLayout(
    currentMap,
    onUpdateMap,
    resetZoom
  );

  const existingNodeTaskIds = new Set(currentMap.nodes.map((n) => n.taskId));
  const filteredNodes = currentMap.nodes.filter((n) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const t = taskMapById.get(n.taskId);
    return (
      n.customTitle?.toLowerCase().includes(q) ||
      t?.title.toLowerCase().includes(q)
    );
  });

