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
