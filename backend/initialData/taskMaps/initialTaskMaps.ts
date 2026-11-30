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
