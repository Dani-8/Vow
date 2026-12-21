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

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!/^\d{4}$/.test(pin)) {
            setError('PIN must be exactly 4 digits');
            return;
        }

        try {
            setLoading(true);

            if (!hasPinSet) {
                if (pin !== confirmPin) {
                    setError('PINs do not match');
                    setLoading(false);
                    return;
                }
                await api.setPin(pin);
                onSuccessUnlocked();
                onClose();
            } else {
                await api.verifyPin(pin);
                onSuccessUnlocked();
                onClose();
            }
        } catch (err: any) {
            setError(err.message || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
            <div className="neu-card w-full max-w-md p-6 bg-[#E0E5EC] relative animate-in fade-in zoom-in-95 duration-200">
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-xl neu-button text-[#717699] hover:text-[#1a1c35]"
                >
                    <X className="w-5 h-5" />
                </button>
