import { useState, useMemo } from 'react';
import { Task, Challenge } from '../../../../types';
import { api } from '../../../../api';
import { usePersistedViewMode } from '../../../../hooks/usePersistedViewMode';

export type VaultFilter = 'all' | 'tasks' | 'challenges';

interface UseVaultItemsParams {
    privateTasks: Task[];
    privateChallenges: Challenge[];
    onRefreshTasks: () => Promise<void>;
    onRefreshChallenges: () => Promise<void>;
}

export function useVaultItems({
    privateTasks,
    privateChallenges,
    onRefreshTasks,
    onRefreshChallenges,
}: UseVaultItemsParams) {
    const [activeFilter, setActiveFilter] = useState<VaultFilter>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = usePersistedViewMode('vow_view_mode_vault', 'grid');
    const [isTransferring, setIsTransferring] = useState(false);

    const counts = useMemo(
        () => ({
            all: privateTasks.length + privateChallenges.length,
            tasks: privateTasks.length,
            challenges: privateChallenges.length,
        }),
        [privateTasks.length, privateChallenges.length]
    );

    const filteredTasks = useMemo(() => {
        if (activeFilter === 'challenges') return [];
        const q = searchQuery.trim().toLowerCase();
        if (!q) return privateTasks;
        return privateTasks.filter(
            (t) =>
                t.title.toLowerCase().includes(q) ||
                (t.description && t.description.toLowerCase().includes(q)) ||
                (t.tags && t.tags.some((tag) => tag.toLowerCase().includes(q)))
        );
    }, [privateTasks, activeFilter, searchQuery]);

    const filteredChallenges = useMemo(() => {
        if (activeFilter === 'tasks') return [];
        const q = searchQuery.trim().toLowerCase();
        if (!q) return privateChallenges;
        return privateChallenges.filter(
            (c) =>
                c.title.toLowerCase().includes(q) ||
                (c.description && c.description.toLowerCase().includes(q)) ||
                (c.category && c.category.toLowerCase().includes(q)) ||
                (c.tags && c.tags.some((tag) => tag.toLowerCase().includes(q)))
        );
    }, [privateChallenges, activeFilter, searchQuery]);

    const transferItemsToVault = async (taskIds: string[], challengeIds: string[]) => {
        if (taskIds.length === 0 && challengeIds.length === 0) return;
        setIsTransferring(true);
        try {
            await Promise.all([
                ...taskIds.map((id) => api.toggleTaskPrivate(id)),
                ...challengeIds.map((id) => api.toggleChallengePrivate(id)),
            ]);
            await Promise.all([
                taskIds.length > 0 ? onRefreshTasks() : Promise.resolve(),
                challengeIds.length > 0 ? onRefreshChallenges() : Promise.resolve(),
            ]);
        } finally {
            setIsTransferring(false);
        }
    };

    return {
        activeFilter,
        setActiveFilter,
        searchQuery,
        viewMode,
        setViewMode,
        counts,
        filteredTasks,
        filteredChallenges,
        totalVaultCount: counts.all,
        isTransferring,
        transferItemsToVault,
    };
}
        setSearchQuery,
