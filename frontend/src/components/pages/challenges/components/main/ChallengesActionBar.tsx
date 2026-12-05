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
