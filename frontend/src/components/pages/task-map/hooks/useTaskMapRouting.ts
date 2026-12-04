import React, { useRef } from 'react';
import { TaskMap } from '../../../../types';
import { api, getToken } from '../../../../api';

export function useUpdateTaskMap(
    setMaps: React.Dispatch<React.SetStateAction<TaskMap[]>>
) {
    const saveTimeoutRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

    const updateMap = (updatedMap: TaskMap) => {
        setMaps((prev) => prev.map((m) => (m.id === updatedMap.id ? updatedMap : m)));

        if (getToken()) {
            if (saveTimeoutRef.current[updatedMap.id]) {
                clearTimeout(saveTimeoutRef.current[updatedMap.id]);
            }
            saveTimeoutRef.current[updatedMap.id] = setTimeout(() => {
                api.updateTaskMap(updatedMap.id, updatedMap).catch((err) => {
                    console.warn('Failed to update task map in cloud:', err);
                });
            }, 500);
        }
    };

    return { updateMap };
}
