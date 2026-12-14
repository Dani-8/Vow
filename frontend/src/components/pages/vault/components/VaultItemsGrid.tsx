import React from 'react';
import { Search, ArrowRightLeft } from 'lucide-react';
import { Task, Challenge } from '../../../../types';
import { ViewMode } from '../../../../hooks/usePersistedViewMode';
import { TaskCard } from '../../tasks/components/main/TaskCard';
import { ChallengeCard } from '../../challenges/components/main/ChallengeCard';
import { VaultFilter } from '../hooks/useVaultItems';

interface VaultItemsGridProps {
    tasks: Task[];
    challenges: Challenge[];
    activeFilter: VaultFilter;
    searchQuery: string;
    viewMode: ViewMode;
    cardMenuOpenId: string | null;
    onToggleChallengeMenu: (id: string) => void;
    onResetFilters: () => void;
    onOpenTransferModal: () => void;
    // Task callbacks
    onToggleTaskComplete: (task: Task) => void;
    onToggleTaskPrivate: (task: Task) => void;
    onOpenAIAssist: (tas