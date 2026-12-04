import React, { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';
import { Task, TaskMap, MapAccentColor } from '../../../types';
import {
  SUBTASKS_UPDATED_EVENT,
  getNodeDynamicStatusAndProgress,
} from '../../../utils/subtaskStorage';

import { EmptyTaskMapsState } from './components/main/EmptyTaskMapsState';
import { TaskMapStatsBar } from './components/main/TaskMapStatsBar';
import { TaskMapControlsBar } from './components/main/TaskMapControlsBar';
import { TaskMapCard } from './components/main/TaskMapCard';

import { CreateMapModal } from './modals/CreateMapModal';
import { EditMapModal } from './modals/EditMapModal';
import { LearnTaskMapModal } from './modals/LearnTaskMapModal';