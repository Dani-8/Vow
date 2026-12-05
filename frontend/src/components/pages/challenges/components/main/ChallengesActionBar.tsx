import React from 'react';
import { Search, HelpCircle, Plus, LayoutGrid, List } from 'lucide-react';
import { ViewMode } from '../../../../../hooks/usePersistedViewMode';

interface ChallengesActionBarProps {
    activeFilter: 'active' | 'completed' | 'paused';
    onFilterChange: (filter: 'active' | 'completed' | 'paused') => void;
    counts: { active: number; completed: number; paused: number };
    searchQuery: string;
    onSearchChange: (query: string) => void;
    viewMode: ViewMode;
    onViewModeChange: (mode: ViewMode) => void;
    onOpenGuide: () => void;
    onStartChallenge: () => void;
}

export const ChallengesActionBar: React.FC<ChallengesActionBarProps> = ({
    activeFilter,
    onFilterChange,
    counts,
    searchQuery,
    onSearchChange,
    viewMode,
    onViewModeChange,
    onOpenGuide,
    onStartChallenge,
}) => {

    // Define the filter buttons with their respective labels, counts, and colors
    const filters = [
        {
            key: 'active' as const,
            label: 'Active',
            count: counts.active,
            activeClass: 'text-[#549acb] bg-[#eef4f9]',
            countClass: 'text-[#549acb]',
        },
        {
            key: 'completed' as const,
            label: 'Completed',
            count: counts.completed,
            activeClass: 'text-emerald-700 bg-emerald-50/70',
            countClass: 'text-emerald-700',
        },
        {
            key: 'paused' as const,
            label: 'Paused',
            count: counts.paused,
            activeClass: 'text-amber-700 bg-amber-50/70',
            countClass: 'text-amber-700',
        },
    ];

    // Define the action buttons for Guide and Start a Challenge
    const actions = [
        { label: 'Guide', icon: HelpCircle, onClick: onOpenGuide, className: 'neu-button px-3.5 py-2 rounded-xl font-bold text-xs text-[#717699] hover:text-[#1a1c35]' },
        { label: 'Start a Challenge', icon: Plus, onClick: onStartChallenge, className: 'neu-button-primary px-4 py-2 rounded-xl font-bold text-xs text-white shadow-md hover:scale-105 transition-transform' },
    ];

    return (
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
            {/* Left: Status Filter Tabs */}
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
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full neu-inset ${countClass}`}>
                            {count}
                        </span>
                    </button>
                ))}
            </div>

            {/* Right: Search Input + Guide + Start Challenge */}
            <div className="flex items-center space-x-2 flex-1 lg:flex-initial justify-end">
                <div className="relative flex-1 lg:w-56 min-w-[140px]">
                    <Search className="w-4 h-4 text-[#717699] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search challenges..."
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

                {actions.map(({ label, icon: Icon, onClick, className }) => (
                    <button
                        key={label}
                        onClick={onClick}
                        className={`${className} flex items-center space-x-1.5 shrink-0`}
                        title={label === 'Guide' ? 'How Challenges Work' : undefined}
                    >
                        <Icon className="w-4 h-4" />
                        <span className={label === 'Guide' ? 'hidden sm:inline' : 'whitespace-nowrap'}>{label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};
