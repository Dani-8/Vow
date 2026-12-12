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
