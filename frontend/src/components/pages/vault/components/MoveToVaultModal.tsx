import React, { useState, useMemo, useEffect } from 'react';
import {
    X,
    Search,
    Check,
    ArrowRightLeft,
    Lock,
    CheckSquare,
    Flame,
    Target,
} from 'lucide-react';
import { Task, Challenge } from '../../../../types';
import { getCategoryIconComponent } from '../../../common/categoryIcons';

interface MoveToVaultModalProps {
    isOpen: boolean;
    onClose: () => void;
    publicTasks: Task[];
    publicChallenges: Challenge[];
    isSubmitting: boolean;
    onConfirmTransfer: (taskIds: string[], challengeIds: string[]) => Promise<void>;
}

type PickerTab = 'tasks' | 'challenges';

export const MoveToVaultModal: React.FC<MoveToVaultModalProps> = ({
    isOpen,
    onClose,
    publicTasks,
    publicChallenges,
    isSubmitting,
    onConfirmTransfer,
}) => {
    const [activeTab, setActiveTab] = useState<PickerTab>('tasks');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTaskIds, setSelectedTaskIds] = useState<string[]>([]);
    const [selectedChallengeIds, setSelectedChallengeIds] = useState<string[]>([]);

    useEffect(() => {
        if (isOpen) {
            setSearchQuery('');
            setSelectedTaskIds([]);
            setSelectedChallengeIds([]);
            setActiveTab(publicTasks.length > 0 || publicChallenges.length === 0 ? 'tasks' : 'challenges');
        }
    }, [isOpen, publicTasks.length, publicChallenges.length]);

    const filteredTasks = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return publicTasks;
        return publicTasks.filter(
            (t) =>
                t.title.toLowerCase().includes(q) ||
                (t.description && t.description.toLowerCase().includes(q)) ||
                (t.category && t.category.toLowerCase().includes(q))
        );
    }, [publicTasks, searchQuery]);

    const filteredChallenges = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return publicChallenges;
        return publicChallenges.filter(
            (c) =>
                c.title.toLowerCase().includes(q) ||
                (c.description && c.description.toLowerCase().includes(q)) ||
                (c.category && c.category.toLowerCase().includes(q))
        );
    }, [publicChallenges, searchQuery]);

    if (!isOpen) return null;

    const totalSelected = selectedTaskIds.length + selectedChallengeIds.length;

    const toggleTask = (id: string) => {
        setSelectedTaskIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const toggleChallenge = (id: string) => {
        setSelectedChallengeIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const visibleIds =
        activeTab === 'tasks'
            ? filteredTasks.map((t) => t._id)
            : filteredChallenges.map((c) => c.id || c._id || '').filter(Boolean);

    const allVisibleSelected =
        visibleIds.length > 0 &&
        visibleIds.every((id) =>
            activeTab === 'tasks'
                ? selectedTaskIds.includes(id)
                : selectedChallengeIds.includes(id)
        );

    const handleToggleSelectAllVisible = () => {
        if (activeTab === 'tasks') {
            if (allVisibleSelected) {
                setSelectedTaskIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
            } else {
                setSelectedTaskIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
            }
        } else {
            if (allVisibleSelected) {
                setSelectedChallengeIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
            } else {
                setSelectedChallengeIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
            }
        }
    };

    const handleConfirm = async () => {
        if (totalSelected === 0 || isSubmitting) return;
        await onConfirmTransfer(selectedTaskIds, selectedChallengeIds);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
            <div className="neu-card w-full max-w-4xl p-6 sm:p-8 bg-[#E0E5EC] relative my-8 space-y-5">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35]"
                    title="Close"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Header */}
                <div className="flex items-center justify-between pr-10 gap-3">
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 rounded-2xl neu-button flex items-center justify-center bg-[#6D5DFC] text-white shadow-md shrink-0">
                            <Lock className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-lg sm:text-xl font-black text-[#1a1c35]">
                                Transfer to Growth Vault
                            </h2>
                            <p className="text-xs font-medium text-[#717699]">
                                Select public tasks, habits, or challenges to move behind your PIN lock
                            </p>
                        </div>
                    </div>

                    {totalSelected > 0 && (
                        <span className="text-xs font-black text-[#6D5DFC] tabular-nums shrink-0">
                            {totalSelected} selected
                        </span>
                    )}
                </div>

                {/* Switcher Tabs + Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 p-1 rounded-xl neu-inset bg-[#E0E5EC]/80">
                        <button
                            type="button"
                            onClick={() => setActiveTab('tasks')}
                            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                                activeTab === 'tasks'
                                    ? 'neu-button text-[#549acb] font-black'
                                    : 'text-[#717699] hover:text-[#1a1c35]'
                            }`}
                        >
                            <CheckSquare className="w-3.5 h-3.5" />
                            <span>Tasks &amp; Habits</span>
                            <span className="text-[10px] tabular-nums opacity-80">
                                ({publicTasks.length})
                            </span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('challenges')}
                            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 ${
                                activeTab === 'challenges'
                                    ? 'neu-button text-amber-700 font-black'
                                    : 'text-[#717699] hover:text-[#1a1c35]'
                            }`}
                        >
                            <Target className="w-3.5 h-3.5" />
                            <span>Challenges</span>
                            <span className="text-[10px] tabular-nums opacity-80">
                                ({publicChallenges.length})
                            </span>
                        </button>
                    </div>

                    <div className="flex items-center space-x-2 flex-1 sm:max-w-sm">
                        <div className="relative flex-1">
                            <Search className="w-4 h-4 text-[#717699] absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={
                                    activeTab === 'tasks'
                                        ? 'Filter tasks & habits...'
                                        : 'Filter challenges...'
                                }
                                className="w-full pl-9 pr-3 py-2 rounded-xl neu-input text-xs font-medium"
                            />
                        </div>
                        {visibleIds.length > 0 && (
                            <button
                                type="button"
                                onClick={handleToggleSelectAllVisible}
                                className="neu-button px-3 py-2 rounded-xl text-[11px] font-bold text-[#6D5DFC] hover:text-[#1a1c35] whitespace-nowrap shrink-0"
                            >
                                {allVisibleSelected ? 'Clear' : 'Select All'}
                            </button>
                        )}
                    </div>
                </div>

                {/* Selectable Items List */}
                <div className="max-h-80 overflow-y-auto pr-1 space-y-2.5">
                    {activeTab === 'tasks' ? (
                        filteredTasks.length === 0 ? (
                            <div className="neu-inset p-8 rounded-2xl text-center space-y-1.5">
                                <p className="text-xs font-bold text-[#1a1c35]">
                                    {publicTasks.length === 0
                                        ? 'No public tasks or habits available'
                                        : 'No matching tasks or habits'}
                                </p>
                                <p className="text-[11px] text-[#717699]">
                                    {publicTasks.length === 0
                                        ? 'Create a task or habit on Tasks & Habits first, then transfer it here anytime.'
                                        : 'Try a different keyword or switch to Challenges.'}
                                </p>
                            </div>
                        ) : (
                            filteredTasks.map((task) => {
                                const isSelected = selectedTaskIds.includes(task._id);
                                const Icon = getCategoryIconComponent(
                                    task.icon || task.category,
                                    task.isHabit ? Flame : CheckSquare
                                );
                                const streak = task.effectiveCurrentStreak ?? task.currentStreak ?? 0;
                                return (
                                    <button
                                        key={task._id}
                                        type="button"
                                        onClick={() => toggleTask(task._id)}
                                        className={`w-full text-left p-3.5 rounded-2xl transition-all flex items-center justify-between gap-3 border ${
                                            isSelected
                                                ? 'neu-inset bg-purple-50/70 border-[#6D5DFC]/50'
                                                : 'neu-card bg-[#E0E5EC] border-transparent hover:border-white/80'
                                        }`}
                                    >
                                        <div className="flex items-center space-x-3 min-w-0 flex-1">
                                            <div
                                                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all ${
                                                    isSelected
                                                        ? 'bg-[#6D5DFC] text-white shadow-sm'
                                                        : 'neu-inset text-transparent'
                                                }`}
                                            >
                                                <Check className="w-3.5 h-3.5" />
                                            </div>
                                            <div className="w-9 h-9 rounded-xl neu-button flex items-center justify-center text-[#549acb] shrink-0">
                                                <Icon className="w-4 h-4" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <p className="text-xs sm:text-sm font-black text-[#1a1c35] truncate">
                                                    {task.title}
                                                </p>
                                                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#717699] truncate">
                                                    <span>{task.isHabit ? 'Daily Habit' : 'Single Task'}</span>
                                                    {task.category && (
                                                        <>
                                                            <span aria-hidden="true">·</span>
                                                            <span>{task.category}</span>
                                                        </>
                                                    )}
                                                    {streak > 0 && (
                                                        <>
                                                            <span aria-hidden="true">·</span>
                                                            <span className="text-amber-600 font-bold tabular-nums">
                                                                {streak}d streak
                                                            </span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })
                        )
                    ) : filteredChallenges.length === 0 ? (
                        <div className="neu-inset p-8 rounded-2xl text-center space-y-1.5">
                            <p className="text-xs font-bold text-[#1a1c35]">
                                {publicChallenges.length === 0
                                    ? 'No public challenges available'
                                    : 'No matching challenges'}
                            </p>
                            <p className="text-[11px] text-[#717699]">
                                {publicChallenges.length === 0
                                    ? 'Create a challenge on the Challenges page first, then transfer it here anytime.'
                                    : 'Try a different keyword or switch to Tasks & Habits.'}
                            </p>
                        </div>
                    ) : (
                        filteredChallenges.map((challenge) => {
                            const id = challenge.id || challenge._id || '';
                            const isSelected = selectedChallengeIds.includes(id);
                            const Icon = getCategoryIconComponent(
                                challenge.icon || challenge.category,
                                Target
                            );
                            const loggedDays = challenge.logs?.filter((l) => l.status === 'completed').length || 0;
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    onClick={() => toggleChallenge(id)}
                                    className={`w-full text-left p-3.5 rounded-2xl transition-all flex items-center justify-between gap-3 border ${
                                        isSelected
                                            ? 'neu-inset bg-purple-50/70 border-[#6D5DFC]/50'
                                            : 'neu-card bg-[#E0E5EC] border-transparent hover:border-white/80'
                                    }`}
                                >
                                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                                        <div
                                            className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all ${
                                                isSelected
                                                    ? 'bg-[#6D5DFC] text-white shadow-sm'
                                                    : 'neu-inset text-transparent'
                                            }`}
                                        >
                                            <Check className="w-3.5 h-3.5" />
                                        </div>
                                        <div className="w-9 h-9 rounded-xl neu-button flex items-center justify-center text-amber-600 shrink-0">
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs sm:text-sm font-black text-[#1a1c35] truncate">
                                                {challenge.title}
                                            </p>
                                            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#717699] truncate">
                                                <span>{challenge.category || 'Challenge'}</span>
                                                <span aria-hidden="true">·</span>
                                                <span className="tabular-nums">
                                                    {challenge.targetDays} days target
                                                </span>
                                                <span aria-hidden="true">·</span>
                                                <span className="tabular-nums">
                                                    {loggedDays} logged
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            );
                        })
                    )}
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-medium text-[#717699]">
                        Items in the Vault can be restored to public anytime.
                    </span>
                    <div className="flex items-center space-x-2.5 shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="neu-button px-4 py-2.5 rounded-xl font-bold text-xs text-[#717699] hover:text-[#1a1c35]"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleConfirm}
                            disabled={totalSelected === 0 || isSubmitting}
                            className="neu-button-primary px-5 py-2.5 rounded-xl font-bold text-xs text-white flex items-center space-x-1.5 shadow-md disabled:opacity-50"
                        >
                            <ArrowRightLeft className="w-3.5 h-3.5" />
                            <span>
                                {isSubmitting
                                    ? 'Moving...'
                                    : totalSelected > 0
                                    ? `Move ${totalSelected} to Vault`
                                    : 'Move to Vault'}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
