export type ActiveView = 'home' | 'feed' | 'feed-post' | 'visible' | 'private' | 'vault-task-detail' | 'vault-challenge-detail' | 'stats' | 'auth' | 'task-detail' | 'landing' | 'task-map' | 'task-map-canvas' | 'challenges' | 'challenge-detail';

export interface ChallengeLog {
  id: string;
  dayNumber: number;
  date: string;
  status: 'completed' | 'rest' | 'missed';
  note: string;
  timeSpent?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface SprintRetrospective {
  completedAt: string;
  summary: string;
  score?: number; // 1 to 5 rating
  keyLearnings?: string;
}

export interface ChallengeSprint {
  id: string;
  phaseNumber: number;
  title: string;
  targetDays: number;
  startDate: string;
  targetEndDate?: string;
  rule?: string;
  consequenceOfSkipping?: string;
  consequencesOfSkipping?: string[];
  status: 'active' | 'completed' | 'paused';
  logs: ChallengeLog[];
  retrospective?: SprintRetrospective;
  createdAt?: string;
  updatedAt?: string;
}

export interface Challenge {
  _id: string;
  id?: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  color: string;
  icon?: string;
  targetDays: number;
  startDate: string;
  targetEndDate: string;
  rule?: string;
  consequenceOfSkipping?: string;
  consequencesOfSkipping?: string[];
  tags: string[];
  status: 'active' | 'completed' | 'paused';
  logs: ChallengeLog[];
  sprints?: ChallengeSprint[];
  currentSprintId?: string;
  isPrivate?: boolean;
  isSample?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  username: string;
  name: string;
  email?: string;
  recoveryKey?: string;
  createdAt?: string;
  hasPinSet: boolean;
}

export interface SubTask {
  id: string;
  taskId: string;
  title: string;
  description?: string;
  dateLabel: string; // e.g. "Aug 14", "Aug 15"
  dueDate?: string; // e.g. "Aug 17, 2026"
  timeLeft?: string; // e.g. "Today", "2 days", "1h 34m"
  status: 'completed' | 'in_progress' | 'pending';
  priority?: 'High' | 'Medium' | 'Low';
  assignee?: {
    name: string;
    avatar?: string;
    email?: string;
  };
  masterStreak?: string;
  attachments?: {
    name: string;
    size: string;
    type?: string;
    url?: string;
  }[];
}

export interface TaskAttachment {
  id: string;
  name: string;
  type: 'file' | 'image' | 'link' | 'pdf' | 'doc';
  size?: string;
  url: string;
  uploadedAt: string;
  previewUrl?: string;
}

export interface TaskActivityItem {
  id: string;
  type: 'created' | 'status_change' | 'subtask_add' | 'subtask_complete' | 'attachment_add' | 'note_update' | 'comment' | 'priority_change';
  message: string;
  user?: string;
  timestamp: string;
  meta?: Record<string, any>;
}

export interface TaskStickyNote {
  id: string;
  title?: string;
  content: string;
  color: 'yellow' | 'green' | 'blue' | 'purple' | 'rose' | 'gray';
  isPinned?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TaskNote {
  content: string;
  lastSavedAt: string;
}

export interface Task {
  _id: string;
  userId: string;
  title: string;
  description?: string;
  consequenceOfSkipping?: string;
  consequencesOfSkipping?: string[];
  tags: string[];
  startTime?: string | null;
  endTime?: string | null;
  status: 'todo' | 'in_progress' | 'completed';
  priority?: 'High' | 'Medium' | 'Low';
  isPrivate: boolean;
  isHabit: boolean;
  isSample?: boolean;
  currentStreak: number;
  bestStreak: number;
  effectiveCurrentStreak?: number;
  effectiveBestStreak?: number;
  completedToday?: boolean;
  missedPreviousDays?: boolean;
  lastCompletedDate?: string | null;
  completionHistory?: string[];
  createdAt: string;
  updatedAt: string;
  subTasks?: SubTask[];
  stickyNotes?: TaskStickyNote[];
  category?: string;
  icon?: string;
}

export interface MasterStreakStats {
  masterStreak: number;
  bestMasterStreak?: number;
  activeToday: boolean;
  totalCheckIns: number;
  completedDaysSet: string[];
  totalTasks: number;
  totalHabits: number;
}

export interface AIChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export type FeedCategory = 'formula' | 'win' | 'insight' | 'discipline' | 'story';

export interface FeedPost {
  id: string;
  authorName: string;
  authorBadge?: string;
  authorAvatar?: string;
  category: FeedCategory;
  title: string;
  content: string;
  likesCount: number;
  savesCount: number;
  createdAt: string;
  isLiked?: boolean;
  isSaved?: boolean;
  tags: string[];
}

export type MapAccentColor = 'purple' | 'emerald' | 'amber' | 'sky' | 'indigo' | 'rose';

export type RelationshipType =
  | 'Depends On'
  | 'Blocks'
  | 'Supports'
  | 'Related To'
  | 'Leads To'
  | 'Enables';

export interface TaskMapConnection {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  relationship: RelationshipType;
  isCritical?: boolean;
}

export interface TaskMapNode {
  id: string;
  taskId: string;
  subTaskId?: string;
  x: number;
  y: number;
  customTitle?: string;
  customStatus?: 'todo' | 'in_progress' | 'completed';
  customProgress?: number;
}

export interface TaskMap {
  id: string;
  name: string;
  description: string;
  category?: string;
  icon?: string;
  color: MapAccentColor;
  isPrimary?: boolean;
  isSample?: boolean;
  updatedAt: string;
  nodes: TaskMapNode[];
  connections: TaskMapConnection[];
}

