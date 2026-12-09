import React from 'react';
import { KeyRound, Lock, ArrowRightLeft, EyeOff, X, ShieldCheck } from 'lucide-react';

interface HowVaultWorksModalProps {
    isOpen: boolean;
    onClose: () => void;