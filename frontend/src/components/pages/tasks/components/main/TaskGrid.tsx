import React from 'react';
import { Task } from '../../../../../types';
import { ViewMode } from '../../../../../hooks/usePersistedViewMode';
import { TaskCard } from './TaskCard';
import { TasksEmptyState } from './TasksEmptyState';
import { FilterCategory } from './TaskControlsBar';

interface TaskGridProps {