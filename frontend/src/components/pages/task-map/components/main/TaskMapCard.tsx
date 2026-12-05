import React from 'react';
import {
    Network,
    GitFork,
    AlertTriangle,
    MoreVertical,
    Briefcase,
    Clock,
    Edit3,
    Trash2,
    Star,
} from 'lucide-react';
import { TaskMap } from '../../../../../types';
import { getCategoryIconComponent } from '../../../../common/categoryIcons';

interface TaskMapCardProps {
    map: TaskMap;
    progress: number;
    viewMode: 'grid' | 'list';
    isMenuOpen: boolean;
    onToggleMenu: () => void;
    onCloseMenu: () => void;
    onOpenMap: (mapId: string) => void;
    onEditMap: (map: TaskMap) => void;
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

export const TaskMapCard: React.FC<TaskMapCardProps> = ({
    map,
    progress,
    viewMode,
    isMenuOpen,
    onToggleMenu,
    onCloseMenu,
    onOpenMap,
    onEditMap,
    onUpdateMap,
    onDeleteMap,
}) => {
    const theme = COLOR_MAP[map.color] || COLOR_MAP.purple;
    const criticalCount = map.connections.filter((c) => c.isCritical).length;

    const actionMenu = isMenuOpen && (
        <div
            onClick={(e) => e.stopPropagation()}
            className={`absolute right-0 ${viewMode === 'grid' ? 'top-10' : 'top-9'} z-30 w-44 p-1.5 rounded-2xl neu-card bg-[#E0E5EC] border border-white/80 shadow-xl animate-in fade-in zoom-in-95 duration-150 space-y-1`}
        >
            <button
                type="button"
                onClick={() => {
                    onCloseMenu();
                    onEditMap(map);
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
                        onCloseMenu();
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
                            onCloseMenu();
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
    );

    if (viewMode === 'list') {
        return (
            <div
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

                    <div className="relative">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleMenu();
                            }}
                            className="p-1.5 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35] transition-all hover:scale-105"
                            title="Map options"
                        >
                            <MoreVertical className="w-4 h-4" />
                        </button>
                        {actionMenu}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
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

                <div className="relative">
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleMenu();
                        }}
                        className="p-2 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35] transition-all hover:scale-105"
                        title="Map options"
                    >
                        <MoreVertical className="w-4 h-4" />
                    </button>
                    {actionMenu}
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
};
