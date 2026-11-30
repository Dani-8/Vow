import React from 'react';
import {
    Calendar,
    ChevronRight,
    MoreVertical,
    Edit3,
    Trash2,
    Coffee,
    Flame,
    Target,
} from 'lucide-react';
import { Challenge } from '../../../../../types';
import { getCategoryIconComponent } from '../../../../common/categoryIcons';

interface ChallengeCardProps {
    challenge: Challenge;
    onSelect: (challenge: Challenge) => void;
    onEdit: (challenge: Challenge) => void;
    onTogglePause: (challenge: Challenge) => void;
    onDelete: (challenge: Challenge) => void;
    isMenuOpen: boolean;
    onToggleMenu: (id: string) => void;
}

