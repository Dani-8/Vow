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
