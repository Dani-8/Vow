import { formatShortDate } from '../dateHelpers.js';

interface CreatedTaskIds {
    russianTaskId: string;
    cookingTaskId: string;
}

export function buildInitialTaskMaps(
    userId: string,
    taskIds: CreatedTaskIds,
    baseDate: Date = new Date()
) {
    const { russianTaskId, cookingTaskId } = taskIds;

    return [
        {
            id: 'map-ru7k2',
            userId,
            name: 'Russian & Culinary Growth Map',
            description:
                'Combined sample map linking Learning Russian Language and Learning to Cook Something Different — showing sequential milestones and how subtasks pair together.',
            category: 'Starter Map',
            icon: 'map',
            color: 'purple',
            isPrimary: true,
            isSample: true,
            updatedAt: formatShortDate(baseDate),
            nodes: [
                // Top Lane: Learning Russian Language
                {
                    id: 'node_ru_root',
                    taskId: russianTaskId,
                    x: 40,
                    y: 70,
                },
                {
                    id: 'node_ru_1',
                    taskId: russianTaskId,
                    subTaskId: 'sub_ru_1',
                    x: 340,
                    y: 40,
                },
                {
                    id: 'node_ru_2',
                    taskId: russianTaskId,
                    subTaskId: 'sub_ru_2',
                    x: 640,
                    y: 40,
                },
                {
                    id: 'node_ru_3',
                    taskId: russianTaskId,
                    subTaskId: 'sub_ru_3',
                    x: 940,
                    y: 40,
                },
                {
                    id: 'node_ru_4',
                    taskId: russianTaskId,
                    subTaskId: 'sub_ru_4',
                    x: 640,
                    y: 210,
                },

                // Bottom Lane: Learning to Cook Something Different
                {
                    id: 'node_cook_root',
                    taskId: cookingTaskId,
                    x: 40,
                    y: 380,
                },
                {
                    id: 'node_cook_1',
                    taskId: cookingTaskId,
                    subTaskId: 'sub_cook_1',
                    x: 340,
                    y: 360,
                },
                {
                    id: 'node_cook_2',
                    taskId: cookingTaskId,
                    subTaskId: 'sub_cook_2',
                    x: 640,
                    y: 390,
                },
                {
                    id: 'node_cook_3',
                    taskId: cookingTaskId,
                    subTaskId: 'sub_cook_3',
                    x: 940,
                    y: 360,
                },
                {
                    id: 'node_cook_5',
                    taskId: cookingTaskId,
                    subTaskId: 'sub_cook_5',
                    x: 940,
                    y: 520,
                },
            ],
            connections: [
                // Russian progression
                {
                    id: 'conn_ru_1',
                    fromNodeId: 'node_ru_root',
                    toNodeId: 'node_ru_1',
                    relationship: 'Enables',
                    isCritical: true,
                },
                {
                    id: 'conn_ru_2',
                    fromNodeId: 'node_ru_1',
                    toNodeId: 'node_ru_2',
                    relationship: 'Leads To',
                    isCritical: true,
                },
                {
                    id: 'conn_ru_3',
                    fromNodeId: 'node_ru_2',
                    toNodeId: 'node_ru_3',
                    relationship: 'Enables',
                    isCritical: true,
                },
                {
                    id: 'conn_ru_4',
                    fromNodeId: 'node_ru_2',
                    toNodeId: 'node_ru_4',
                    relationship: 'Supports',
                    isCritical: false,
                },

                // Cooking progression
                {
                    id: 'conn_cook_1',
                    fromNodeId: 'node_cook_root',
                    toNodeId: 'node_cook_1',
                    relationship: 'Enables',
                    isCritical: true,
                },
                {
                    id: 'conn_cook_2',
                    fromNodeId: 'node_cook_1',
                    toNodeId: 'node_cook_2',
                    relationship: 'Leads To',
                    isCritical: false,
                },
                {
                    id: 'conn_cook_3',
                    fromNodeId: 'node_cook_2',
                    toNodeId: 'node_cook_3',
                    relationship: 'Leads To',
                    isCritical: false,
                },
                {
                    id: 'conn_cook_4',
                    fromNodeId: 'node_cook_3',
                    toNodeId: 'node_cook_5',
                    relationship: 'Supports',
                    isCritical: false,
                },

                // Cross-task habit pairing ("with this sub-task I did this as well")
                {
                    id: 'conn_pair_1',
                    fromNodeId: 'node_ru_4',
                    toNodeId: 'node_cook_2',
                    relationship: 'Supports',
                    isCritical: false,
                },
                {
                    id: 'conn_pair_2',
                    fromNodeId: 'node_ru_2',
                    toNodeId: 'node_cook_1',
                    relationship: 'Related To',
                    isCritical: false,
                },
            ],
        },
    ];
}
