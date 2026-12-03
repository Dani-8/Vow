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
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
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
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
            m.name.toLowerCase().includes(q) ||
            (m.description || '').toLowerCase().includes(q)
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
                    <TaskMapStatsBar maps={maps} />

                    <TaskMapControlsBar
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        viewMode={viewMode}
                        onViewModeChange={setViewMode}
                        onCreateMap={() => setIsCreateModalOpen(true)}
                    />

                    <div
                        className={
                            viewMode === 'grid'
                                ? 'grid grid-cols-1 md:grid-cols-2 gap-5'
                                : 'space-y-3'
                        }
                    >
                        {filteredMaps.map((map) => (
                            <TaskMapCard
                                key={map.id}
                                map={map}
                                progress={calculateMapProgress(map)}
                                viewMode={viewMode}
                                isMenuOpen={activeMenuMapId === map.id}
                                onToggleMenu={() =>
                                    setActiveMenuMapId((prev) =>
                                        prev === map.id ? null : map.id
                                    )
                                }
                                onCloseMenu={() => setActiveMenuMapId(null)}
                                onOpenMap={onOpenMap}
                                onEditMap={setEditingMap}
                                onUpdateMap={onUpdateMap}
                                onDeleteMap={onDeleteMap}
                            />
                        ))}
                    </div>

                    <div className="w-full flex justify-center pt-2">
                        <div className="neu-inset px-6 py-3 rounded-full text-xs font-bold text-[#549acb] flex items-center space-x-2 border border-sky-200/50 bg-sky-50/40">
                            <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                            <span>
                                Completed sub-tasks dynamically advance the progress % and status
                                rings across all Task Maps in real time.
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {editingMap && (
                <EditMapModal
                    isOpen={!!editingMap}
                    onClose={() => setEditingMap(null)}
                    map={editingMap}
                    onUpdateMap={(updated) => {
                        onUpdateMap(updated);
                        setEditingMap(null);
                    }}
                />
            )}

            <CreateMapModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
                onCreateMap={onCreateMap}
            />

            <LearnTaskMapModal
                isOpen={isLearnModalOpen}
                onClose={() => setIsLearnModalOpen(false)}
            />
        </div>
    );
};
