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

    return (
        <div className="space-y-6 pb-12">
            {/* 3-Tab Navigator */}
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-3">
                <div className="flex items-center space-x-2 neu-inset p-1.5 rounded-2xl bg-[#E0E5EC]/90 border border-white/60">
                    {STATS_TABS.map(({ id, label, icon: Icon }) => {
                        const isActive = activeTab === id;
                        return (
                            <button
                                key={id}
                                onClick={() => setActiveTab(id)}
                                className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-black transition-all ${
                                    isActive
                                        ? 'neu-button text-[#549acb] bg-[#E0E5EC]'
                                        : 'text-[#717699] hover:text-[#1a1c35]'
                                }`}
                            >
                                <Icon className="w-4 h-4" />
                                <span>{label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* TAB 1: OVERVIEW HUB */}
            {activeTab === 'overview' && (
                <StatsOverviewTab
                    overview={overview}
                    heatmapActivities={heatmapActivities}
                    challenges={publicChallenges}
                    taskMaps={taskMaps}
                    onSelectTab={(tab) => setActiveTab(tab)}
                    onNavigateToView={onNavigateToView}
                />
            )}

            {/* TAB 2: DEEP ANALYTICS & RADAR */}
            {activeTab === 'analytics' && (
                <StatsDeepAnalyticsTab
                    categories={categoryDistribution}
                    heatmapActivities={heatmapActivities}
                    overview={overview}
                    tasks={publicTasks}
                    challenges={publicChallenges}
                    taskMaps={taskMaps}
                />
            )}

            {/* TAB 3: STREAK RECORDS */}
            {activeTab === 'streaks' && (
                <StatsStreakRecordsTab tasks={publicTasks} stats={stats} />
            )}
        </div>
    );
};
