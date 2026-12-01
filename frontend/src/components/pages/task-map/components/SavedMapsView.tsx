import React, { useState, useEffect, useRef } from 'react';
import {
    Network,
    CheckSquare,
    GitFork,
    AlertTriangle,
    Plus,
    LayoutGrid,
    List,
    MoreVertical,
    Briefcase,
    Lightbulb,
    Clock,
    Edit3,
    Trash2,
    Star,
} from 'lucide-react';
import { TaskMap } from '../types';
import { Task } from '../../../../types';
import {
    SUBTASKS_UPDATED_EVENT,
    getNodeDynamicStatusAndProgress,
} from '../../../../utils/subtaskStorage';
import { getCategoryIconComponent } from '../../../common/categoryIcons';
import { EditMapModal } from '../modals/EditMapModal';
