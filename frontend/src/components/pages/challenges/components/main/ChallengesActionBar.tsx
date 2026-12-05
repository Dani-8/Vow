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
