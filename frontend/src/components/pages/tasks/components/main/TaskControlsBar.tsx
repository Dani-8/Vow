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

export const TaskControlsBar: React.FC<ControlsBarProps> = ({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  counts,
  viewMode,
  onViewModeChange,
  onOpenGuide,
  onCreateNewGoal,
}) => {
  const filters: {
    key: FilterCategory;
    label: string;
    count: number;
    activeClass: string;
    countClass: string;
  }[] = [
    {
      key: 'all',
      label: 'All',
      count: counts.all,
      activeClass: 'text-[#549acb] bg-[#eef4f9]',
      countClass: 'text-[#549acb]',
    },
    {
      key: 'habits',
      label: 'Habits',
      count: counts.habits,
      activeClass: 'text-amber-700 bg-amber-50/70',
      countClass: 'text-amber-700',
    },
    {
      key: 'tasks',
      label: 'Tasks',
      count: counts.tasks,
      activeClass: 'text-purple-700 bg-purple-50/70',
      countClass: 'text-purple-700',
    },
    {
      key: 'todo',
      label: 'Pending',
      count: counts.todo,
      activeClass: 'text-[#549acb] bg-[#eef4f9]',
      countClass: 'text-[#549acb]',
    },
    {
      key: 'completed',
      label: 'Done',
      count: counts.completed,
      activeClass: 'text-emerald-700 bg-emerald-50/70',
      countClass: 'text-emerald-700',
    },
  ];

  return (
    <div className="flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3.5">
      {/* Left: Category Filter Tabs */}
      <div className="flex items-center flex-wrap gap-2 shrink-0">
        {filters.map(({ key, label, count, activeClass, countClass }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 shrink-0 ${
              activeFilter === key
                ? `neu-inset ${activeClass} font-black`
                : 'neu-button text-[#717699] hover:text-[#1a1c35]'
            }`}
          >
            <span>{label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full neu-inset ${countClass}`}
            >
              {count}
            </span>
          </button>
        ))}
      </div>
