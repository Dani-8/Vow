import React, { useState, useMemo, useEffect } from 'react';
import {
    X,
    Search,
    Check,
    ArrowRightLeft,
    Lock,
    CheckSquare,
    Flame,
    Target,
} from 'lucide-react';
import { Task, Challenge } from '../../../../types';
import { getCategoryIconComponent } from '../../../common/categoryIcons';

interface MoveToVaultModalProps {
    isOpen: boolean;
    onClose: () => void;
    publicTasks: Task[];
    publicChallenges: Challenge[];
    isSubmitting: boolean;
    onConfirmTransfer: (taskIds: string[], challengeIds: string[]) => Promise<void>;
}

type PickerTab = 'tasks' | 'challenges';

export const MoveToVaultModal: React.FC<MoveToVaultModalProps> = ({
    isOpen,
    onClose,
    publicTasks,
    publicChallenges,
    isSubmitting,
    onConfirmTransfer,
}) => {
    const [activeTab, setActiveTab] = useState<PickerTab>('tasks');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTaskIds, setSelectedTaskIds] = useState<string[]>([]);
    const [selectedChallengeIds, setSelectedChallengeIds] = useState<string[]>([]);

    useEffect(() => {
        if (isOpen) {
            setSearchQuery('');
            setSelectedTaskIds([]);
            setSelectedChallengeIds([]);
            setActiveTab(publicTasks.length > 0 || publicChallenges.length === 0 ? 'tasks' : 'challenges');
        }
    }, [isOpen, publicTasks.length, publicChallenges.length]);

