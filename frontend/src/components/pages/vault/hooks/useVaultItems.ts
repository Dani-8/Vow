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
