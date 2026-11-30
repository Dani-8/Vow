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