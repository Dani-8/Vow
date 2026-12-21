import React, { useState, useEffect, useMemo } from 'react';
import { MasterStreakStats, Task, Challenge, TaskMap } from '../../../types';
import { api } from '../../../api';
import { StatsOverviewTab } from './tabs/overview/StatsOverviewTab';
import { StatsDeepAnalyticsTab } from './tabs/deepAnalytics/StatsDeepAnalyticsTab';
import { StatsStreakRecordsTab } from './tabs/streakRecords/StatsStreakRecordsTab';
import { LayoutDashboard, BarChart3, Trophy } from 'lucide-react';
import {
    calculateEcosystemOverview,
    generateActivityHeatmap,
    calculateCategoryDistribution,
} from './statsHelpers';

interface StatsViewProps {
    stats: MasterStreakStats | null;
    tasks: Task[];
    challenges?: Challenge[];
    onNavigateToView?: (
        view: 'home' | 'landing' | 'visible' | 'private' | 'stats' | 'auth' | 'task-map' | 'challenges' | 'challenge-detail',
        param?: string
    ) => void;
}

export type StatsTab = 'overview' | 'analytics' | 'streaks';

interface TabItem {
    id: StatsTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
}

const STATS_TABS: TabItem[] = [
    { id: 'overview', label: 'Overview Hub', icon: LayoutDashboard },
    { id: 'analytics', label: 'Deep Analytics', icon: BarChart3 },
    { id: 'streaks', label: 'Streak Records', icon: Trophy },
];

export const StatsView: React.FC<StatsViewProps> = ({
    stats,
    tasks,
    challenges = [],
    onNavigateToView,
}) => {
    const [activeTab, setActiveTab] = useState<StatsTab>('overview');
    const [taskMaps, setTaskMaps] = useState<TaskMap[]>([]);

    const publicTasks = useMemo(() => tasks.filter((t) => !t.isPrivate), [tasks]);
    const publicChallenges = useMemo(() => challenges.filter((c) => !c.isPrivate), [challenges]);

    // Fetch task maps for roadmap metrics
    useEffect(() => {
        api.getTaskMaps()
            .then((res) => {
                if (res.maps && Array.isArray(res.maps)) {
                    setTaskMaps(res.maps);
                }
            })
            .catch((err) => {
                console.warn('Could not fetch task maps for stats overview:', err);
            });
    }, []);

    // 1. Ecosystem Overview (Metrics & Consistency)
    const overview = useMemo(
        () => calculateEcosystemOverview(publicTasks, publicChallenges, taskMaps, stats),
        [publicTasks, publicChallenges, taskMaps, stats]
    );

    // 2. Heatmap Activities (Full 52 weeks / 365 days)
    const heatmapActivities = useMemo(
        () => generateActivityHeatmap(publicTasks, publicChallenges, 52),
        [publicTasks, publicChallenges]
    );

    // 3. Category & Focus Distribution
    const categoryDistribution = useMemo(
        () => calculateCategoryDistribution(publicTasks, publicChallenges, taskMaps),
        [publicTasks, publicChallenges, taskMaps]
    );
