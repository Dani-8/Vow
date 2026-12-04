import React from 'react';
import { Plus, LayoutGrid, List } from 'lucide-react';

interface TaskMapControlsBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  onCreateMap: () => void;
}

export const TaskMapControlsBar: React.FC<TaskMapControlsBarProps> = ({
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  onCreateMap,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="w-full sm:w-80 relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search roadmaps..."
          className="w-full neu-input px-4 py-2.5 rounded-2xl text-xs font-bold text-[#1a1c35] placeholder:text-[#717699]"
        />
      </div>