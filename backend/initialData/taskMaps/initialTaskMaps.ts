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
