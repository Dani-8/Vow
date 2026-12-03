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
