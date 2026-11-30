import { Task, SubTask } from '../../../types';

export type MapAccentColor = 'purple' | 'emerald' | 'amber' | 'sky' | 'indigo' | 'rose';

export type RelationshipType =
    | 'Depends On'
    | 'Blocks'
    | 'Supports'
    | 'Related To'
    | 'Leads To'
    | 'Enables';

export interface TaskMapConnection {
    id: string;
    fromNodeId: string;
    toNodeId: string;
    relationship: RelationshipType;
    isCritical?: boolean;
}