import { useState, useEffect } from 'react';
import { Task, TaskMap, TaskMapNode } from '../../../../../../types';
import {
  SUBTASKS_UPDATED_EVENT,
  getSubTasksForTaskId,
  saveSubTasksForTaskId,
} from '../../../../../../utils/subtaskStorage';

export function useCanvasNodes(
  currentMap: TaskMap,
