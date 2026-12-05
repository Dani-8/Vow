import React from 'react';
import { Search, HelpCircle, Plus, LayoutGrid, List } from 'lucide-react';
import { ViewMode } from '../../../../../hooks/usePersistedViewMode';

export type TaskMapFilter = 'all' | 'primary' | 'linked';

interface TaskMapControlsBarProps {
    activeFilter: TaskMapFilter;
    onFilterChange: (filter: TaskMapFilter) => void;
    counts: { all: number; primary: number; linked: number };
    searchQuery: string;
    onSearchChange: (query: string) => void;
    viewMode: ViewMode;
    onViewModeChange: (mode: ViewMode) => void;
    onOpenGuide: () => void;
    onCreateMap: () => void;
}

export const TaskMapControlsBar: React.FC<TaskMapControlsBarProps> = ({
    activeFilter,
    onFilterChange,
    counts,
    searchQuery,
    onSearchChange,
    viewMode,
    onViewModeChange,
    onOpenGuide,
    onCreateMap,
}) => {
    const filters: {
        key: TaskMapFilter;
        label: string;
        count: number;
        activeClass: string;
        countClass: string;
    }[] = [
            {
                key: 'all',
                label: 'All Maps',
                count: counts.all,
                activeClass: 'text-[#549acb] bg-[#eef4f9]',
                countClass: 'text-[#549acb]',
            },
            {
                key: 'primary',
                label: 'Primary',
                count: counts.primary,
                activeClass: 'text-purple-700 bg-purple-50/70',
                countClass: 'text-purple-700',
            },
            {
                key: 'linked',
                label: 'With Nodes',
                count: counts.linked,
                activeClass: 'text-emerald-700 bg-emerald-50/70',
                countClass: 'text-emerald-700',
            },
        ];

    return (
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
            {/* Left: Filter Tabs */}
            <div className="flex items-center space-x-2 overflow-visible shrink-0">
                {filters.map(({ key, label, count, activeClass, countClass }) => (
                    <button
                        key={key}
                        onClick={() => onFilterChange(key)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 shrink-0 ${activeFilter === key
                                ? `neu-inset ${activeClass} font-black`
                                : 'neu-button text-[#717699] hover:text-[#1a1c35]'
                            }`}
                    >
                        <span>{label}</span>
                        <span
                            className={`text-[10px] px-1.5 py-0.2 rounded-full neu-inset ${countClass}`}
                        >
                            {count}
                        </span>
                    </button>
                ))}
            </div>

            {/* Right: Search + View Toggle + Guide + Create Map */}
            <div className="flex items-center space-x-2 flex-1 lg:flex-initial justify-end">
                <div className="relative flex-1 lg:w-56 min-w-[140px]">
                    <Search className="w-4 h-4 text-[#717699] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search roadmaps..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl neu-input text-xs font-medium"
                    />
                </div>

                <div className="neu-card p-1 rounded-xl flex items-center space-x-1 shrink-0">
                    <button
                        type="button"
                        onClick={() => onViewModeChange('grid')}
                        className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid'
                                ? 'neu-button text-[#549acb]'
                                : 'text-[#717699] hover:text-[#1a1c35]'
                            }`}
                        title="Grid View"
                    >
                        <LayoutGrid className="w-3.5 h-3.5" />
                    </button>
                    <button
                        type="button"
                        onClick={() => onViewModeChange('list')}
                        className={`p-1.5 rounded-lg transition-all ${viewMode === 'list'
                                ? 'neu-button text-[#549acb]'
                                : 'text-[#717699] hover:text-[#1a1c35]'
                            }`}
                        title="List View"
                    >
                        <List className="w-3.5 h-3.5" />
                    </button>
                </div>

                <button
                    type="button"
                    onClick={onOpenGuide}
                    title="Learn How Task Map Works"
                    className="neu-button px-3.5 py-2 rounded-xl font-bold text-xs text-[#717699] hover:text-[#1a1c35] flex items-center space-x-1.5 shrink-0"
                >
                    <HelpCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">Guide</span>
                </button>

                <button
                    type="button"
                    onClick={onCreateMap}
                    className="neu-button-primary px-4 py-2 rounded-xl font-bold text-xs text-white shadow-md hover:scale-105 transition-transform flex items-center space-x-1.5 shrink-0"
                >
                    <Plus className="w-4 h-4" />
                    <span className="whitespace-nowrap">Create Map</span>
                </button>
            </div>
        </div>
    );
};
