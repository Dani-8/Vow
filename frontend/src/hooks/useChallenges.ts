import { useState, useEffect, useCallback } from 'react';
import { api, getStoredPin } from '../api';
import { Challenge, User } from '../types';

export function useChallenges(user: User | null, isPrivateUnlocked: boolean = false) {
    const [challenges, setChallenges] = useState<Challenge[]>([]);
    const [privateChallenges, setPrivateChallenges] = useState<Challenge[]>([]);
    const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);