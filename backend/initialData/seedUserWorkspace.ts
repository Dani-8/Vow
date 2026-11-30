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
export async function seedInitialWorkspaceForUser(userId: string): Promise<void> {
    if (!userId) return;

    try {
        const cleanUserId = String(userId);
        const now = new Date();

        // Guard against duplicate seeding if the user already has items
        const [existingTasks, existingChallenges, existingMaps] = await Promise.all([
            Task.find({ userId: cleanUserId }),
            Challenge.find({ userId: cleanUserId }),
            TaskMap.find({ userId: cleanUserId }),
        ]);

        let russianTaskId = '';
        let cookingTaskId = '';

        // 1. Seed Tasks & Habits (and capture actual generated IDs for the Task Map)
        if (existingTasks.length === 0) {
            const taskPayloads = buildInitialTasks(cleanUserId, now);
            for (const payload of taskPayloads) {
                const createdTask = await Task.create(payload);
                const actualId = createdTask._id;

                // Ensure subtask.taskId matches actual created task ID
                if (Array.isArray(createdTask.subTasks) && createdTask.subTasks.length > 0) {
                    createdTask.subTasks = createdTask.subTasks.map((st: any) => ({
                        ...st,
                        taskId: actualId,
                    }));
                    await createdTask.save();
                }

                if (payload.title.toLowerCase().includes('russian')) {
                    russianTaskId = actualId;
                } else {
                    cookingTaskId = actualId;
                }
            }
        } else {
            const ru = existingTasks.find((t) => t.title.toLowerCase().includes('russian'));
            const ck = existingTasks.find((t) => t.title.toLowerCase().includes('cook'));
            russianTaskId = ru?._id || existingTasks[0]._id;
            cookingTaskId = ck?._id || existingTasks[Math.min(1, existingTasks.length - 1)]._id;
        }

        // 2. Seed Challenges
        if (existingChallenges.length === 0) {
            const challengePayloads = buildInitialChallenges(cleanUserId, now);
            for (const chPayload of challengePayloads) {
                await Challenge.create(chPayload);
            }
        }

        // 3. Seed Task Map connecting both Tasks and their sub-tasks
        if (existingMaps.length === 0 && russianTaskId && cookingTaskId) {
            const mapPayloads = buildInitialTaskMaps(cleanUserId, {
                russianTaskId,
                cookingTaskId,
            }, now);
            for (const mapPayload of mapPayloads) {
                await TaskMap.create(mapPayload);
            }
        }
    } catch (err) {
        console.error('Failed to seed initial workspace for user:', userId, err);
    }
}
