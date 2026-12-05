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

export const TaskMapControlsBar: React.FC<TaskMapControlsBarProps> = ({
  activeFilter,
  onFilterChange,
  counts,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  onOpenGuide,
  onCreateMap,
}) => {
  const filters: {
    key: TaskMapFilter;
    label: string;
    count: number;
    activeClass: string;
    countClass: string;
  }[] = [
    {
      key: 'all',
      label: 'All Maps',
      count: counts.all,
      activeClass: 'text-[#549acb] bg-[#eef4f9]',
      countClass: 'text-[#549acb]',
    },
    {
      key: 'primary',
      label: 'Primary',
      count: counts.primary,
      activeClass: 'text-purple-700 bg-purple-50/70',
      countClass: 'text-purple-700',
    },
    {
      key: 'linked',
      label: 'With Nodes',
      count: counts.linked,
      activeClass: 'text-emerald-700 bg-emerald-50/70',
      countClass: 'text-emerald-700',
    },
  ];

