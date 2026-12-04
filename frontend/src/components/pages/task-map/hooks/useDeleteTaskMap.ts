import React from 'react';
import { TaskMap } from '../../../../types';
import { api, getToken } from '../../../../api';

export function useDeleteTaskMap(
  setMaps: React.Dispatch<React.SetStateAction<TaskMap[]>>,
  activeMap: TaskMap | null,
  navigateToMapsList: () => void
) {
  const deleteMap = (mapId: string) => {
    setMaps((prev) => prev.filter((m) => m.id !== mapId));
    if (activeMap && activeMap.id === mapId) {
      navigateToMapsList();
    }

