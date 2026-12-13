import React from 'react';
import {
    ShieldCheck,
    KeyRound,
    CheckSquare,
    Target,
    EyeOff,
    ArrowRightLeft,
    HelpCircle,
    Lock,
} from 'lucide-react';

interface VaultEmptyStateProps {
    onOpenTransferModal: () => void;
    onOpenGuide: () => void;
    onLockVault: () => void;
}

export const VaultEmptyState: React.FC<VaultEmptyStateProps> = ({
    onOpenTransferModal,
    onOpenGuide,
    onLockVault,
}) => {
    return (
        <div className="w-full py-10 flex flex-col items-center justify-center animate-in fade-in duration-300">
            <div className="max-w-xl w-full text-center space-y-8">
                {/* Soft 3D Neumorphic Illustration Container */}
                <div className="relative w-64 h-64 mx-auto neu-card p-6 rounded-3xl flex items-center justify-center bg-gradient-to-br from-white/70 via-[#E0E5EC] to-purple-50/50 shadow-2xl border border-white">
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-48 h-48 rounded-full border border-dashed border-[#6D5DFC]/30 animate-pulse" />
                    </div>

                    <div className="relative w-full h-full flex items-center justify-center">
                        {/* Center Node */}
                        <div className="w-16 h-16 rounded-2xl neu-button bg-[#6D5DFC] text-white flex items-center justify-center shadow-lg z-10">
                            <ShieldCheck className="w-8 h-8" />
                        </div>

                        {/* Top Left: 4-Digit PIN */}
                        <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-purple-100 border border-purple-300 shadow-md flex items-center justify-center z-10">
                            <KeyRound className="w-4 h-4 text-purple-700" />
                        </div>

                        {/* Top Right: Tasks & Habits */}
                        <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-sky-100 border border-sky-300 shadow-md flex items-center justify-center z-10">
                            <CheckSquare className="w-4 h-4 text-[#549acb]" />
                        </div>

                        {/* Bottom Left: Challenges */}
                        <div className="absolute bottom-4 left-4 w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 shadow-md flex items-center justify-center z-10">
                            <Target className="w-4 h-4 text-amber-600" />
                        </div>

                        {/* Bottom Right: Hidden from Insights */}
                        <div className="absolute bottom-4 right-4 w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 shadow-md flex items-center justify-center z-10">
                            <EyeOff className="w-4 h-4 text-emerald-600" />
                        </div>

                        {/* Connecting soft lines */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-[#6D5DFC]/35 stroke-2">
                            <line x1="25%" y1="25%" x2="50%" y2="50%" strokeDasharray="3 3" />
                            <line x1="75%" y1="25%" x2="50%" y2="50%" strokeDasharray="3 3" />
                            <line x1="25%" y1="75%" x2="50%" y2="50%" strokeDasharray="3 3" />
                            <line x1="75%" y1="75%" x2="50%" y2="50%" strokeDasharray="3 3" />
                        </svg>
                    </div>
                </div>

                {/* Text & Actions */}
                <div className="space-y-3">
                    <h2 className="text-2xl sm:text-3xl font-black text-[#1a1c35] tracking-tight">
                        Growth Vault is Empty
                    </h2>
                    <p className="text-xs sm:text-sm text-[#717699] max-w-md mx-auto leading-relaxed font-medium">
                        Create your tasks, habits, and challenges normally, then transfer sensitive goals here behind your 4-digit PIN—hidden from Home and Insights.
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onOpenTransferModal}
                        className="neu-button-primary px-7 py-3.5 rounded-2xl font-extrabold text-xs text-white shadow-xl flex items-center space-x-2 hover:scale-105 transition-transform"
                    >
                        <ArrowRightLeft className="w-4 h-4" />
                        <span>Move Items to Vault</span>
                    </button>

                    <button
                        type="button"
                        onClick={onOpenGuide}
                        className="neu-button px-5 py-3.5 rounded-2xl font-extrabold text-xs text-[#717699] hover:text-[#1a1c35] flex items-center space-x-2"
                    >
                        <HelpCircle className="w-4 h-4 text-[#6D5DFC]" />
                        <span>How Vault Works</span>
                    </button>

                    <button
                        type="button"
                        onClick={onLockVault}
                        className="neu-button px-4 py-3.5 rounded-2xl font-extrabold text-xs text-purple-700 hover:text-purple-900 flex items-center space-x-1.5"
                    >
                        <Lock className="w-4 h-4" />
                        <span>Lock</span>
                    </button>
                </div>
            </div>
        </div>
    );
};
