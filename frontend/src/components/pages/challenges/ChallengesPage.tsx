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

    // Filtered and searched challenges
    const filteredChallenges = useMemo(() => {
        return challenges.filter((c) => {
            const matchStatus = (c.status || 'active') === activeFilter;
            const matchSearch =
                searchQuery.trim() === '' ||
                c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (c.description && c.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (c.tags && c.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));
            return matchStatus && matchSearch;
        });
    }, [challenges, activeFilter, searchQuery]);

    const handleOpenCreateModal = () => {
        setEditingChallenge(null);
        setIsCreateModalOpen(true);
    };

    const handleTogglePause = async (challenge: Challenge) => {
        const newStatus = challenge.status === 'paused' ? 'active' : 'paused';
        await onUpdateChallenge(challenge.id || challenge._id || '', {
            status: newStatus,
        });
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-300 pb-16">
            {/* Case 1: Total Challenges = 0 (Brand New User - Onboarding Hero View) */}
            {challenges.length === 0 ? (
                <ChallengesEmptyState
                    isInitialOnboarding={true}
                    onStartChallenge={handleOpenCreateModal}
                    onOpenGuide={() => setIsGuideModalOpen(true)}
                />
            ) : (
                /* Case 2: Total Challenges > 0 (User Has Challenges) */
                <div className="space-y-6">
                    {/* Unified Action Bar: Filters on Left, Search + Guide + Start Challenge on Right */}
                    <ChallengesActionBar
                        activeFilter={activeFilter}
                        onFilterChange={setActiveFilter}
                        counts={counts}
                        searchQuery={searchQuery}
                        onSearchChange={setSearchQuery}
                        viewMode={viewMode}
                        onViewModeChange={setViewMode}
                        onOpenGuide={() => setIsGuideModalOpen(true)}
                        onStartChallenge={handleOpenCreateModal}
                    />

