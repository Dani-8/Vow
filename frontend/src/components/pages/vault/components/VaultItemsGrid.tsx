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
    const hasTasks = tasks.length > 0;
    const hasChallenges = challenges.length > 0;

    if (!hasTasks && !hasChallenges) {
        return (
            <div className="neu-card p-10 sm:p-14 bg-[#E0E5EC] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#6D5DFC] bg-purple-50/60 shadow-inner">
                    <Search className="w-8 h-8 text-[#6D5DFC]" />
                </div>
                <div className="space-y-1.5 max-w-md">
                    <h3 className="text-lg font-black text-[#1a1c35]">
                        {searchQuery ? 'No Matching Vault Items' : 'Nothing in This Category Yet'}
                    </h3>
                    <p className="text-xs font-medium text-[#717699] leading-relaxed">
                        {searchQuery
                            ? `Nothing matched "${searchQuery}". Try another keyword or reset your filters.`
                            : activeFilter === 'tasks'
                                ? 'No private tasks or habits are inside your Vault yet.'
                                : 'No private challenges are inside your Vault yet.'}
                    </p>
                </div>
                <div className="flex items-center space-x-3 pt-1">
                    <button
                        type="button"
                        onClick={onResetFilters}
                        className="neu-button px-5 py-2 rounded-xl font-bold text-xs text-[#6D5DFC] hover:text-[#1a1c35] transition-all"
                    >
                        Reset Filters
                    </button>
                    <button
                        type="button"
                        onClick={onOpenTransferModal}
                        className="neu-button-primary px-5 py-2 rounded-xl font-bold text-xs text-white flex items-center space-x-1.5 shadow-md hover:scale-105 transition-transform"
                    >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                        <span>Move Items to Vault</span>
                    </button>
                </div>
            </div>
        );
    }

    const showSectionHeaders = activeFilter === 'all' && hasTasks && hasChallenges;

    return (
        <div className="space-y-8">
            {hasTasks && (
                <section className="space-y-3">
                    {showSectionHeaders && (
                        <h3 className="text-xs font-black text-[#515777] tracking-wide px-1">
                            Tasks &amp; Habits · {tasks.length}
                        </h3>
                    )}
                    <div
                        className={
                            viewMode === 'grid'
                                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                                : 'space-y-3'
                        }
                    >
                        {tasks.map((task) => (
                            <TaskCard
                                key={task._id}
                                task={task}
                                viewMode={viewMode}
                                onToggleComplete={onToggleTaskComplete}
                                onTogglePrivate={onToggleTaskPrivate}
                                onOpenAIAssist={onOpenAIAssist}
                                onEditTask={onEditTask}
                                onDeleteTask={onDeleteTask}
                                onViewDetails={onViewTaskDetails}
                            />
                        ))}
                    </div>
                </section>
            )}

            {hasChallenges && (
                <section className="space-y-3">
                    {showSectionHeaders && (
                        <h3 className="text-xs font-black text-[#515777] tracking-wide px-1">
                            Challenges · {challenges.length}
                        </h3>
                    )}
                    <div
                        className={
                            viewMode === 'grid'
                                ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                                : 'space-y-3'
                        }
                    >
                        {challenges.map((challenge) => {
                            const challengeId = challenge.id || challenge._id || '';
                            return (
                                <ChallengeCard
                                    key={challengeId}
                                    challenge={challenge}
                                    viewMode={viewMode}
                                    onSelect={onSelectChallenge}
                                    onEdit={onEditChallenge}
                                    onTogglePause={onToggleChallengePause}
                                    onTogglePrivate={onToggleChallengePrivate}
                                    onDelete={onDeleteChallenge}
                                    isMenuOpen={cardMenuOpenId === challengeId}
                                    onToggleMenu={onToggleChallengeMenu}
                                />
                            );
                        })}
                    </div>
                </section>
            )}
        </div>
    );
};
