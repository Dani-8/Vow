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

                    {filteredMaps.length === 0 ? (
                        <div className="neu-card p-10 sm:p-14 bg-[#E0E5EC] flex flex-col items-center justify-center text-center space-y-4">
                            <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#549acb] bg-sky-50/60 shadow-inner">
                                <Search className="w-8 h-8 text-[#549acb]" />
                            </div>
                            <div className="space-y-1.5 max-w-md">
                                <h3 className="text-lg font-black text-[#1a1c35]">
                                    No Matching Roadmaps
                                </h3>
                                <p className="text-xs font-medium text-[#717699] leading-relaxed">
                                    {searchQuery
                                        ? `No roadmaps matched "${searchQuery}". Try another keyword or reset your filters.`
                                        : 'No roadmaps match this filter yet.'}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery('');
                                    setActiveFilter('all');
                                }}
                                className="neu-button px-5 py-2 rounded-xl font-bold text-xs text-[#549acb] hover:text-[#1a1c35] transition-all"
                            >
                                Reset Filters
                            </button>
                        </div>
                    ) : (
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
                    )}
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
