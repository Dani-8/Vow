import React from 'react';
import { Search, HelpCircle, Plus, LayoutGrid, List } from 'lucide-react';
import { ViewMode } from '../../../../../hooks/usePersistedViewMode';

export type FilterCategory = 'all' | 'habits' | 'tasks' | 'todo' | 'completed';

interface ControlsBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeFilter: FilterCategory;
  onFilterChange: (filter: FilterCategory) => void;
  counts: {
    all: number;
    habits: number;
    tasks: number;
    todo: number;
    completed: number;
  };
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onOpenGuide: () => void;
  onCreateNewGoal: () => void;
}