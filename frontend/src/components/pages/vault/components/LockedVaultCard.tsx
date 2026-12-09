import React from 'react';
import { Lock, KeyRound, HelpCircle } from 'lucide-react';

interface LockedVaultCardProps {
    hasPinSet?: boolean;
    onEnterPin: () => void;
    onOpenGuide?: () => void;
}

export const LockedVaultCard: React.FC<LockedVaultCardProps> = ({
    hasPinSet = true,
    onEnterPin,
    onOpenGuide,
}) => {
    return (
        <div className="w-full py-14 flex items-center justify-center animate-in fade-in duration-300">
            <div className="text-center max-w-md w-full space-y-6 px-4">
                <div className="w-16 h-16 rounded-2xl neu-button flex items-center justify-center text-purple-600 mx-auto">
                    {hasPinSet ? <Lock className="w-8 h-8" /> : <KeyRound className="w-8 h-8" />}
                </div>

                <div className="space-y-2">
                    <h3 className="text-2xl font-black text-[#1a1c35] tracking-tight">
                        {hasPinSet ? 'Growth Vault Locked' : 'Set Up Your Vault PIN'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#717699] leading-relaxed font-medium">
                        {hasPinSet
                            ? 'Enter your 4-digit PIN to view your hidden habits, tasks, and personal challenges. The Vault locks automatically when you close this tab.'
                            : 'Create a 4-digit numeric PIN to safeguard private tasks, habits, and challenges away from your main workspace.'}
                    </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                        type="button"
                        onClick={onEnterPin}
                        className="neu-button-primary px-7 py-3 rounded-2xl text-xs font-extrabold text-white hover:scale-105 transition-transform"
                    >
                        {hasPinSet ? 'Enter 4-Digit PIN' : 'Create 4-Digit PIN'}
                    </button>

                    {onOpenGuide && (
                        <button
                            type="button"
                            onClick={onOpenGuide}
                            className="neu-button px-5 py-3 rounded-2xl text-xs font-bold text-[#717699] hover:text-[#1a1c35] flex items-center space-x-1.5"
                        >
                            <HelpCircle className="w-4 h-4 text-purple-600" />
                            <span>How Vault Works</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
