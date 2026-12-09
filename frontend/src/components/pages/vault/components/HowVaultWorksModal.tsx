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
