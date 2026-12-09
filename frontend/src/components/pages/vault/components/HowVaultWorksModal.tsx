import React from 'react';
import { KeyRound, Lock, ArrowRightLeft, EyeOff, X, ShieldCheck } from 'lucide-react';

interface HowVaultWorksModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const VAULT_GUIDE_STEPS = [
    {
        id: 'pin',
        icon: KeyRound,
        iconColor: 'text-[#6D5DFC]',
        title: '1. 4-Digit Numeric PIN Protection',
        description:
            'Your Growth Vault uses a personal 4-digit numeric PIN tied to your account. First-time setup creates your PIN; returning sessions require it before anything inside is revealed.',
    },
    {
        id: 'lock',
        icon: Lock,
        iconColor: 'text-purple-600',
        title: '2. Stays Open Until You Lock or Close',
        description:
            'Once unlocked, you can freely switch across pages while the tab stays open. Click Lock anytime in the Vault bar—or close the browser tab—to seal the Vault immediately.',
    },
    {
        id: 'transfer',
        icon: ArrowRightLeft,
        iconColor: 'text-[#549acb]',
        title: '3. Two-Way Item Transfers',
        description:
            'Create Tasks, Habits, or Challenges on their normal pages first, then move them in via the "Move to Vault" picker or card menu. Restore any item back to public whenever you want.',
    },
    {
        id: 'isolation',
        icon: EyeOff,
        iconColor: 'text-emerald-600',
        title: '4. Hidden from Home & Insights',
        description:
            'Everything inside the Growth Vault stays strictly out of your Home dashboard, public lists, and Progress & Insights streaks so private goals stay completely discreet.',
    },
];

export const HowVaultWorksModal: React.FC<HowVaultWorksModalProps> = ({
    isOpen,
    onClose,
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
            <div className="neu-card w-full max-w-xl p-6 sm:p-8 bg-[#E0E5EC] relative my-8">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35]"
                    title="Close guide"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl neu-button flex items-center justify-center text-[#6D5DFC] bg-purple-50 shrink-0">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <h2 className="text-xl font-black text-[#1a1c35]">
                            How Growth Vault Works
                        </h2>
                        <p className="text-xs font-semibold text-[#717699]">
                            4-digit PIN lock, clean transfers, and full privacy from public stats
                        </p>
                    </div>
                </div>

                <div className="space-y-4 text-xs font-medium text-slate-700">
                    {VAULT_GUIDE_STEPS.map((step) => {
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
                        type="button"
                        onClick={onClose}
                        className="neu-button-primary px-6 py-2.5 rounded-xl font-bold text-xs text-white"
                    >
                        Got It
                    </button>
                </div>
            </div>
        </div>
    );
};
