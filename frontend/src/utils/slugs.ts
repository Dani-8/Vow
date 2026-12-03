import { Challenge, Task, TaskMap } from '../types';

export const slugifyText = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// -------------------- Tasks --------------------

export const getTaskSlug = (task: Task): string => {
  const shortId = task._id ? task._id.replace(/^task_/, '').slice(-5) : '';
  if (!task.title) return task._id;
  const slug = slugifyText(task.title);
  return slug ? (shortId ? `${slug}-${shortId}` : slug) : task._id;
};

export const findTaskBySlugParam = (tasks: Task[], param: string): Task | undefined => {
  const paramLower = param.toLowerCase();
  return tasks.find(
    (t) =>
      t._id === param ||
      getTaskSlug(t).toLowerCase() === paramLower ||
      t.title.toLowerCase() === paramLower ||
      slugifyText(t.title) === paramLower
  );
};

// -------------------- Challenges --------------------

export const getChallengeSlug = (challenge: Challenge): string => {
  const rawId = challenge.id || challenge._id || '';
  const shortId = rawId.replace(/^challenge_/, '').slice(-5);
  if (!challenge.title) return rawId;
  const slug = slugifyText(challenge.title);
  return slug ? (shortId ? `${slug}-${shortId}` : slug) : rawId;
};

export const findChallengeBySlugParam = (
  challenges: Challenge[],
  param: string
): Challenge | undefined => {
  const paramLower = param.toLowerCase();
  return challenges.find((c) => {
    const rawId = (c.id || c._id || '').toLowerCase();
    return (
