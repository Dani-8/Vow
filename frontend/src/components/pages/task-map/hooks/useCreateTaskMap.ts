import React from 'react';
import { TaskMap, MapAccentColor } from '../../../../types';
import { api, getToken } from '../../../../api';
import { generateRandom5CharId } from '../../../../utils/slugs';

export function useCreateTaskMap(
    setMaps: React.Dispatch<React.SetStateAction<TaskMap[]>>,
    navigateToMap: (map: TaskMap) => void
) {
    const createMap = (
        name: string,
        description?: string,
        color: MapAccentColor = 'sky',
        category?: string,
        icon?: string
    ) => {
        const shortId = generateRandom5CharId();
        const newMap: TaskMap = {
            id: `map-${shortId}`,
            name,
            description,
            category: category?.trim() || undefined,
            icon: icon || undefined,
            color,
            updatedAt: 'Just now',
            nodes: [],
            connections: [],
        };

        setMaps((prev) => [newMap, ...prev]);
        navigateToMap(newMap);

        if (getToken()) {
            api
                .createTaskMap(newMap)
                .catch((err) => console.warn('Failed to persist new map to cloud:', err));
        }
    };

    return { createMap };
}
