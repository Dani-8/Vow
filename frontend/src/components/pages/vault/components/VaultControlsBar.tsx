import React from 'react';
import {
    Search,
    HelpCircle,
    LayoutGrid,
    List,
    Lock,
    ArrowRightLeft,
} from 'lucide-react';
import { ViewMode } from '../../../../hooks/usePersistedViewMode';
import { VaultFilter } from '../hooks/useVaultItems';

interface VaultControlsBarProps {
    activeFilter: VaultFilter;
    onFilterChange: (filter: VaultFilter) => void;
    counts: {
        all: number;
        tasks: number;
        challenges: number;
    };
    searchQuery: string;
    onSearchChange: (query: string) => void;
    viewMode: ViewMode;
    onViewModeChange: (mode: ViewMode) => void;
    onOpenGuide: () => void;
    onLockVault: () => void;
    onOpenTransferModal: () => void;
}

export const VaultControlsBar: React.FC<VaultControlsBarProps> = ({
    activeFilter,
    onFilterChange,
    counts,
    searchQuery,
    onSearchChange,
    viewMode,
    onViewModeChange,
    onOpenGuide,
    onLockVault,
    onOpenTransferModal,
}) => {
    const tabs: {
        key: VaultFilter;
        label: string;
        count: number;
        activeClass: string;
        countClass: string;
    }[] = [
            {
                key: 'all',
                label: 'All',
                count: counts.all,
                activeClass: 'text-[#6D5DFC] bg-purple-50/70',
                countClass: 'text-[#6D5DFC]',
            },
            {
                key: 'tasks',
                label: 'Tasks & Habits',
                count: counts.tasks,
                activeClass: 'text-[#549acb] bg-[#eef4f9]',
                countClass: 'text-[#549acb]',
            },
            {
                key: 'challenges',
                label: 'Challenges',
                count: counts.challenges,
                activeClass: 'text-amber-700 bg-amber-50/70',
                countClass: 'text-amber-700',
            },
        ];

    return (
        <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3.5">
            {/* Left: Filter Tabs */}
            <div className="flex items-center flex-wrap gap-2 shrink-0">
                {tabs.map(({ key, label, count, activeClass, countClass }) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => onFilterChange(key)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 shrink-0 ${activeFilter === key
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

            {/* Right: Search + View Toggle + Guide + Lock + Move to Vault */}
            <div className="flex items-center space-x-2 flex-1 xl:flex-initial justify-end flex-wrap gap-y-2">
                <div className="relative flex-1 sm:flex-initial sm:w-52 min-w-[140px]">
                    <Search className="w-4 h-4 text-[#717699] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search vault items..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl neu-input text-xs font-medium"
                    />
                </div>

                <div className="neu-card p-1 rounded-xl flex items-center space-x-1 shrink-0">
                    <button
                        type="button"
                        onClick={() => onViewModeChange('grid')}
                        className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid'
                                ? 'neu-button text-[#6D5DFC]'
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
                                ? 'neu-button text-[#6D5DFC]'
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
                    title="How Growth Vault Works"
                    className="neu-button px-3.5 py-2 rounded-xl font-bold text-xs text-[#717699] hover:text-[#1a1c35] flex items-center space-x-1.5 shrink-0"
                >
                    <HelpCircle className="w-4 h-4" />
                    <span className="hidden sm:inline">Guide</span>
                </button>

                <button
                    type="button"
                    onClick={onLockVault}
                    title="Lock Growth Vault"
                    className="neu-button px-3.5 py-2 rounded-xl font-bold text-xs text-purple-700 hover:text-purple-900 flex items-center space-x-1.5 shrink-0"
                >
                    <Lock className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Lock</span>
                </button>

                <button
                    type="button"
                    onClick={onOpenTransferModal}
                    className="neu-button-primary px-4 py-2 rounded-xl font-bold text-xs text-white shadow-md hover:scale-105 transition-transform flex items-center space-x-1.5 shrink-0"
                >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    <span className="whitespace-nowrap">Move to Vault</span>
                </button>
            </div>
        </div>
    );
};
