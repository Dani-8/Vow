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