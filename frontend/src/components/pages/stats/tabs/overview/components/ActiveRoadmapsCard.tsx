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

    return (
        <div className="neu-card p-6 rounded-3xl space-y-4 border border-white/60 flex flex-col justify-between">
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
