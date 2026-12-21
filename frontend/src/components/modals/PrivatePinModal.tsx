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

