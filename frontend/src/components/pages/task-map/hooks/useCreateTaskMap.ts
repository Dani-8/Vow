import React from 'react';
import { TaskMap, MapAccentColor } from '../../../../types';
import { api, getToken } from '../../../../api';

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
import { generateRandom5CharId } from '../../../../utils/slugs';
