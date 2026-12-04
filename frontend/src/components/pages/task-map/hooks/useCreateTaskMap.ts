import React from 'react';
import { TaskMap, MapAccentColor } from '../../../../types';
import { api, getToken } from '../../../../api';

export function useCreateTaskMap(
  setMaps: React.Dispatch<React.SetStateAction<TaskMap[]>>,
  navigateToMap: (map: TaskMap) => void
) {
import { generateRandom5CharId } from '../../../../utils/slugs';
