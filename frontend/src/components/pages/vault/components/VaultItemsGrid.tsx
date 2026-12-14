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
    onOpenAIAssist: (task: Task) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (task: Task) => void;
    onViewTaskDetails: (task: Task) => void;
    // Challenge callbacks
    onSelectChallenge: (challenge: Challenge) => void;
    onEditChallenge: (challenge: Challenge) => void;
    onToggleChallengePause: (challenge: Challenge) => void;
    onToggleChallengePrivate: (challenge: Challenge) => void;
    onDeleteChallenge: (challenge: Challenge) => void;
}

export const VaultItemsGrid: React.FC<VaultItemsGridProps> = ({
    tasks,
    challenges,
    activeFilter,
    searchQuery,
    viewMode,
    cardMenuOpenId,
    onToggleChallengeMenu,
    onResetFilters,
    onOpenTransferModal,
    onToggleTaskComplete,
    onToggleTaskPrivate,
    onOpenAIAssist,
    onEditTask,
    onDeleteTask,
    onViewTaskDetails,
    onSelectChallenge,
    onEditChallenge,
    onToggleChallengePause,
    onToggleChallengePrivate,
    onDeleteChallenge,
}) => {
