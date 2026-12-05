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

    return (
        <div className="w-full h-full flex flex-col space-y-4 animate-in fade-in duration-300">
            <CanvasHeader
                currentMap={currentMap}
                maps={maps}
                tasks={tasks}
                onSelectMap={onSelectMap}
                onBackToMaps={onBackToMaps}
                onAutoLayout={handleAutoLayout}
                onOpenAddTasksModal={() => setIsAddTasksOpen(true)}
                onCreateNewMap={() => setIsCreateMapOpen(true)}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />

            <div className="relative flex-1 min-h-[600px] w-full neu-card rounded-3xl overflow-hidden bg-gradient-to-br from-[#E0E5EC] via-[#E6EAEE] to-[#D5DCFA]/30 border border-white/80 shadow-2xl flex flex-col justify-between">
                <div className="absolute inset-0 canvas-dot-grid pointer-events-none opacity-40" />

                {currentMap.nodes.length === 0 ? (
                    <CanvasEmptyState
                        onAddTasks={() => setIsAddTasksOpen(true)}
                        onCreateNewMap={() => setIsCreateMapOpen(true)}
                    />
                ) : (
                    <div
                        onMouseDown={handleStageMouseDown}
                        style={{
                            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
                            transformOrigin: 'top left',
                        }}
                        className={`relative w-full h-full min-h-[600px] transition-transform duration-75 ${isPanMode ? 'cursor-grab active:cursor-grabbing' : ''
                            }`}
                    >
                        <CanvasConnectionsOverlay
                            nodes={currentMap.nodes}
                            connections={currentMap.connections}
                            onSelectConnection={handleDeleteConnection}
                        />

                        {filteredNodes.map((node) => {
                            const dynamic = getNodeDynamicStatusAndProgress(node, tasks);
                            const mainTask = dynamic.task || taskMapById.get(node.taskId);
                            const dynamicNode: TaskMapNode = {
                                ...node,
                                customTitle: node.customTitle || dynamic.title,
                                customStatus: node.customStatus || dynamic.status,
                                customProgress: node.customStatus
                                    ? node.customStatus === 'completed'
                                        ? 100
                                        : node.customStatus === 'in_progress'
                                            ? 50
                                            : 0
                                    : dynamic.progress,
                            };

                            return (
                                <TaskNodeCard
                                    key={node.id}
                                    node={dynamicNode}
                                    task={mainTask}
                                    subTask={dynamic.subTask}
                                    isSelected={selectedNodeId === node.id}
                                    isMenuOpen={activeMenuNodeId === node.id}
                                    onToggleMenu={(isOpen) =>
                                        setActiveMenuNodeId(isOpen ? node.id : null)
                                    }
                                    zoom={zoom}
                                    onSelect={() => setSelectedNodeId(node.id)}
                                    onPositionChange={handlePositionChange}
                                    onDeleteNode={handleDeleteNode}
                                    onStartConnect={(fromId) => {
                                        setConnectFromNodeId(fromId);
                                        setIsAddConnectionOpen(true);
                                    }}
                                    onStatusChange={handleNodeStatusChange}
                                />
                            );
                        })}
                    </div>
                )}

                <CanvasFooter
                    zoom={zoom}
                    onZoomIn={zoomIn}
                    onZoomOut={zoomOut}
                    onResetZoom={resetZoom}
                    isPanMode={isPanMode}
                    onTogglePanMode={togglePanMode}
                    onAutoLayout={handleAutoLayout}
                    nodes={currentMap.nodes}
                />
            </div>

            <AddTasksToMapModal
                isOpen={isAddTasksOpen}
                onClose={() => setIsAddTasksOpen(false)}
                tasks={tasks}
                existingNodeTaskIds={existingNodeTaskIds}
                onImportTasks={handleImportTasks}
            />

            <AddConnectionModal
                isOpen={isAddConnectionOpen}
                onClose={() => setIsAddConnectionOpen(false)}
                nodes={currentMap.nodes}
                initialFromNodeId={connectFromNodeId}
                onAddConnection={handleAddConnection}
            />

            <CreateMapModal
                isOpen={isCreateMapOpen}
                onClose={() => setIsCreateMapOpen(false)}
                onCreateMap={onCreateMap}
            />
        </div>
    );
};
