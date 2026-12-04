import React from 'react';
import { Location, NavigateFunction } from 'react-router-dom';
import { Unlock } from 'lucide-react';
import { clearStoredPin } from '../../../api';
import { Task, User, MasterStreakStats, ActiveView, Challenge, TaskMap, MapAccentColor } from '../../../types';

import {
  getTaskSlug,
  findTaskBySlugParam,
  getChallengeSlug,
  findChallengeBySlugParam,
} from '../../../utils/slugs';

import { TaskDetailPage } from '../tasks/TaskDetailPage';
import { TasksPage } from '../tasks/TasksPage';
import { StatsView } from '../stats/StatsView';
import { HomeView } from '../home/HomeView';
import { TaskMapPage } from '../task-map/TaskMapPage';
import { TaskMapCanvasPage } from '../task-map/TaskMapCanvasPage';
import { ChallengesPage } from '../challenges/ChallengesPage';
import { ChallengeDetailPage } from '../challenges/ChallengeDetailPage';
