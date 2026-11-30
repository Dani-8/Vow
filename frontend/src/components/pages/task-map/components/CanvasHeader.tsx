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
        c