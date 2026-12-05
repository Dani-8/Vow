import React, { useState, useMemo, useEffect } from 'react';
import { Challenge } from '../../../types';
import { usePersistedViewMode } from '../../../hooks/usePersistedViewMode';
import { ChallengeCard } from './components/main/ChallengeCard';
import { ChallengesActionBar } from './components/main/ChallengesActionBar';
import { ChallengesEmptyState } from './components/main/ChallengesEmptyState';
import { HowChallengesWorkModal } from './components/main/HowChallengesWorkModal';
import { CreateChallengeModal } from './components/shared/CreateChallengeModal';
import { DeleteChallengeModal } from './components/shared/DeleteChallengeModal';

interface ChallengesPageProps {
    challenges: Challenge[];
    onSelectChallenge: (challenge: Challenge) => void;
    onCreateChallenge: (challengeData: Partial<Challenge>) => Promise<void>;
    onUpdateChallenge: (id: string, updates: Partial<Challenge>) => Promise<void>;
    onDeleteChallenge: (id: string) => Promise<void>;
}

export const ChallengesPage: React.FC<ChallengesPageProps> = ({
    challenges,
    onSelectChallenge,
    onCreateChallenge,
    onUpdateChallenge,
    onDeleteChallenge,
}) => {
    const [activeFilter, setActiveFilter] = useState<'active' | 'completed' | 'paused'>('active');
    const [searchQuery, setSearchQuery] = useState('');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
    const [editingChallenge, setEditingChallenge] = useState<Challenge | null>(null);
    const [cardMenuOpenId, setCardMenuOpenId] = useState<string | null>(null);
    const [challengeToDelete, setChallengeToDelete] = useState<Challenge | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [viewMode, setViewMode] = usePersistedViewMode('vow_view_mode_challenges', 'grid');

    // Close card menu on outside click
    useEffect(() => {
        const handleClickOutside = () => setCardMenuOpenId(null);
        if (cardMenuOpenId) {
            window.addEventListener('click', handleClickOutside);
        }
        return () => window.removeEventListener('click', handleClickOutside);
    }, [cardMenuOpenId]);

    // Counts by status
    const counts = useMemo(() => {
        return {
            active: challenges.filter((c) => (c.status || 'active') === 'active').length,
            completed: challenges.filter((c) => c.status === 'completed').length,
            paused: challenges.filter((c) => c.status === 'paused').length,
        };
    }, [challenges]);
