import React from 'react';
import { Network, Plus } from 'lucide-react';

interface CanvasEmptyStateProps {
    onAddTasks: () => void;
    onCreateNewMap: () => void;
}

export const CanvasEmptyState: React.FC<CanvasEmptyStateProps> = ({
    onAddTasks,
    onCreateNewMap,
}) => {
    return (
        <div className="relative z-10 my-auto flex flex-col items-center justify-center p-8 text-center space-y-6">
            <div className="w-48 h-48 rounded-3xl neu-card p-4 bg-white/50 backdrop-blur-md flex items-center justify-center border border-white shadow-xl relative">
                <div className="w-16 h-16 rounded-2xl neu-button bg-[#549acb] text-white flex items-center justify-center">
                    <Network className="w-8 h-8" />
                </div>

                <div className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-emerald-200 border border-emerald-300" />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-purple-200 border border-purple-300" />
                <div className="absolute bottom-3 left-3 w-8 h-8 rounded-lg bg-amber-200 border border-amber-300" />
                <div className="absolute bottom-3 right-3 w-8 h-8 rounded-lg bg-sky-200 border border-sky-300" />
            </div>

            <div className="space-y-2 max-w-md">
                <h3 className="text-2xl font-black text-[#1a1c35]">
                    No tasks in this map yet
                </h3>
                <p className="text-xs text-[#717699] font-medium leading-relaxed">
                    Add tasks and milestones to start visualizing how they connect and depend on each other.
                </p>
            </div>

            <div className="flex flex-col items-center space-y-3 pt-2">
                <button
                    onClick={onAddTasks}
                    className="neu-button-primary px-8 py-3 rounded-2xl font-extrabold text-xs text-white shadow-lg flex items-center space-x-2 hover:scale-105 transition-transform"
                >
                    <Plus className="w-4 h-4" />
                    <span>Add Tasks to Map</span>
                </button>

                <span className="text-[11px] font-bold text-[#717699]">or</span>

                <button
                    onClick={onCreateNewMap}
                    className="text-xs font-bold text-[#549acb] hover:underline"
                >
                    Create a new map
                </button>
            </div>
        </div>
    );
};
