import React from 'react';
import {
    CheckSquare,
    Flame,
    ListChecks,
    StickyNote,
    Lock,
    X,
} from 'lucide-react';

interface HowTasksWorkModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const GUIDE_STEPS = [
    {
        id: 'habits',
        icon: Flame,
        iconColor: 'text-amber-600',
        title: '1. Daily Habits vs. Single Tasks',
        description:
            'Toggle a goal as a Daily Habit to track consecutive streaks, daily check-ins, and master momentum, or keep it as a Single Task with a clear deadline.',
    },
    {
        id: 'subtasks',
        icon: ListChecks,
        iconColor: 'text-emerald-600',
        title: '2. Priority Sub-Tasks & Focus Timers',
        description:
            'Break big goals into High, Medium, or Low priority sub-tasks inside Task Detail, launch built-in focus timers, and sync progress live to your Task Maps.',
    },
    {
        id: 'notes',
        icon: StickyNote,
        iconColor: 'text-purple-600',
        title: '3. Sticky Notes & Cost of Inaction',
        description:
            'Pin color-coded sticky notes for quick reminders and define your Cost of Inaction so you remember why staying consistent actually matters.',
    },
    {
        id: 'vault',
        icon: Lock,
        iconColor: 'text-[#549acb]',
        title: '4. PIN-Protected Growth Vault',
        description:
            'Move sensitive personal goals into your Growth Vault at any time. Vault items stay hidden behind your custom PIN until unlocked.',
    },
];

export const HowTasksWorkModal: React.FC<HowTasksWorkModalProps> = ({
    isOpen,
    onClose,
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
            <div className="neu-card w-full max-w-xl p-6 sm:p-8 bg-[#E0E5EC] relative my-8">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35]"
                    title="Close guide"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl neu-button flex items-center justify-center text-[#549acb] bg-sky-50 shrink-0">
                        <CheckSquare className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-[#1a1c35]">
                            How Tasks &amp; Habits Work
                        </h2>
                        <p className="text-xs font-semibold text-[#717699]">
                            Daily streaks, prioritized sub-tasks, sticky notes &amp; private vault
                        </p>
                    </div>
                </div>

                <div className="space-y-4 text-xs font-medium text-slate-700">
                    {GUIDE_STEPS.map((step) => {
                        const IconComponent = step.icon;
                        return (
                            <div
                                key={step.id}
                                className="neu-inset p-4 rounded-2xl flex items-start space-x-3.5 bg-[#E0E5EC]/80"
                            >
                                <div
                                    className={`w-8 h-8 rounded-xl neu-button flex items-center justify-center ${step.iconColor} shrink-0 mt-0.5`}
                                >
                                    <IconComponent className="w-4 h-4" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 text-sm mb-1">
                                        {step.title}
                                    </h3>
                                    <p className="leading-relaxed text-[#515777]">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/60 flex justify-end">
                    <button
                        onClick={onClose}
                        className="neu-button-primary px-6 py-2.5 rounded-xl font-bold text-xs text-white"
                    >
                        Got It, Let&apos;s Build
                    </button>
                </div>
            </div>
        </div>
    );
};
