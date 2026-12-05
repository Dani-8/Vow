import React from 'react';
import { Target, Trophy, Coffee, Search, Plus, HelpCircle, Flame, Calendar, Zap } from 'lucide-react';

interface ChallengesEmptyStateProps {
    isInitialOnboarding?: boolean;
    activeFilter?: 'active' | 'completed' | 'paused';
    searchQuery?: string;
    onClearSearch?: () => void;
    onViewActive?: () => void;
    onStartChallenge: () => void;
    onOpenGuide: () => void;
}

export const ChallengesEmptyState: React.FC<ChallengesEmptyStateProps> = ({
    isInitialOnboarding = false,
    activeFilter = 'active',
    searchQuery = '',
    onClearSearch,
    onViewActive,
    onStartChallenge,
    onOpenGuide,
}) => {
    // Case 1: Initial Onboarding View (0 Challenges created yet)
    if (isInitialOnboarding) {
        return (
            <div className="w-full py-12 flex flex-col items-center justify-center animate-in fade-in duration-300">
                <div className="max-w-xl w-full text-center space-y-8">
                    {/* Soft 3D Neumorphic Illustration Container */}
                    <div className="relative w-64 h-64 mx-auto neu-card p-6 rounded-3xl flex items-center justify-center bg-gradient-to-br from-white/70 via-[#E0E5EC] to-sky-50/50 shadow-2xl border border-white">
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-48 h-48 rounded-full border border-dashed border-[#549acb]/30 animate-pulse" />
                        </div>

                        {/* Central target & surrounding milestone tiles */}
                        <div className="relative w-full h-full flex items-center justify-center">
                            <div className="w-16 h-16 rounded-2xl neu-button bg-[#549acb] text-white flex items-center justify-center shadow-lg z-10">
                                <Target className="w-8 h-8" />
                            </div>

                            {/* Top Left: Streak */}
                            <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 shadow-md flex items-center justify-center z-10">
                                <Flame className="w-4 h-4 text-amber-600" />
                            </div>

                            {/* Top Right: Trophy */}
                            <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 shadow-md flex items-center justify-center z-10">
                                <Trophy className="w-4 h-4 text-emerald-600" />
                            </div>

                            {/* Bottom Left: Phase Calendar */}
                            <div className="absolute bottom-4 left-4 w-10 h-10 rounded-xl bg-purple-100 border border-purple-300 shadow-md flex items-center justify-center z-10">
                                <Calendar className="w-4 h-4 text-purple-600" />
                            </div>

                            {/* Bottom Right: Daily Sprint */}
                            <div className="absolute bottom-4 right-4 w-10 h-10 rounded-xl bg-sky-100 border border-sky-300 shadow-md flex items-center justify-center z-10">
                                <Zap className="w-4 h-4 text-[#549acb]" />
                            </div>

                            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-[#549acb]/40 stroke-2">
                                <line x1="25%" y1="25%" x2="50%" y2="50%" strokeDasharray="3 3" />
                                <line x1="75%" y1="25%" x2="50%" y2="50%" strokeDasharray="3 3" />
                                <line x1="25%" y1="75%" x2="50%" y2="50%" strokeDasharray="3 3" />
                                <line x1="75%" y1="75%" x2="50%" y2="50%" strokeDasharray="3 3" />
                            </svg>
                        </div>
                    </div>

                    {/* Text and Actions */}
                    <div className="space-y-3">
                        <h2 className="text-2xl sm:text-3xl font-black text-[#1a1c35] tracking-tight">
                            No Challenges Yet
                        </h2>
                        <p className="text-xs sm:text-sm text-[#717699] max-w-md mx-auto leading-relaxed font-medium">
                            Launch a 21, 60, or custom-day sprint with phased milestones, daily check-in logs, and your heatmap.
                        </p>
                    </div>

                    <div className="flex flex-col items-center space-y-4 pt-2">
                        <button
                            onClick={onStartChallenge}
                            className="neu-button-primary px-8 py-3.5 rounded-2xl font-extrabold text-xs text-white shadow-xl flex items-center space-x-2 hover:scale-105 transition-transform"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Start Your First Challenge</span>
                        </button>

                        <div className="flex items-center space-x-3 w-48 my-2">
                            <div className="h-px bg-[#717699]/20 flex-1" />
                            <span className="text-[11px] font-bold text-[#717699]">or</span>
                            <div className="h-px bg-[#717699]/20 flex-1" />
                        </div>

                        <button
                            onClick={onOpenGuide}
                            className="text-xs font-bold text-[#549acb] hover:underline flex items-center space-x-1.5 transition-colors"
                        >
                            <HelpCircle className="w-4 h-4" />
                            <span>Learn how Challenges work</span>
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Case 2: Tab-specific or Search empty state
    return (
        <div className="neu-card p-10 sm:p-14 bg-[#E0E5EC] flex flex-col items-center justify-center text-center space-y-4">
            {searchQuery ? (
                <>
                    <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#549acb] bg-sky-50/60 shadow-inner">
                        <Search className="w-8 h-8 text-[#549acb]" />
                    </div>
                    <div className="space-y-1.5 max-w-md">
                        <h3 className="text-lg font-black text-[#1a1c35]">
                            No Matching Challenges Found
                        </h3>
                        <p className="text-xs font-medium text-[#717699] leading-relaxed">
                            We couldn't find any challenges matching &ldquo;<span className="font-bold text-[#1a1c35]">{searchQuery}</span>&rdquo;. Try searching for a different keyword or tag.
                        </p>
                    </div>
                    {onClearSearch && (
                        <button
                            onClick={onClearSearch}
                            className="neu-button px-5 py-2 rounded-xl font-bold text-xs text-[#549acb] hover:text-[#1a1c35] transition-all"
                        >
                            Clear Search
                        </button>
                    )}
                </>
            ) : activeFilter === 'completed' ? (
                <>
                    <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-emerald-600 bg-emerald-50/60 shadow-inner">
                        <Trophy className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div className="space-y-1.5 max-w-md">
                        <h3 className="text-lg font-black text-[#1a1c35]">
                            No Completed Challenges Yet
                        </h3>
                        <p className="text-xs font-medium text-[#717699] leading-relaxed">
                            Every completed check-in gets you closer to the finish line. Stay consistent with your daily targets to reach 100% completion!
                        </p>
                    </div>
                    {onViewActive && (
                        <button
                            onClick={onViewActive}
                            className="neu-button px-5 py-2 rounded-xl font-bold text-xs text-[#549acb] hover:text-[#1a1c35] transition-all"
                        >
                            View Active Challenges
                        </button>
                    )}
                </>
            ) : activeFilter === 'paused' ? (
                <>
                    <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-amber-600 bg-amber-50/60 shadow-inner">
                        <Coffee className="w-8 h-8 text-amber-600" />
                    </div>
                    <div className="space-y-1.5 max-w-md">
                        <h3 className="text-lg font-black text-[#1a1c35]">
                            No Paused Challenges
                        </h3>
                        <p className="text-xs font-medium text-[#717699] leading-relaxed">
                            Any challenge you temporarily put on hold will appear here. You can resume your streak whenever you are ready.
                        </p>
                    </div>
                    {onViewActive && (
                        <button
                            onClick={onViewActive}
                            className="neu-button px-5 py-2 rounded-xl font-bold text-xs text-[#549acb] hover:text-[#1a1c35] transition-all"
                        >
                            View Active Challenges
                        </button>
                    )}
                </>
            ) : (
                <>
                    <div className="w-16 h-16 rounded-2xl neu-inset flex items-center justify-center text-[#549acb] bg-sky-50/60 shadow-inner">
                        <Target className="w-8 h-8 text-[#549acb]" />
                    </div>
                    <div className="space-y-1.5 max-w-md">
                        <h3 className="text-lg font-black text-[#1a1c35]">
                            No Active Challenges
                        </h3>
                        <p className="text-xs font-medium text-[#717699] leading-relaxed">
                            You don&apos;t have any active challenges currently running. Start a new challenge or resume one from your paused list.
                        </p>
                    </div>
                    <button
                        onClick={onStartChallenge}
                        className="neu-button-primary px-5 py-2.5 rounded-xl font-bold text-xs text-white flex items-center space-x-2 shadow-md hover:scale-105 transition-transform"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Start a Challenge</span>
                    </button>
                </>
            )}
        </div>
    );
};
