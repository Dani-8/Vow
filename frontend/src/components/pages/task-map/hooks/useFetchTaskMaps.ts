import { useState, useEffect, useCallback } from 'react';
import { TaskMap, User } from '../../../../types';
import { api, getToken } from '../../../../api';
import { normalizeTaskMaps } from '../../../../utils/slugs';

export function useFetchTaskMaps(user: User | null) {
    const [maps, setMaps] = useState<TaskMap[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchTaskMaps = useCallback(async () => {
        const token = getToken();
        if (!user && !token) {
            setMaps([]);
            return;
        }

        try {
            setLoading(true);
            const res = await api.getTaskMaps();
            if (res.maps && Array.isArray(res.maps) && res.maps.length > 0) {
                setMaps(normalizeTaskMaps(res.maps));
            } else {
                setMaps([]);
            }
        } catch (err) {
            console.warn('Could not fetch task maps from backend:', err);
            setMaps([]);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchTaskMaps();
    }, [fetchTaskMaps]);

    return { maps, setMaps, loading, fetchTaskMaps };
}
