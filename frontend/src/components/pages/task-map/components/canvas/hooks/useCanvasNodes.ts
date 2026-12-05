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

    const handlePositionChange = (nodeId: string, newX: number, newY: number) => {
        const updatedNodes = currentMap.nodes.map((n) =>
            n.id === nodeId ? { ...n, x: newX, y: newY } : n
        );
        onUpdateMap({ ...currentMap, nodes: updatedNodes, updatedAt: 'Just now' });
    };

    const handleNodeStatusChange = (
        nodeId: string,
        newStatus: 'todo' | 'in_progress' | 'completed'
    ) => {
        const targetNode = currentMap.nodes.find((n) => n.id === nodeId);
        if (!targetNode) return;

        if (targetNode.subTaskId) {
            let matchedTaskId = targetNode.taskId;

            for (const cand of tasks) {
                const subs = getSubTasksForTaskId(cand._id, cand.subTasks);
                if (subs.some((s) => s.id === targetNode.subTaskId)) {
                    matchedTaskId = cand._id;
                    const subTaskStatus = newStatus === 'todo' ? 'pending' : newStatus;
                    const updatedSubs = subs.map((s) =>
                        s.id === targetNode.subTaskId
                            ? {
                                ...s,
                                status: subTaskStatus as any,
                                timeLeft:
                                    newStatus === 'completed'
                                        ? 'Completed'
                                        : s.timeLeft || 'In progress',
                            }
                            : s
                    );
                    saveSubTasksForTaskId(cand._id, updatedSubs);
                    break;
                }
            }

            if (matchedTaskId) {
                const liveSubs = getSubTasksForTaskId(matchedTaskId);
                const subTaskStatus = newStatus === 'todo' ? 'pending' : newStatus;
                const updatedSubs = liveSubs.map((s) =>
                    s.id === targetNode.subTaskId
                        ? {
                            ...s,
                            status: subTaskStatus as any,
                            timeLeft:
                                newStatus === 'completed'
                                    ? 'Completed'
                                    : s.timeLeft || 'In progress',
                        }
                        : s
                );
                saveSubTasksForTaskId(matchedTaskId, updatedSubs);
            }
        }

        const progressVal =
            newStatus === 'completed' ? 100 : newStatus === 'in_progress' ? 50 : 0;
        const updatedNodes = currentMap.nodes.map((n) =>
            n.id === nodeId
                ? {
                    ...n,
                    customStatus: newStatus,
                    customProgress: progressVal,
                }
                : n
        );

        onUpdateMap({
            ...currentMap,
            nodes: updatedNodes,
            updatedAt: 'Just now',
        });
        setSubtasksTick((t) => t + 1);
    };

    const handleDeleteNode = (nodeId: string) => {
        const updatedNodes = currentMap.nodes.filter((n) => n.id !== nodeId);
        const updatedConnections = currentMap.connections.filter(
            (c) => c.fromNodeId !== nodeId && c.toNodeId !== nodeId
        );
        onUpdateMap({
            ...currentMap,
            nodes: updatedNodes,
            connections: updatedConnections,
            updatedAt: 'Just now',
        });
    };

    const handleImportTasks = (
        selectedItems: { taskId: string; subTaskId?: string }[]
    ) => {
        const existingIds = new Set(currentMap.nodes.map((n) => n.id));
        const newNodes: TaskMapNode[] = [...currentMap.nodes];

        const startX = 200 + (currentMap.nodes.length % 3) * 280;
        const startY = 150 + Math.floor(currentMap.nodes.length / 3) * 180;

        selectedItems.forEach((item, index) => {
            const nodeKey = item.subTaskId
                ? `node-sub-${item.subTaskId}`
                : `node-${item.taskId}`;
            if (existingIds.has(nodeKey)) return;

            const mainTask = taskMapById.get(item.taskId);
            const subTask = item.subTaskId
                ? mainTask?.subTasks?.find((s) => s.id === item.subTaskId)
                : undefined;

            newNodes.push({
                id: nodeKey,
                taskId: item.taskId,
                subTaskId: item.subTaskId,
                x: startX + (index % 3) * 300,
                y: startY + Math.floor(index / 3) * 200,
                customTitle: subTask?.title || mainTask?.title || 'Imported Goal',
                customStatus: (subTask?.status as any) || mainTask?.status || 'todo',
                customProgress: mainTask?.status === 'completed' ? 100 : 50,
            });
        });

        onUpdateMap({ ...currentMap, nodes: newNodes, updatedAt: 'Just now' });
    };

    return {
        taskMapById,
        handlePositionChange,
        handleNodeStatusChange,
        handleDeleteNode,
        handleImportTasks,
    };
}
