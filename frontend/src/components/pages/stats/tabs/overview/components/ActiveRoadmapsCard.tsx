import React from 'react';
import { Compass, ChevronRight, Layers, CheckCircle2 } from 'lucide-react';
import { TaskMap } from '../../../../../../types';
import { getMapSlug } from '../../../../../../utils/slugs';

interface ActiveRoadmapsCardProps {
    taskMaps: TaskMap[];
    onNavigateToView?: (
        view: 'home' | 'landing' | 'visible' | 'private' | 'stats' | 'auth' | 'task-map' | 'challenges' | 'challenge-detail',
        param?: string
    ) => void;
}

export const ActiveRoadmapsCard: React.FC<ActiveRoadmapsCardProps> = ({
    taskMaps,
    onNavigateToView,
}) => {
    const primaryMaps = taskMaps.slice(0, 3);
