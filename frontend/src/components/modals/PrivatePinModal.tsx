import React, { useState, useEffect } from 'react';
import { Lock, ShieldCheck, X } from 'lucide-react';
import { api } from '../../api';

interface PrivatePinModalProps {
    isOpen: boolean;
    hasPinSet: boolean;
    onClose: () => void;
    onSuccessUnlocked: () => void;
}

const sanitizePinInput = (value: string) => value.replace(/\D/g, '').slice(0, 4);

export const PrivatePinModal: React.FC<PrivatePinModalProps> = ({
    isOpen,
    hasPinSet,
    onClose,
    onSuccessUnlocked,
}) => {
    const [pin, setPin] = useState('');
    const [confirmPin, setConfirmPin] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen) {
            setPin('');
            setConfirmPin('');
            setError(null);
        }
    }, [isOpen, hasPinSet]);
