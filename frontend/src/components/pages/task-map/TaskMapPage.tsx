import React, { useState, useEffect, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Task, TaskMap, MapAccentColor } from '../../../types';
import { usePersistedViewMode } from '../../../hooks/usePersistedViewMode';
import {
  SUBTASKS_UPDATED_EVENT,
  getNodeDynamicStatusAndProgress,
} from '../../../utils/subtaskStorage';

import { EmptyTaskMapsState } from './components/main/EmptyTaskMapsState';
import {
  TaskMapControlsBar,
  TaskMapFilter,
} from './components/main/TaskMapControlsBar';
import { TaskMapCard } from './components/main/TaskMapCard';

import { CreateMapModal } from './modals/CreateMapModal';
import { EditMapModal } from './modals/EditMapModal';
import { LearnTaskMapModal } from './modals/LearnTaskMapModal';
