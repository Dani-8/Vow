import React from 'react';
import { useTaskData } from './hooks/useTaskData';
import { useModalState } from './hooks/useModalState';
import { useChallenges } from './hooks/useChallenges';
import { useFetchTaskMaps } from './components/pages/task-map/hooks/useFetchTaskMaps';
import { useTaskMapRouting } from './components/pages/task-map/hooks/useTaskMapRouting';
import { useCreateTaskMap } from './components/pages/task-map/hooks/useCreateTaskMap';
import { useUpdateTaskMap } from './components/pages/task-map/hooks/useUpdateTaskMap';
import { useDeleteTaskMap } from './components/pages/task-map/hooks/useDeleteTaskMap';

import { LandingPage } from './components/pages/landing/LandingPage';
import { AuthPage } from './components/pages/auth/AuthPage';
