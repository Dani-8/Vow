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
  challenges: Challenge[];
  selectedChallenge: Challenge | null;
  setSelectedChallenge: (challenge: Challenge | null) => void;
  onCreateChallenge: (data: Partial<Challenge>) => Promise<void>;
  onUpdateChallenge: (id: string, updates: Partial<Challenge>) => Promise<void>;
  onDeleteChallenge: (id: string) => Promise<void>;
  onLogChallengeDay: (
    id: string,
    logData: {
      dayNumber: number;
      date?: string;
      status?: 'completed' | 'rest' | 'missed';
      note?: string;
      timeSpent?: string;
    }
  ) => Promise<void>;
  onDeleteChallengeLog: (challengeId: string, logId: string) => Promise<void>;
  onStartNextSprint?: (
    challengeId: string,
    sprintData: {
      title: string;
      targetDays: number;
      startDate: string;
      targetEndDate?: string;
      rule?: string;
    }
  ) => Promise<void>;
  onCompleteSprint?: (
    challengeId: string,
    sprintId: string,
    retrospective: {
      completedAt: string;
      summary: string;
      score?: number;
      keyLearnings?: string;
    },
    markChallengeCompleted?: boolean
  ) => Promise<void>;
  onUpdateSprintRule?: (challengeId: string, sprintId: string, rule: string) => Promise<void>;
  taskMaps: TaskMap[];
  activeTaskMap: TaskMap | null;
  onOpenTaskMap: (mapId: string) => void;
  onBackToTaskMaps: () => void;
  onCreateTaskMap: (
    name: string,
    description?: string,
    color?: MapAccentColor,
    category?: string,
    icon?: string
  ) => void;
  onUpdateTaskMap: (updatedMap: TaskMap) => void;
  onDeleteTaskMap: (mapId: string) => void;
}

export const AppRouter: React.FC<AppRouterProps> = ({
  activeView,
  location,
  user,
  tasks,
  privateTasks,
  filteredTasks,
  stats,
  isPrivateUnlocked,
  selectedTaskForDetail,
  setSelectedTaskForDetail,
  searchQuery,
  setSearchQuery,
  filter,
  setFilter,
  navigate,
  navigateToView,
  setIsPrivateUnlocked,
  onCheckInToday,
  onToggleComplete,
  onTogglePrivate,
  onEditTask,
  onDeleteTask,
  onOpenAIAssist,
  onOpenCreateModal,
  onOpenPinModal,
  challenges,
  selectedChallenge,
  setSelectedChallenge,
  onCreateChallenge,
  onUpdateChallenge,
  onDeleteChallenge,
  onLogChallengeDay,
  onDeleteChallengeLog,
  onStartNextSprint,
  onCompleteSprint,
  onUpdateSprintRule,
  taskMaps,
  activeTaskMap,
  onOpenTaskMap,
  onBackToTaskMaps,
  onCreateTaskMap,
  onUpdateTaskMap,
  onDeleteTaskMap,
}) => {
  if (activeView === 'task-detail') {
    const activeTaskParam = decodeURIComponent(location.pathname.replace('/app/task/', ''));

    const allTasks = [...tasks, ...privateTasks];
    const currentTask =
      findTaskBySlugParam(allTasks, activeTaskParam) ||
      selectedTaskForDetail ||
      allTasks[0] || {
        _id: 'default',
        userId: user?.id || 'demo',
        title: 'Draft Q3 Personal Growth Blueprint',
        description:
          'Outline key milestones for skill acquisition and daily habit consistency for Q3.',
        tags: ['GROWTH', 'STRATEGY'],
        status: 'in_progress',
        priority: 'High',
        isPrivate: false,
        isHabit: false,
        currentStreak: 4,
        bestStreak: 12,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

    return (
      <TaskDetailPage
        task={currentTask}
        onBack={() => {
          if (selectedTaskForDetail?.isPrivate || currentTask.isPrivate) {
            navigate('/app/vault');
          } else {
            navigate('/app/tasks');
          }
        }}
        onToggleComplete={onToggleComplete}
        onTogglePrivate={onTogglePrivate}
        onEditTask={onEditTask}
        onDeleteTask={(t) => {
          onDeleteTask(t);
          if (t.isPrivate) {
            navigate('/app/vault');
          } else {
            navigate('/app/tasks');
          }
        }}
      />
    );
  }

  if (activeView === 'home') {
    return (
      <HomeView
        tasks={tasks}
        stats={stats}
        onToggleComplete={onToggleComplete}
        onCheckInToday={onCheckInToday}
        onOpenCreateModal={onOpenCreateModal}
        onOpenAIAssist={onOpenAIAssist}
        onViewTaskDetail={(t) => {
          setSelectedTaskForDetail(t);
          navigate(`/app/task/${getTaskSlug(t)}`);
        }}
      />
    );
  }

  if (activeView === 'feed') {
    return (
      <FeedPage
        currentUser={user}
        onNavigateToView={navigateToView}
        onViewPostPage={(post) => navigateToView('feed-post', post.id)}
      />
    );
  }

  if (activeView === 'feed-post' || location.pathname.startsWith('/app/feed/')) {
    const postIdParam = decodeURIComponent(location.pathname.replace('/app/feed/', ''));
    return (
      <FeedPostPageWrapper
        postId={postIdParam}
        onBack={() => navigateToView('feed')}
        onNavigateToView={navigateToView}
      />
    );
  }

  if (activeView === 'stats') {
    return (
      <StatsView
        stats={stats}
        tasks={tasks}
        privateTasks={privateTasks}
        challenges={challenges}
        onNavigateToView={navigateToView}
      />
    );
  }

  if (activeView === 'task-map-canvas' && activeTaskMap) {
    return (
      <TaskMapCanvasPage
        currentMap={activeTaskMap}
        maps={taskMaps}
        tasks={[...tasks, ...privateTasks]}
        onSelectMap={onOpenTaskMap}
        onBackToMaps={onBackToTaskMaps}
        onCreateMap={onCreateTaskMap}
        onUpdateMap={onUpdateTaskMap}
      />
    );
  }

  if (activeView === 'task-map' || activeView === 'task-map-canvas') {
    return (
      <TaskMapPage
        maps={taskMaps}
        tasks={[...tasks, ...privateTasks]}
        onOpenMap={onOpenTaskMap}
        onCreateMap={onCreateTaskMap}
        onUpdateMap={onUpdateTaskMap}
        onDeleteMap={onDeleteTaskMap}
      />
    );
  }

  if (activeView === 'challenge-detail' || (selectedChallenge && activeView === 'challenges' && location.pathname.startsWith('/app/challenges/'))) {
    const challengeParam = decodeURIComponent(location.pathname.replace('/app/challenges/', ''));
    const currentChallenge =
      findChallengeBySlugParam(challenges, challengeParam) ||
      selectedChallenge ||
      challenges[0];

    if (currentChallenge) {
      return (
        <ChallengeDetailPage
          challenge={currentChallenge}
          onBack={() => {
            setSelectedChallenge(null);
            navigateToView('challenges');
          }}
          onUpdateChallenge={onUpdateChallenge}
          onDeleteChallenge={onDeleteChallenge}
          onLogDay={onLogChallengeDay}
          onDeleteLog={onDeleteChallengeLog}
          onStartNextSprint={onStartNextSprint}
          onCompleteSprint={onCompleteSprint}
          onUpdateSprintRule={onUpdateSprintRule}
        />
      );
    }
  }

  if (activeView === 'challenges') {
    return (
      <ChallengesPage
        challenges={challenges}
        onSelectChallenge={(ch) => {
          setSelectedChallenge(ch);
          navigateToView('challenge-detail', getChallengeSlug(ch));
        }}
        onCreateChallenge={onCreateChallenge}
        onUpdateChallenge={onUpdateChallenge}
        onDeleteChallenge={onDeleteChallenge}
      />
    );
  }

  return (
    <TasksPage
      tasks={filteredTasks}
      allTasks={activeView === 'private' ? privateTasks : tasks}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      activeFilter={filter}
      onFilterChange={setFilter}
      onToggleComplete={onToggleComplete}
      onTogglePrivate={(t) => onTogglePrivate(t)}
      onOpenAIAssist={onOpenAIAssist}
      onEditTask={onEditTask}
      onDeleteTask={onDeleteTask}
      onViewDetails={(t) => {
        setSelectedTaskForDetail(t);
        navigate(`/app/task/${getTaskSlug(t)}`);
      }}
      onCreateNewGoal={onOpenCreateModal}
      isVaultView={activeView === 'private'}
      isVaultUnlocked={isPrivateUnlocked}
      onOpenPinModal={onOpenPinModal}
      onLockVault={() => {
        clearStoredPin();
        setIsPrivateUnlocked(false);
        navigateToView('visible');
      }}
    />
  );
}

// Clean internal wrapper connecting FeedPostPage with useFeedData
function FeedPostPageWrapper({
  postId,
  onBack,
  onNavigateToView,
}: {
  postId: string;
  onBack: () => void;
  onNavigateToView: (view: any, param?: string) => void;
}) {
  const {
    posts,
    savedIds,
    likedIds,
    copiedId,
    handleToggleLike,
    handleToggleSave,
    handleShare,
  } = useFeedData();

  const currentPost = posts.find((p) => p.id === postId) || null;

  return (
    <FeedPostPage
      post={currentPost}
      postId={postId}
      allPosts={posts}
      onBack={onBack}
      isLiked={currentPost ? likedIds.includes(currentPost.id) : false}
      isSaved={currentPost ? savedIds.includes(currentPost.id) : false}
      isCopied={currentPost ? copiedId === currentPost.id : false}
      onToggleLike={handleToggleLike}
      onToggleSave={handleToggleSave}
      onShare={handleShare}
      onSelectPost={(p) => onNavigateToView('feed-post', p.id)}
    />
  );
};
