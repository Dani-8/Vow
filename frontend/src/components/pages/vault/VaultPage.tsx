import React, { useState, useEffect } from 'react';
import { Task, Challenge } from '../../../types';
import { useVaultItems } from './hooks/useVaultItems';
import { LockedVaultCard } from './components/LockedVaultCard';
import { VaultControlsBar } from './components/VaultControlsBar';
import { VaultEmptyState } from './components/VaultEmptyState';
import { VaultItemsGrid } from './components/VaultItemsGrid';
import { MoveToVaultModal } from './components/MoveToVaultModal';
import { HowVaultWorksModal } from './components/HowVaultWorksModal';
import { CreateChallengeModal } from '../challenges/components/shared/CreateChallengeModal';
import { DeleteChallengeModal } from '../challenges/components/shared/DeleteChallengeModal';

interface VaultPageProps {
    hasPinSet: boolean;
    isVaultUnlocked: boolean;
    publicTasks: Task[];
    privateTasks: Task[];
    publicChallenges: Challenge[];
    privateChallenges: Challenge[];
    onOpenPinModal: () => void;
    onLockVault: () => void;
    onRefreshTasks: () => Promise<void>;
    onRefreshChallenges: () => Promise<void>;
    // Task actions
    onToggleTaskComplete: (task: Task) => void;
    onToggleTaskPrivate: (task: Task) => void;
    onOpenAIAssist: (task: Task) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (task: Task) => void;
    onViewTaskDetails: (task: Task) => void;
    // Challenge actions
    onSelectChallenge: (challenge: Challenge) => void;
    onUpdateChallenge: (id: string, updates: Partial<Challenge>) => Promise<void>;
    onDeleteChallenge: (id: string) => Promise<void>;
    onToggleChallengePrivate: (challenge: Challenge) => void;
}

export const VaultPage: React.FC<VaultPageProps> = ({
    hasPinSet,
    isVaultUnlocked,
    publicTasks,
    privateTasks,
    publicChallenges,
    privateChallenges,
    onOpenPinModal,
    onLockVault,
    onRefreshTasks,
    onRefreshChallenges,
    onToggleTaskComplete,
    onToggleTaskPrivate,
    onOpenAIAssist,
    onEditTask,
    onDeleteTask,
    onViewTaskDetails,
    onSelectChallenge,
    onUpdateChallenge,
    onDeleteChallenge,
    onToggleChallengePrivate,
}) => {
    const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
    const [isGuideOpen, setIsGuideOpen] = useState(false);
    const [cardMenuOpenId, setCardMenuOpenId] = useState<string | null>(null);
    const [editingChallenge, setEditingChallenge] = useState<Challenge | null>(null);
    const [challengeToDelete, setChallengeToDelete] = useState<Challenge | null>(null);
    const [isDeletingChallenge, setIsDeletingChallenge] = useState(false);

    const {
        activeFilter,
        setActiveFilter,
        searchQuery,
        setSearchQuery,
        viewMode,
        setViewMode,
        counts,
        filteredTasks,
        filteredChallenges,
        totalVaultCount,
        isTransferring,
        transferItemsToVault,
    } = useVaultItems({
        privateTasks,
        privateChallenges,
        onRefreshTasks,
        onRefreshChallenges,
    });

    useEffect(() => {
        const handleClickOutside = () => setCardMenuOpenId(null);
        if (cardMenuOpenId) {
            window.addEventListener('click', handleClickOutside);
        }
        return () => window.removeEventListener('click', handleClickOutside);
    }, [cardMenuOpenId]);

    const handleToggleChallengePause = async (challenge: Challenge) => {
        const newStatus = challenge.status === 'paused' ? 'active' : 'paused';
        await onUpdateChallenge(challenge.id || challenge._id || '', {
            status: newStatus,
        });
    };

    if (!isVaultUnlocked) {
        return (
            <>
                <LockedVaultCard
                    hasPinSet={hasPinSet}
                    onEnterPin={onOpenPinModal}
                    onOpenGuide={() => setIsGuideOpen(true)}
                />
                <HowVaultWorksModal
                    isOpen={isGuideOpen}
                    onClose={() => setIsGuideOpen(false)}
                />
            </>
        );
    }

    return (
        <div className="space-y-6 animate-in fade-in duration-300 pb-12">
            {totalVaultCount === 0 ? (
                <VaultEmptyState
                    onOpenTransferModal={() => setIsTransferModalOpen(true)}
                    onOpenGuide={() => setIsGuideOpen(true)}
                    onLockVault={onLockVault}
                />
            ) : (
                <div className="space-y-6">
                    <VaultControlsBar
                        activeFilter={activeFilter}
                        onFilterChange={setActiveFilter}
                        counts={counts}
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        viewMode={viewMode}
                        onViewModeChange={setViewMode}
                        onOpenGuide={() => setIsGuideOpen(true)}
                        onLockVault={onLockVault}
                        onOpenTransferModal={() => setIsTransferModalOpen(true)}
                    />

                    <VaultItemsGrid
                        tasks={filteredTasks}
                        challenges={filteredChallenges}
                        activeFilter={activeFilter}
                        searchQuery={searchQuery}
                        viewMode={viewMode}
                        cardMenuOpenId={cardMenuOpenId}
                        onToggleChallengeMenu={(id) =>
                            setCardMenuOpenId((prev) => (prev === id ? null : id))
                        }
                        onResetFilters={() => {
                            setSearchQuery('');
                            setActiveFilter('all');
                        }}
                        onOpenTransferModal={() => setIsTransferModalOpen(true)}
                        onToggleTaskComplete={onToggleTaskComplete}
                        onToggleTaskPrivate={onToggleTaskPrivate}
                        onOpenAIAssist={onOpenAIAssist}
                        onEditTask={onEditTask}
                        onDeleteTask={onDeleteTask}
                        onViewTaskDetails={onViewTaskDetails}
                        onSelectChallenge={onSelectChallenge}
                        onEditChallenge={(c) => setEditingChallenge(c)}
                        onToggleChallengePause={handleToggleChallengePause}
                        onToggleChallengePrivate={onToggleChallengePrivate}
                        onDeleteChallenge={(c) => setChallengeToDelete(c)}
                    />
                </div>
            )}

            <MoveToVaultModal
                isOpen={isTransferModalOpen}
                onClose={() => setIsTransferModalOpen(false)}
                publicTasks={publicTasks}
                publicChallenges={publicChallenges}
                isSubmitting={isTransferring}
                onConfirmTransfer={transferItemsToVault}
            />

            <HowVaultWorksModal
                isOpen={isGuideOpen}
                onClose={() => setIsGuideOpen(false)}
            />

            {editingChallenge && (
                <CreateChallengeModal
                    isOpen={!!editingChallenge}
                    onClose={() => setEditingChallenge(null)}
                    editingChallenge={editingChallenge}
                    onSubmit={async (challengeData) => {
                        await onUpdateChallenge(
                            editingChallenge.id || editingChallenge._id || '',
                            challengeData
                        );
                    }}
                />
            )}

            {challengeToDelete && (
                <DeleteChallengeModal
                    isOpen={!!challengeToDelete}
                    onClose={() => setChallengeToDelete(null)}
                    challengeTitle={challengeToDelete.title}
                    isDeleting={isDeletingChallenge}
                    onConfirm={async () => {
                        try {
                            setIsDeletingChallenge(true);
                            await onDeleteChallenge(
                                challengeToDelete.id || challengeToDelete._id || ''
                            );
                            setChallengeToDelete(null);
                        } finally {
                            setIsDeletingChallenge(false);
                        }
                    }}
                />
            )}
        </div>
    );
};
