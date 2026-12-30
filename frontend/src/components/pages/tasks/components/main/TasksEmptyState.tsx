import React from 'react';
import {
  CheckSquare,
  Flame,
  ListChecks,
  Flag,
  StickyNote,
  Plus,
  Search,
} from 'lucide-react';
import { FilterCategory } from './TaskControlsBar';

interface TasksEmptyStateProps {
  isFiltered?: boolean;
  searchQuery?: string;
  activeFilter?: FilterCategory;
  onClearFilters?: () => void;
  onCreateNewGoal: () => void;
}