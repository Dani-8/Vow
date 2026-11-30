import { Task } from '../models/Task.js';
import { Challenge } from '../models/Challenge.js';
import { TaskMap } from '../models/TaskMap.js';
import { buildInitialTasks } from './tasks/initialTasks.js';
import { buildInitialChallenges } from './challenges/initialChallenges.js';
import { buildInitialTaskMaps } from './taskMaps/initialTaskMaps.js';
export { buildInitialFeedPosts } from './feed/initialFeedPosts.js';

/**
 * Seeds a clean, deletable starter workspace once when a new user registers.
 * Uses relative dates anchored to the user's signup timestamp.
 * Never re-seeds deleted items on future logins or fetches.
 */
