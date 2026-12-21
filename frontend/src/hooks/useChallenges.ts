import { useState, useEffect, useCallback } from 'react';
import { api, getStoredPin } from '../api';
import { Challenge, User } from '../types';

export function useChallenges(user: User | null, isPrivateUnlocked: boolean = false) {
    const [challenges, setChallenges] = useState<Challenge[]>([]);
    const [privateChallenges, setPrivateChallenges] = useState<Challenge[]>([]);
    const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const syncUpdatedChallenge = (updated: Challenge) => {
        const updatedId = updated.id || updated._id;
        if (updated.isPrivate) {
            setPrivateChallenges((prev) =>
                prev.some((c) => (c.id || c._id) === updatedId)
                    ? prev.map((c) => ((c.id || c._id) === updatedId ? updated : c))
                    : [updated, ...prev]
            );
            setChallenges((prev) => prev.filter((c) => (c.id || c._id) !== updatedId));
        } else {
            setChallenges((prev) =>
                prev.some((c) => (c.id || c._id) === updatedId)
                    ? prev.map((c) => ((c.id || c._id) === updatedId ? updated : c))
                    : [updated, ...prev]
            );
            setPrivateChallenges((prev) => prev.filter((c) => (c.id || c._id) !== updatedId));
        }

        if (selectedChallenge && (selectedChallenge.id || selectedChallenge._id) === updatedId) {
            setSelectedChallenge(updated);
        }
    };

    const fetchPrivateChallenges = useCallback(async (pinInput?: string) => {
        if (!user) {
            setPrivateChallenges([]);
            return;
        }
        const pinToUse = pinInput || getStoredPin();
        if (!pinToUse) {
            setPrivateChallenges([]);
            return;
        }
        try {
            const res = await api.getPrivateChallenges(pinToUse);
            if (res && res.challenges) {
                setPrivateChallenges(res.challenges);
            }
        } catch (err) {
            setPrivateChallenges([]);
        }
    }, [user]);

    const clearPrivateChallenges = useCallback(() => {
        setPrivateChallenges([]);
        setSelectedChallenge((prev) => (prev?.isPrivate ? null : prev));
    }, []);

    const fetchChallenges = useCallback(async () => {
        if (!user) {
            setChallenges([]);
            setPrivateChallenges([]);
            setSelectedChallenge(null);
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const res = await api.getChallenges();
            if (res && res.challenges) {
                setChallenges(res.challenges);
                if (selectedChallenge && !selectedChallenge.isPrivate) {
                    const updated = res.challenges.find(
                        (c) => (c.id || c._id) === (selectedChallenge.id || selectedChallenge._id)
                    );
                    if (updated) {
                        setSelectedChallenge(updated);
                    }
                }
            }

            if (getStoredPin()) {
                await fetchPrivateChallenges();
            }
        } catch (err: any) {
            console.error('Failed to fetch challenges:', err);
            setError(err.message || 'Failed to load challenges');
        } finally {
            setLoading(false);
        }
    }, [user, selectedChallenge, fetchPrivateChallenges]);

    useEffect(() => {
        fetchChallenges();
    }, [user]);

    useEffect(() => {
        if (!isPrivateUnlocked) {
            clearPrivateChallenges();
        }
    }, [isPrivateUnlocked, clearPrivateChallenges]);

    const handleCreateChallenge = async (challengeData: Partial<Challenge>) => {
        try {
            const res = await api.createChallenge(challengeData);
            if (res && res.challenge) {
                if (res.challenge.isPrivate) {
                    setPrivateChallenges((prev) => [res.challenge, ...prev]);
                } else {
                    setChallenges((prev) => [res.challenge, ...prev]);
                }
                return res.challenge;
            }
        } catch (err: any) {
            console.error('Error creating challenge:', err);
            throw err;
        }
    };

    const handleUpdateChallenge = async (id: string, updates: Partial<Challenge>) => {
        try {
            const res = await api.updateChallenge(id, updates);
            if (res && res.challenge) {
                syncUpdatedChallenge(res.challenge);
                return res.challenge;
            }
        } catch (err: any) {
            console.error('Error updating challenge:', err);
            throw err;
        }
    };

    const handleDeleteChallenge = async (id: string) => {
        try {
            await api.deleteChallenge(id);
            setChallenges((prev) => prev.filter((c) => (c.id || c._id) !== id));
            setPrivateChallenges((prev) => prev.filter((c) => (c.id || c._id) !== id));
            if (selectedChallenge && (selectedChallenge.id || selectedChallenge._id) === id) {
                setSelectedChallenge(null);
            }
        } catch (err: any) {
            console.error('Error deleting challenge:', err);
            throw err;
        }
    };

    const handleToggleChallengePrivate = async (
        challenge: Challenge,
        onOpenPinModal?: () => void
    ) => {
        if (!user?.hasPinSet || !isPrivateUnlocked) {
            onOpenPinModal?.();
            return;
        }
        const id = challenge.id || challenge._id || '';
        if (!id) return;
        const res = await api.toggleChallengePrivate(id);
        if (res && res.challenge) {
            syncUpdatedChallenge(res.challenge);
            return res.challenge;
        }
    };

    const handleLogDay = async (
        id: string,
        logData: {
            dayNumber: number;
            date?: string;
            status?: 'completed' | 'rest' | 'missed';
            note?: string;
            timeSpent?: string;
            imageUrl?: string;
            sprintId?: string;
        }
    ) => {
        try {
            const res = await api.logChallengeDay(id, logData);
            if (res && res.challenge) {
                syncUpdatedChallenge(res.challenge);
            }
        } catch (err: any) {
            console.error('Error logging day:', err);
            throw err;
        }
    };

    const handleDeleteLog = async (challengeId: string, logId: string) => {
        try {
            const res = await api.deleteChallengeLog(challengeId, logId);
            if (res && res.challenge) {
                syncUpdatedChallenge(res.challenge);
            }
        } catch (err: any) {
            console.error('Error deleting log:', err);
            throw err;
        }
    };

    const findChallengeById = (challengeId: string) =>
        challenges.find((c) => (c.id || c._id) === challengeId) ||
        privateChallenges.find((c) => (c.id || c._id) === challengeId);

    return {
        challenges,
        privateChallenges,
        selectedChallenge,
        setSelectedChallenge,
        loading,
        error,
        fetchChallenges,
        fetchPrivateChallenges,
        clearPrivateChallenges,
        createChallenge: handleCreateChallenge,
        updateChallenge: handleUpdateChallenge,
        deleteChallenge: handleDeleteChallenge,
        toggleChallengePrivate: handleToggleChallengePrivate,
        logDay: handleLogDay,
        deleteLog: handleDeleteLog,
        startNextSprint: async (
            challengeId: string,
            sprintData: {
                title: string;
                targetDays: number;
                startDate: string;
                targetEndDate?: string;
                rule?: string;
            }
        ) => {
            const current = findChallengeById(challengeId);
            if (!current) return;

            const existingSprints = current.sprints || [];
            const newSprintId = `sprint_${Date.now()}`;
            const newSprint = {
                id: newSprintId,
                phaseNumber: existingSprints.length + 1,
                title: sprintData.title,
                targetDays: sprintData.targetDays,
                startDate: sprintData.startDate,
                targetEndDate: sprintData.targetEndDate,
                rule: sprintData.rule,
                status: 'active' as const,
                logs: [],
                createdAt: new Date().toISOString(),
            };

            const updatedSprints = [...existingSprints, newSprint];
            return await handleUpdateChallenge(challengeId, {
                sprints: updatedSprints,
                currentSprintId: newSprintId,
                status: 'active',
            });
        },
        completeSprint: async (
            challengeId: string,
            sprintId: string,
            retrospective: {
                completedAt: string;
                summary: string;
                score?: number;
                keyLearnings?: string;
            },
            markChallengeCompleted?: boolean
        ) => {
            const current = findChallengeById(challengeId);
            if (!current || !current.sprints) return;

            const updatedSprints = current.sprints.map((s) => {
                if (s.id === sprintId) {
                    return {
                        ...s,
                        status: 'completed' as const,
                        retrospective,
                        updatedAt: new Date().toISOString(),
                    };
                }
                return s;
            });

            const updates: Partial<Challenge> = {
                sprints: updatedSprints,
            };

            if (markChallengeCompleted) {
                updates.status = 'completed';
            }

            return await handleUpdateChallenge(challengeId, updates);
        },
        updateSprintRule: async (challengeId: string, sprintId: string, rule: string) => {
            const current = findChallengeById(challengeId);
            if (!current || !current.sprints) return;

            const updatedSprints = current.sprints.map((s) => {
                if (s.id === sprintId) {
                    return {
                        ...s,
                        rule,
                        updatedAt: new Date().toISOString(),
                    };
                }
                return s;
            });

            return await handleUpdateChallenge(challengeId, {
                sprints: updatedSprints,
            });
        },
    };
}
