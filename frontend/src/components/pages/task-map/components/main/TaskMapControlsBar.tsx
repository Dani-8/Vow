import React from 'react';
import { Search, HelpCircle, Plus, LayoutGrid, List } from 'lucide-react';
import { ViewMode } from '../../../../../hooks/usePersistedViewMode';

export type TaskMapFilter = 'all' | 'primary' | 'linked';

interface TaskMapControlsBarProps {
  activeFilter: TaskMapFilter;
  onFilterChange: (filter: TaskMapFilter) => void;
  counts: { all: number; primary: number; linked: number };
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onOpenGuide: () => void;
  onCreateMap: () => void;
}
