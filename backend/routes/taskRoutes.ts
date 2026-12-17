import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { Task } from '../models/Task.js';
import { User } from '../models/User.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';
import { calculateTaskEffectiveStreak, registerTaskCompletion, calculateMasterStreak } from '../utils/streaks.js';

const router = Router();

// Middleware helper to check PIN for private section access
async function verifyPinHeader(req: AuthenticatedRequest, res: Response): Promise<boolean> {
    const pin = req.headers['x-private-pin'] as string;
    if (!pin) {
        res.status(403).json({ error: 'Private section access requires PIN authentication' });
        return false;
    }

    const user = await User.findById(req.userId);
    if (!user || !user.pinHash) {
        res.status(400).json({ error: 'Personal growth section PIN not set up' });
        return false;
    }

    const isMatch = await bcrypt.compare(pin, user.pinHash);
    if (!isMatch) {
        res.status(401).json({ error: 'Invalid PIN for personal growth area' });
        return false;
    }

    return true;
}

// Get visible (public) tasks
router.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const rawTasks = await Task.find({ userId: req.userId, isPrivate: false });

        const tasks = rawTasks.map((t) => {
            const streakInfo = calculateTaskEffectiveStreak(t);
            return {
                ...t.toObject(),
                effectiveCurrentStreak: streakInfo.currentStreak,
                effectiveBestStreak: streakInfo.bestStreak,
                completedToday: streakInfo.completedToday,
                missedPreviousDays: streakInfo.missedPreviousDays,
            };
        });

        return res.json({ tasks });
    } catch (err: any) {
        console.error('Error getting tasks:', err);
        return res.status(500).json({ error: 'Failed to fetch tasks' });
    }
});

// Master Streak & Overall Stats
router.get('/stats/master', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const publicTasks = await Task.find({ userId: req.userId, isPrivate: false });

        const stats = calculateMasterStreak(publicTasks);

        return res.json({
            masterStreak: stats.masterStreak,
            activeToday: stats.activeToday,
            totalCheckIns: stats.totalCheckIns,
            completedDaysSet: stats.completedDaysSet,
            totalTasks: publicTasks.filter((t) => !t.isHabit).length,
            totalHabits: publicTasks.filter((t) => t.isHabit).length,
        });
    } catch (err: any) {
        console.error('Error fetching master stats:', err);
        return res.status(500).json({ error: 'Failed to compute stats' });
    }
});

// Direct Daily Check-in from Master Streak banner
