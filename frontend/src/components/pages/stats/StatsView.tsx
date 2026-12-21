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
