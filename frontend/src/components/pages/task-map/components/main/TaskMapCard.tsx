import React from 'react';
import {
    Network,
    GitFork,
    AlertTriangle,
    MoreVertical,
    Briefcase,
    Clock,
    Edit3,
    Trash2,
    Star,
} from 'lucide-react';
import { TaskMap } from '../../../../../types';
import { getCategoryIconComponent } from '../../../../common/categoryIcons';

interface TaskMapCardProps {
    map: TaskMap;
    progress: number;
    viewMode: 'grid' | 'list';
    isMenuOpen: boolean;
    onToggleMenu: () => void;
    onCloseMenu: () => void;
    onOpenMap: (mapId: string) => void;
    onEditMap: (map: TaskMap) => void;
    onUpdateMap?: (updatedMap: TaskMap) => void;
    onDeleteMap?: (mapId: string) => void;
}