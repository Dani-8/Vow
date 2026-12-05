import { TaskMap, TaskMapNode } from '../../../../../../types';

export function useCanvasAutoLayout(
  currentMap: TaskMap,
  onUpdateMap: (updatedMap: TaskMap) => void,
  onResetViewport: () => void
) {