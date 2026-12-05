import { useState, useCallback } from 'react';

export type ViewMode = 'grid' | 'list';

export function usePersistedViewMode(
    storageKey: string,
    defaultMode: ViewMode = 'grid'
) {
    const [viewMode, setViewModeState] = useState<ViewMode>(() => {
        try {
            const saved = localStorage.getItem(storageKey);
            if (saved === 'grid' || saved === 'list') {
                return saved;
            }
        } catch {
            // Ignore storage access failures
        }
        return defaultMode;
    });

    const setViewMode = useCallback(
        (mode: ViewMode) => {
            setViewModeState(mode);
            try {
                localStorage.setItem(storageKey, mode);
            } catch {
                // Ignore storage access failures
            }
        },
        [storageKey]
    );

    return [viewMode, setViewMode] as const;
}
