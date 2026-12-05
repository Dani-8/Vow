import { TaskMap, TaskMapNode } from '../../../../../../types';

export function useCanvasAutoLayout(
  currentMap: TaskMap,
  onUpdateMap: (updatedMap: TaskMap) => void,
  onResetViewport: () => void
) {
  const handleAutoLayout = () => {
    if (!currentMap.nodes.length) return;

    const inDegree: Record<string, number> = {};
    const outgoing: Record<string, string[]> = {};

    currentMap.nodes.forEach((n) => {
      inDegree[n.id] = 0;
      outgoing[n.id] = [];
    });
