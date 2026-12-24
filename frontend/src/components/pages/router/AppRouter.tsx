import React from 'react';
import { Location, NavigateFunction } from 'react-router-dom';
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
import { VaultPage } from '../vault/VaultPage';
import { StatsView } from '../stats/StatsView';
import { HomeView } from '../home/HomeView';
import { TaskMapPage } from '../task-map/TaskMapPage';
import { TaskMapCanvasPage } from '../task-map/TaskMapCanvasPage';
import { ChallengesPage } from '../challenges/ChallengesPage';
import { FeedPage } from '../feed/FeedPage';
import { FeedPostPage } from '../feed/FeedPostPage';
import { useFeedData } from '../feed/components/main/hooks/useFeedData';

import { FilterCategory } from '../tasks/components/main/TaskControlsBar';

interface AppRouterProps {
  activeView: ActiveView;
  location: Location;
  user: User | null;
  tasks: Task[];
  privateTasks: Task[];
  filteredTasks: Task[];
  stats: MasterStreakStats | null;
  isPrivateUnlocked: boolean;
  selectedTaskForDetail: Task | null;
  setSelectedTaskForDetail: (task: Task | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filter: FilterCategory;
  setFilter: (filter: FilterCategory) => void;
  navigate: NavigateFunction;
  navigateToView: (view: 'home' | 'landing' | 'visible' | 'private' | 'stats' | 'auth' | 'task-map' | 'challenges' | 'challenge-detail', param?: string) => void;
  setIsPrivateUnlocked: (unlocked: boolean) => void;
  onCheckInToday: () => void;
  onToggleComplete: (task: Task) => void;
  onTogglePrivate: (task: Task) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (task: Task) => void;
  onOpenAIAssist: (task?: Task) => void;
  onOpenCreateModal: () => void;
  onOpenPinModal: () => void;
  onRefreshTasks: () => Promise<void>;
  onRefreshChallenges: () => Promise<void>;
  onClearPrivateVault: () => void;
  challenges: Challenge[];
  privateChallenges: Challenge[];
