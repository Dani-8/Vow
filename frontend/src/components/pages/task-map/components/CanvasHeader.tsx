import React from 'react';
import {
    ArrowLeft,
    Search,
    Plus,
    ChevronDown,
    AlertTriangle,
    GitFork,
    Briefcase,
    Wand2,
    Network,
} from 'lucide-react';
import { TaskMap } from '../types';
import { Task } from '../../../../types';
import { getNodeDynamicStatusAndProgress } from '../../../../utils/subtaskStorage';
import { getCategoryIconComponent } from '../../../common/categoryIcons';

interface CanvasHeaderProps {
    currentMap: TaskMap;
    maps: TaskMap[];
    tasks?: Task[];
    onSelectMap: (mapId: string) => void;
    onBackToMaps: () => void;
    onAutoLayout?: () => void;
    onOpenAddTasksModal: () => void;
    onCreateNewMap?: () => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
}

export const CanvasHeader: React.FC<CanvasHeaderProps> = ({
    currentMap,
    maps,
    tasks = [],
    onSelectMap,
    onBackToMaps,
    onAutoLayout,
    onOpenAddTasksModal,
    searchQuery,
    onSearchChange,
}) => {
    const taskCount = currentMap.nodes.length;
    const connectionCount = currentMap.connections.length;
    const criticalCount = currentMap.connections.filter((c) => c.isCritical).length;

    // Calculate overall map progress based on node completions
    let completedNodes = 0;
    currentMap.nodes.forEach((n) => {
        const dynamic = getNodeDynamicStatusAndProgress(n, tasks);
        if (dynamic.status === 'completed' || dynamic.progress >= 100) {
            completedNodes += 1;
        }
    });

    const overallProgress = taskCount > 0 ? Math.round((completedNodes / taskCount) * 100) : 0;

    return (
        <div className="w-full flex flex-col gap-3 pb-4 border-b border-white/60">
            {/* Top Title & Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-3 min-w-0">
                    <button
                        onClick={onBackToMaps}
                        className="neu-button px-3.5 py-2 rounded-2xl text-xs font-extrabold text-[#717699] hover:text-[#1a1c35] flex items-center space-x-2 backdrop-blur-md bg-white/40 shrink-0"
                        title="Back to Task Maps Overview"
                    >
         