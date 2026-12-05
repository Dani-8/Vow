import { RelationshipType, TaskMap, TaskMapConnection } from '../../../../../../types';

export function useCanvasConnections(
  currentMap: TaskMap,
  onUpdateMap: (updatedMap: TaskMap) => void
) {
  const handleAddConnection = (
    fromNodeId: string,
    toNodeId: string,
    relationship: RelationshipType,
    isCritical: boolean
  ) => {
    const newConn: TaskMapConnection = {
      id: `conn-${Date.now()}`,
      fromNodeId,
      toNodeId,
      relationship,
      isCritical,
    };
    onUpdateMap({
      ...currentMap,
      connections: [...currentMap.connections, newConn],
      updatedAt: 'Just now',
    });
  };