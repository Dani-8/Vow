import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Play, Timer, Sparkles, X, Clock, Check } from 'lucide-react';

interface StartFocusSessionModalProps {
    isOpen: boolean;
    onClose: () => void;
