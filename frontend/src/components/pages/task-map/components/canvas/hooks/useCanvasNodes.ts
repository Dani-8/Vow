import { useState, useEffect } from 'react';
import { Task, TaskMap, TaskMapNode } from '../../../../../../types';
import {
  SUBTASKS_UPDATED_EVENT,
  getSubTasksForTaskId,
  saveSubTasksForTaskId,
} from '../../../../../../utils/subtaskStorage';

export function useCanvasNodes(
  currentMap: TaskMap,
  tasks: Task[],
  onUpdateMap: (updatedMap: TaskMap) => void
) {
  const [, setSubtasksTick] = useState(0);

  useEffect(() => {
    const handleSubtaskUpdate = () => {
      setSubtasksTick((t) => t + 1);
    };
    window.addEventListener(SUBTASKS_UPDATED_EVENT, handleSubtaskUpdate);
    return () => {
      window.removeEventListener(SUBTASKS_UPDATED_EVENT, handleSubtaskUpdate);
    };
  }, []);

  const taskMapById = new Map<string, Task>();
  tasks.forEach((t) => taskMapById.set(t._id, t));

