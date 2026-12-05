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

            <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
                <div className="neu-card p-1 rounded-2xl flex items-center space-x-1">
                    <button
                        onClick={() => onViewModeChange('grid')}
                        className={`p-1.5 rounded-xl transition-all ${viewMode === 'grid' ? 'neu-button text-[#549acb]' : 'text-[#717699]'
                            }`}
                        title="Grid View"
                    >
                        <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onViewModeChange('list')}
                        className={`p-1.5 rounded-xl transition-all ${viewMode === 'list' ? 'neu-button text-[#549acb]' : 'text-[#717699]'
                            }`}
                        title="List View"
                    >
                        <List className="w-4 h-4" />
                    </button>
                </div>

                <button
                    onClick={onCreateMap}
                    className="neu-button-primary px-4 py-2.5 rounded-2xl font-extrabold text-xs text-white shadow-md flex items-center space-x-2 hover:scale-105 transition-transform"
                >
                    <Plus className="w-4 h-4" />
                    <span>Create Map</span>
                </button>
            </div>
        </div>
    );
};
