import React, { useRef } from 'react';
import { TaskMap } from '../../../../types';
import { api, getToken } from '../../../../api';

export function useUpdateTaskMap(
  setMaps: React.Dispatch<React.SetStateAction<TaskMap[]>>
) {