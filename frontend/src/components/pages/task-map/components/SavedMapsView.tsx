import React, { useState, useEffect, useRef } from 'react';
import {
    Network,
    CheckSquare,
    GitFork,
    AlertTriangle,
    Plus,
    LayoutGrid,
    List,
    MoreVertical,
    Briefcase,
    Lightbulb,
    Clock,
    Edit3,
    Trash2,
    Star,
} from 'lucide-react';
import { TaskMap } from '../types';
import { Task } from '../../../../types';
import {
    SUBTASKS_UPDATED_EVENT,
    getNodeDynamicStatusAndProgress,
} from '../../../../utils/subtaskStorage';
import { getCategoryIconComponent } from '../../../common/categoryIcons';
import { EditMapModal } from '../modals/EditMapModal';

interface SavedMapsViewProps {
    maps: TaskMap[];
    tasks?: Task[];
    onOpenMap: (mapId: string) => void;
    onCreateMap: () => void;
    onUpdateMap?: (updatedMap: TaskMap) => void;
    onDeleteMap?: (mapId: string) => void;
}

const COLOR_MAP: Record<string, { border: string; bg: string; text: string; iconBg: string; bar: string }> = {
    purple: {
        border: 'border-l-purple-500',
        bg: 'bg-purple-500/10',
        text: 'text-purple-600',
        iconBg: 'bg-purple-100 text-purple-600',
        bar: 'bg-purple-600',
    },
    emerald: {
        border: 'border-l-emerald-500',
        bg: 'bg-emerald-500/10',
        text: 'text-emerald-600',
        iconBg: 'bg-emerald-100 text-emerald-600',
        bar: 'bg-emerald-600',
    },
    amber: {
        border: 'border-l-amber-500',
        bg: 'bg-amber-500/10',
        text: 'text-amber-600',
        iconBg: 'bg-amber-100 text-amber-600',
        bar: 'bg-amber-600',
    },
    rose: {
        border: 'border-l-rose-500',
        bg: 'bg-rose-500/10',
        text: 'text-rose-600',
        iconBg: 'bg-rose-100 text-rose-600',
        bar: 'bg-rose-600',
    },
    sky: {
        border: 'border-l-[#549acb]',
        bg: 'bg-[#549acb]/10',
        text: 'text-[#549acb]',
        iconBg: 'bg-sky-100 text-[#549acb]',
        bar: 'bg-[#549acb]',
    },
    indigo: {
        border: 'border-l-indigo-500',
        bg: 'bg-indigo-500/10',
        text: 'text-indigo-600',
        iconBg: 'bg-indigo-100 text-indigo-600',
        bar: 'bg-indigo-600',
    },
};

const renderMapIcon = (map: TaskMap, sizeClass = 'w-6 h-6') => {
    const IconComp = getCategoryIconComponent(map.icon || map.category, Network);
    const theme = COLOR_MAP[map.color] || COLOR_MAP.purple;
    return <IconComp className={`${sizeClass} ${theme.text}`} />;
};

export const SavedMapsView: React.FC<SavedMapsViewProps> = ({
    maps,
    tasks = [],
    onOpenMap,
    onCreateMap,
    onUpdateMap,
    onDeleteMap,
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [activeMenuMapId, setActiveMenuMapId] = useState<string | null>(null);
    const [editingMap, setEditingMap] = useState<TaskMap | null>(null);
    const [, setTick] = useState(0);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = () => setActiveMenuMapId(null);
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);

    // Subscribe to real-time subtask changes
    useEffect(() => {
        const handleSubtaskUpdate = () => {
            setTick((t) => t + 1);
        };
        window.addEventListener(SUBTASKS_UPDATED_EVENT, handleSubtaskUpdate);
        return () => {
            window.removeEventListener(SUBTASKS_UPDATED_EVENT, handleSubtaskUpdate);
        };
    }, []);

    const totalMaps = maps.length;
    const totalTasks = maps.reduce((acc, m) => acc + m.nodes.length, 0);
    const totalConnections = maps.reduce((acc, m) => acc + m.connections.length, 0);
    const totalCriticalPaths = maps.reduce(
        (acc, m) => acc + m.connections.filter((c) => c.isCritical).length,
        0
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
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q);
    });

    return (
        <div className="space-y-6 animate-in fade-in duration-300">
            {/* Top Stats Overview */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="neu-card p-4 flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-2xl neu-inset flex items-center justify-center text-purple-600 bg-purple-50/50 shrink-0">
                        <Network className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[10px] font-extrabold text-[#717699] uppercase block">
                            Total Maps
                        </span>
                        <span className="text-xl font-black text-purple-600">{totalMaps}</span>
                    </div>
                </div>

                <div className="neu-card p-4 flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-2xl neu-inset flex items-center justify-center text-[#549acb] bg-sky-50/50 shrink-0">
                        <CheckSquare className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[10px] font-extrabold text-[#717699] uppercase block">
                            Total Nodes
                        </span>
                        <span className="text-xl font-black text-[#1a1c35]">{totalTasks}</span>
                    </div>
                </div>

                <div className="neu-card p-4 flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-2xl neu-inset flex items-center justify-center text-emerald-600 bg-emerald-50/50 shrink-0">
                        <GitFork className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[10px] font-extrabold text-[#717699] uppercase block">
                            Total Connections
                        </span>
                        <span className="text-xl font-black text-emerald-600">{totalConnections}</span>
                    </div>
                </div>

                <div className="neu-card p-4 flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-2xl neu-inset flex items-center justify-center text-rose-500 bg-rose-50/50 shrink-0">
                        <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                        <span className="text-[10px] font-extrabold text-[#717699] uppercase block">
                            Critical Paths
                        </span>
                        <span className="text-xl font-black text-rose-600">{totalCriticalPaths}</span>
                    </div>
                </div>
            </div>

            {/* Action Header & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="w-full sm:w-80 relative">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search roadmaps..."
                        className="w-full neu-input px-4 py-2.5 rounded-2xl text-xs font-bold text-[#1a1c35] placeholder:text-[#717699]"
                    />
                </div>

                <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                    <div className="neu-card p-1 rounded-2xl flex items-center space-x-1">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-1.5 rounded-xl transition-all ${viewMode === 'grid' ? 'neu-button text-[#549acb]' : 'text-[#717699]'
                                }`}
                            title="Grid View"
                        >
                            <LayoutGrid className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-1.5 rounded-xl transition-all ${viewMode === 'list' ? 'neu-button text-[#549acb]' : 'text-[#717699]'
                                }`}
                            title="List View"
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>

                    <button
                        onClick={onCreateMap}
                        className="neu-button-primary px-4 py-2.5 rounded-2xl font-extrabold text-xs text-white shadow-md flex items-center space-x-2 hover:scale-105 transition-transform"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Create Map</span>
                    </button>
                </div>
            </div>

            {/* Map Cards Grid / List */}
            {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filteredMaps.map((map, idx) => {
                        const theme = COLOR_MAP[map.color] || COLOR_MAP.purple;
                        const criticalCount = map.connections.filter((c) => c.isCritical).length;
                        const progress = calculateMapProgress(map);

                        return (
                            <div
                                key={map.id}
                                onClick={() => onOpenMap(map.id)}
                                className={`neu-card p-6 rounded-3xl border-l-4 ${theme.border} cursor-pointer hover:scale-[1.01] transition-all space-y-4 group relative overflow-hidden`}
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="w-14 h-14 rounded-2xl neu-inset p-2.5 flex items-center justify-center bg-[#E0E5EC] shrink-0 group-hover:scale-105 transition-transform">
                                            {renderMapIcon(map, 'w-6 h-6')}
                                        </div>


                                        <div className="space-y-1">
                                            <div className="flex items-center space-x-2 flex-wrap">
                                                <span className={`w-2.5 h-2.5 rounded-full ${theme.bg}`} />
                                                <h3 className="text-base font-black text-[#1a1c35] group-hover:text-[#549acb] transition-colors">
                                                    {map.name}
                                                </h3>
                                                {map.category && (
                                                    <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-[#E0E5EC] neu-badge text-[#717699] uppercase tracking-wider">
                                                        {map.category}
                                                    </span>
                                                )}
                                                {map.isPrimary && (
                                                    <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 border border-purple-200">
                                                        Primary
                                                    </span>
                                                )}
                                                {map.isSample && (
                                                    <span
                                                        title="Starter sample roadmap — edit or delete anytime"
                                                        className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-amber-100/80 text-amber-800 border border-amber-200/80 shrink-0"
                                                    >
                                                        Sample • Can Delete
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-[#717699] line-clamp-2 font-medium">
                                                {map.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* 3-Dot Action Menu */}
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveMenuMapId((prev) => (prev === map.id ? null : map.id));
                                            }}
                                            className="p-2 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35] transition-all hover:scale-105"
                                            title="Map options"
                                        >
                                            <MoreVertical className="w-4 h-4" />
                                        </button>

                                        {activeMenuMapId === map.id && (
                                            <div
                                                onClick={(e) => e.stopPropagation()}
                                                className="absolute right-0 top-10 z-30 w-44 p-1.5 rounded-2xl neu-card bg-[#E0E5EC] border border-white/80 shadow-xl animate-in fade-in zoom-in-95 duration-150 space-y-1"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setActiveMenuMapId(null);
                                                        setEditingMap(map);
                                                    }}
                                                    className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-[#1a1c35] hover:bg-slate-200/60 flex items-center space-x-2 transition-colors"
                                                >
                                                    <Edit3 className="w-3.5 h-3.5 text-[#549acb]" />
                                                    <span>Edit Details</span>
                                                </button>

                                                {onUpdateMap && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setActiveMenuMapId(null);
                                                            onUpdateMap({ ...map, isPrimary: !map.isPrimary });
                                                        }}
                                                        className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-[#1a1c35] hover:bg-slate-200/60 flex items-center space-x-2 transition-colors"
                                                    >
                                                        <Star className={`w-3.5 h-3.5 ${map.isPrimary ? 'text-amber-500 fill-amber-500' : 'text-[#717699]'}`} />
                                                        <span>{map.isPrimary ? 'Remove Primary' : 'Set as Primary'}</span>
                                                    </button>
                                                )}

                                                {onDeleteMap && (
                                                    <div className="pt-1 border-t border-slate-300/60">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setActiveMenuMapId(null);
                                                                if (confirm(`Delete roadmap "${map.name}"?`)) {
                                                                    onDeleteMap(map.id);
                                                                }
                                                            }}
                                                            className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center space-x-2 transition-colors"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                                                            <span>Delete Map</span>
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="space-y-1 pt-1">
                                    <div className="flex items-center justify-between text-[10px] font-extrabold text-[#717699]">
                                        <span>Roadmap Progress</span>
                                        <span className="text-[#1a1c35]">{progress}%</span>
                                    </div>
                                    <div className="w-full h-1.5 bg-gray-200/80 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${theme.bar} transition-all duration-500 rounded-full`}
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-white/60 grid grid-cols-4 gap-2 text-center text-xs">
                                    <div className="neu-inset p-2 rounded-xl">
                                        <span className="text-[10px] text-[#717699] font-bold block flex items-center justify-center space-x-1">
                                            <Briefcase className="w-3 h-3 text-[#549acb]" />
                                            <span>Nodes</span>
                                        </span>
                                        <span className="text-xs font-extrabold text-[#1a1c35]">
                                            {map.nodes.length}
                                        </span>
                                    </div>

                                    <div className="neu-inset p-2 rounded-xl">
                                        <span className="text-[10px] text-[#717699] font-bold block flex items-center justify-center space-x-1">
                                            <GitFork className="w-3 h-3 text-emerald-600" />
                                            <span>Connections</span>
                                        </span>
                                        <span className="text-xs font-extrabold text-emerald-600">
                                            {map.connections.length}
                                        </span>
                                    </div>

                                    <div className="neu-inset p-2 rounded-xl">
                                        <span className="text-[10px] text-[#717699] font-bold block flex items-center justify-center space-x-1">
                                            <AlertTriangle className="w-3 h-3 text-rose-500" />
                                            <span>Critical</span>
                                        </span>
                                        <span className="text-xs font-extrabold text-rose-600">
                                            {criticalCount}
                                        </span>
                                    </div>

                                    <div className="neu-inset p-2 rounded-xl">
                                        <span className="text-[10px] text-[#717699] font-bold block flex items-center justify-center space-x-1">
                                            <Clock className="w-3 h-3 text-[#717699]" />
                                            <span>Updated</span>
                                        </span>
                                        <span className="text-[11px] font-bold text-[#1a1c35]">
                                            {map.updatedAt}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="space-y-3">
                    {filteredMaps.map((map, idx) => {
                        const theme = COLOR_MAP[map.color] || COLOR_MAP.purple;
                        const progress = calculateMapProgress(map);
                        return (
                            <div
                                key={map.id}
                                onClick={() => onOpenMap(map.id)}
                                className={`neu-card p-4 rounded-2xl border-l-4 ${theme.border} cursor-pointer hover:scale-[1.005] transition-all flex items-center justify-between gap-4`}
                            >
                                <div className="flex items-center space-x-3 min-w-0">
                                    <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center shrink-0">
                                        {renderMapIcon(map, 'w-5 h-5')}
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex items-center space-x-2">
                                            <h4 className="text-sm font-black text-[#1a1c35] truncate">{map.name}</h4>
                                            {map.category && (
                                                <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-[#E0E5EC] neu-badge text-[#717699] uppercase tracking-wider shrink-0">
                                                    {map.category}
                                                </span>
                                            )}
                                            {map.isSample && (
                                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-amber-100/80 text-amber-800 border border-amber-200/80 shrink-0">
                                                    Sample • Can Delete
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-[#717699] truncate font-medium">{map.description}</p>
                                    </div>
                                </div>

                                <div className="flex items-center space-x-4 shrink-0">
                                    <div className="hidden sm:flex items-center space-x-5 text-xs font-extrabold">
                                        <span className="text-purple-600">{progress}% complete</span>
                                        <span className="text-[#1a1c35]">{map.nodes.length} nodes</span>
                                        <span className="text-emerald-600">{map.connections.length} links</span>
                                        <span className="text-[#717699] text-[11px]">{map.updatedAt}</span>
                                    </div>

                                    {/* 3-Dot Action Menu for List View */}
                                    <div className="relative">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setActiveMenuMapId((prev) => (prev === map.id ? null : map.id));
                                            }}
                                            className="p-1.5 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35] transition-all hover:scale-105"
                                            title="Map options"
                                        >
                                            <MoreVertical className="w-4 h-4" />
                                        </button>

                                        {activeMenuMapId === map.id && (
                                            <div
                                                onClick={(e) => e.stopPropagation()}
                                                className="absolute right-0 top-9 z-30 w-44 p-1.5 rounded-2xl neu-card bg-[#E0E5EC] border border-white/80 shadow-xl animate-in fade-in zoom-in-95 duration-150 space-y-1"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setActiveMenuMapId(null);
                                                        setEditingMap(map);
                                                    }}
                                                    className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-[#1a1c35] hover:bg-slate-200/60 flex items-center space-x-2 transition-colors"
                                                >
                                                    <Edit3 className="w-3.5 h-3.5 text-[#549acb]" />
                                                    <span>Edit Details</span>
                                                </button>

                                                {onUpdateMap && (
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setActiveMenuMapId(null);
                                                            onUpdateMap({ ...map, isPrimary: !map.isPrimary });
                                                        }}
                                                        className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-[#1a1c35] hover:bg-slate-200/60 flex items-center space-x-2 transition-colors"
                                                    >
                                                        <Star className={`w-3.5 h-3.5 ${map.isPrimary ? 'text-amber-500 fill-amber-500' : 'text-[#717699]'}`} />
                                                        <span>{map.isPrimary ? 'Remove Primary' : 'Set as Primary'}</span>
                                                    </button>
                                                )}

                                                {onDeleteMap && (
                                                    <div className="pt-1 border-t border-slate-300/60">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setActiveMenuMapId(null);
                                                                if (confirm(`Delete roadmap "${map.name}"?`)) {
                                                                    onDeleteMap(map.id);
                                                                }
                                                            }}
                                                            className="w-full px-3 py-2 rounded-xl text-left text-xs font-bold text-rose-600 hover:bg-rose-50 flex items-center space-x-2 transition-colors"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                                                            <span>Delete Map</span>
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Edit Map Modal */}
            {editingMap && (
                <EditMapModal
                    isOpen={!!editingMap}
                    onClose={() => setEditingMap(null)}
                    map={editingMap}
                    onUpdateMap={(updated) => {
                        if (onUpdateMap) onUpdateMap(updated);
                        setEditingMap(null);
                    }}
                />
            )}

            {/* Bottom Tip Pill */}
            <div className="w-full flex justify-center pt-2">
                <div className="neu-inset px-6 py-3 rounded-full text-xs font-bold text-[#549acb] flex items-center space-x-2 border border-sky-200/50 bg-sky-50/40">
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>Completed sub-tasks dynamically advance the progress % and status rings across all Task Maps in real time.</span>
                </div>
            </div>
        </div>
    );
};

