import React from 'react';
import { Plus, LayoutGrid, List } from 'lucide-react';

interface TaskMapControlsBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
  onCreateMap: () => void;
}