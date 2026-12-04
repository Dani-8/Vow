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
