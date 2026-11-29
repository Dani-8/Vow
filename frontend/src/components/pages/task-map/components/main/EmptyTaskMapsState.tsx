import React from 'react';
import { Network, Plus, HelpCircle } from 'lucide-react';

interface EmptyTaskMapsStateProps {
    onCreateFirstMap: () => void;
    onOpenLearnModal: () => void;
}

export const EmptyTaskMapsState: React.FC<EmptyTaskMapsStateProps> = ({
    onCreateFirstMap,
    onOpenLearnModal,
}) => {
    return (
        <div className="w-full py-12 flex flex-col items-center justify-center animate-in fade-in duration-300">
            <div className="max-w-xl w-full text-center space-y-8">
                {/* Soft 3D Neumorphic Illustration Container */}
                <div className="relative w-64 h-64 mx-auto neu-card p-6 rounded-3xl flex items-center justify-center bg-gradient-to-br from-white/70 via-[#E0E5EC] to-sky-50/50 shadow-2xl border border-white">
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-48 h-48 rounded-full border border-dashed border-[#549acb]/30 animate-pulse" />
                    </div>

                    {/* Central node & surrounding nodes diagram */}
                    <div className="relative w-full h-full flex items-center justify-center">
                        {/* Center Node */}
                        <div className="w-16 h-16 rounded-2xl neu-button bg-[#549acb] text-white flex items-center justify-center shadow-lg z-10">
                            <Network className="w-8 h-8" />
                        </div>

                        {/* Top Left Node */}
                        <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-emerald-200 border border-emerald-300 shadow-md flex items-center justify-center">
                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                        </div>

