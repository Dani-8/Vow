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

        currentMap.connections.forEach((conn) => {
            if (inDegree[conn.toNodeId] !== undefined) {
                inDegree[conn.toNodeId] += 1;
            }
            if (outgoing[conn.fromNodeId]) {
                outgoing[conn.fromNodeId].push(conn.toNodeId);
            }
        });

        const nodeRanks: Record<string, number> = {};
        const queue: string[] = [];

        currentMap.nodes.forEach((n) => {
            if (inDegree[n.id] === 0) {
                nodeRanks[n.id] = 0;
                queue.push(n.id);
            }
        });

        let safetyCounter = 0;
        while (queue.length > 0 && safetyCounter < currentMap.nodes.length * 4) {
            safetyCounter += 1;
            const curr = queue.shift()!;
            const currRank = nodeRanks[curr] ?? 0;

            outgoing[curr]?.forEach((neighbor) => {
                const nextRank = Math.max(nodeRanks[neighbor] ?? 0, currRank + 1);
                nodeRanks[neighbor] = nextRank;
                if (inDegree[neighbor] !== undefined) {
                    inDegree[neighbor] -= 1;
                }
                if (!queue.includes(neighbor)) {
                    queue.push(neighbor);
                }
            });
        }

        currentMap.nodes.forEach((n) => {
            if (nodeRanks[n.id] === undefined) {
                nodeRanks[n.id] = 0;
            }
        });

        const rankBuckets: Record<number, TaskMapNode[]> = {};
        currentMap.nodes.forEach((n) => {
            const r = nodeRanks[n.id];
            if (!rankBuckets[r]) rankBuckets[r] = [];
            rankBuckets[r].push(n);
        });

        const START_X = 80;
        const START_Y = 80;
        const COL_GAP = 340;
        const ROW_GAP = 190;

        const updatedNodes = currentMap.nodes.map((node) => {
            const rank = nodeRanks[node.id] ?? 0;
            const bucket = rankBuckets[rank] || [node];
            const indexInBucket = bucket.findIndex((item) => item.id === node.id);

            return {
                ...node,
                x: START_X + rank * COL_GAP,
                y: START_Y + (indexInBucket >= 0 ? indexInBucket : 0) * ROW_GAP,
            };
        });

        onUpdateMap({
            ...currentMap,
            nodes: updatedNodes,
            updatedAt: 'Just now',
        });

        onResetViewport();
    };

    return { handleAutoLayout };
}
