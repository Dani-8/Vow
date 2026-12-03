import { Challenge, Task, TaskMap } from '../types';

export const slugifyText = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
