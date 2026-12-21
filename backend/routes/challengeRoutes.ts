import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { Challenge, IChallengeLog } from '../models/Challenge.js';
import { User } from '../models/User.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';

const router = Router();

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

// Get all visible (public) challenges for the authenticated user
router.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const rawChallenges = await Challenge.find({ userId: req.userId, isPrivate: false });
        const challenges = rawChallenges.map((c) => c.toObject());
        return res.json({ challenges });
    } catch (err: any) {
        console.error('Error fetching challenges:', err);
        return res.status(500).json({ error: 'Failed to fetch challenges' });
    }
});

// Get private challenges (Locked behind PIN)
router.post('/private-list', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const pinVerified = await verifyPinHeader(req, res);
        if (!pinVerified) return;

        const rawChallenges = await Challenge.find({ userId: req.userId, isPrivate: true });
        const challenges = rawChallenges.map((c) => c.toObject());
        return res.json({ challenges });
    } catch (err: any) {
        console.error('Error fetching private challenges:', err);
        return res.status(500).json({ error: 'Failed to fetch private challenges' });
    }
});

// Get a single challenge by ID
router.get('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const challenge = await Challenge.findOne({ id: req.params.id, userId: req.userId });
        if (!challenge) {
            return res.status(404).json({ error: 'Challenge not found' });
        }

        if (challenge.isPrivate) {
            const pinVerified = await verifyPinHeader(req, res);
            if (!pinVerified) return;
        }

        return res.json({ challenge: challenge.toObject() });
    } catch (err: any) {
        console.error('Error fetching challenge:', err);
        return res.status(500).json({ error: 'Failed to fetch challenge' });
    }
});

// Create a new challenge
router.post('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const {
            id,
            title,
            description,
            category,
            color,
            icon,
            targetDays,
            startDate,
            targetEndDate,
            rule,
            consequenceOfSkipping,
            consequencesOfSkipping,
            tags,
            status,
            logs,
            sprints,
            currentSprintId,
            isPrivate,
        } = req.body;

        if (!title || typeof title !== 'string') {
            return res.status(400).json({ error: 'Challenge title is required' });
        }

        if (isPrivate) {
            const pinVerified = await verifyPinHeader(req, res);
            if (!pinVerified) return;
        }

        const consequences = Array.isArray(consequencesOfSkipping)
            ? consequencesOfSkipping
            : (consequenceOfSkipping ? [consequenceOfSkipping] : []);

        const created = await Challenge.create({
            id,
            userId: req.userId,
            title: title.trim(),
            description: description || '',
            category: category || 'engineering',
            color: color || 'purple',
            icon: icon || 'target',
            targetDays: Number(targetDays) || 30,
            startDate: startDate || new Date().toISOString(),
            targetEndDate,
            rule: rule || '',
            consequenceOfSkipping: consequenceOfSkipping || (consequences[0] || ''),
            consequencesOfSkipping: consequences,
            tags: Array.isArray(tags) ? tags : [],
            status: status || 'active',
            logs: Array.isArray(logs) ? logs : [],
            sprints: Array.isArray(sprints) ? sprints : [],
            currentSprintId,
            isPrivate: !!isPrivate,
        });

        return res.status(201).json({ challenge: created.toObject() });
    } catch (err: any) {
        console.error('Error creating challenge:', err);
        return res.status(500).json({ error: 'Failed to create challenge' });
    }
});

// Update an existing challenge
router.put('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const challenge = await Challenge.findOne({ id: req.params.id, userId: req.userId });
        if (!challenge) {
            if (req.body.isPrivate) {
                const pinVerified = await verifyPinHeader(req, res);
                if (!pinVerified) return;
            }
            const created = await Challenge.create({
                id: req.params.id,
                userId: req.userId,
                ...req.body,
            });
            return res.json({ challenge: created.toObject() });
        }

        if (challenge.isPrivate) {
            const pinVerified = await verifyPinHeader(req, res);
            if (!pinVerified) return;
        }

        if (req.body.title !== undefined) challenge.title = String(req.body.title).trim();
        if (req.body.description !== undefined) challenge.description = String(req.body.description);
        if (req.body.category !== undefined) challenge.category = String(req.body.category);
        if (req.body.color !== undefined) challenge.color = String(req.body.color);
        if (req.body.icon !== undefined) challenge.icon = String(req.body.icon);
        if (req.body.targetDays !== undefined) challenge.targetDays = Number(req.body.targetDays);
        if (req.body.startDate !== undefined) challenge.startDate = String(req.body.startDate);
        if (req.body.targetEndDate !== undefined) challenge.targetEndDate = String(req.body.targetEndDate);
        if (req.body.rule !== undefined) challenge.rule = String(req.body.rule);
        if (req.body.consequencesOfSkipping !== undefined) {
            challenge.consequencesOfSkipping = Array.isArray(req.body.consequencesOfSkipping) ? req.body.consequencesOfSkipping : [];
            challenge.consequenceOfSkipping = challenge.consequencesOfSkipping[0] || '';
        } else if (req.body.consequenceOfSkipping !== undefined) {
            challenge.consequenceOfSkipping = String(req.body.consequenceOfSkipping);
            challenge.consequencesOfSkipping = challenge.consequenceOfSkipping ? [challenge.consequenceOfSkipping] : [];
        }
        if (Array.isArray(req.body.tags)) challenge.tags = req.body.tags;
        if (req.body.status !== undefined) challenge.status = req.body.status;
        if (Array.isArray(req.body.logs)) challenge.logs = req.body.logs;
        if (Array.isArray(req.body.sprints)) challenge.sprints = req.body.sprints;
        if (req.body.currentSprintId !== undefined) challenge.currentSprintId = req.body.currentSprintId;

        await challenge.save();
        return res.json({ challenge: challenge.toObject() });
    } catch (err: any) {
        console.error('Error updating challenge:', err);
        return res.status(500).json({ error: 'Failed to update challenge' });
    }
});

// Move challenge between public Challenges page and Growth Vault
router.post('/:id/toggle-private', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const pinVerified = await verifyPinHeader(req, res);
        if (!pinVerified) return;

        const challenge = await Challenge.findOne({ id: req.params.id, userId: req.userId });
        if (!challenge) {
            return res.status(404).json({ error: 'Challenge not found' });
        }

        challenge.isPrivate = !challenge.isPrivate;
        await challenge.save();

        return res.json({
            message: challenge.isPrivate ? 'Moved to Growth Vault' : 'Restored to Public Challenges',
            challenge: challenge.toObject(),
        });
    } catch (err: any) {
        console.error('Error toggling private status for challenge:', err);
        return res.status(500).json({ error: 'Failed to transfer challenge' });
    }
});

// Add or update a day log in a challenge
router.post('/:id/log', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const challenge = await Challenge.findOne({ id: req.params.id, userId: req.userId });
        if (!challenge) {
            return res.status(404).json({ error: 'Challenge not found' });
        }

        if (challenge.isPrivate) {
            const pinVerified = await verifyPinHeader(req, res);
            if (!pinVerified) return;
        }

        const { dayNumber, date, status, note, timeSpent, imageUrl, sprintId } = req.body;
        const targetDay = Number(dayNumber) || 1;
        const logDate = date || new Date().toISOString().split('T')[0];
        const logStatus = status || 'completed';

        const existingIndex = challenge.logs.findIndex((l) => Number(l.dayNumber) === targetDay);

        const newLog: IChallengeLog = {
            id: existingIndex >= 0 ? challenge.logs[existingIndex].id : `log_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
            dayNumber: targetDay,
            date: logDate,
            status: logStatus,
            note: note || '',
            timeSpent: timeSpent || '',
            imageUrl: imageUrl || '',
            createdAt: existingIndex >= 0 ? challenge.logs[existingIndex].createdAt : new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        if (existingIndex >= 0) {
            challenge.logs[existingIndex] = newLog;
        } else {
            challenge.logs.unshift(newLog);
        }

        // Also sync log to target sprint if sprints exist
        const targetSprintId = sprintId || challenge.currentSprintId || (challenge.sprints && challenge.sprints.length > 0 ? challenge.sprints[challenge.sprints.length - 1].id : undefined);
        if (targetSprintId && Array.isArray(challenge.sprints)) {
            challenge.sprints = challenge.sprints.map((s: any) => {
                if (s.id === targetSprintId) {
                    const sLogs = Array.isArray(s.logs) ? s.logs : [];
                    const sIdx = sLogs.findIndex((l: any) => Number(l.dayNumber) === targetDay);
                    const newSLogs = [...sLogs];
                    if (sIdx >= 0) {
                        newSLogs[sIdx] = newLog;
                    } else {
                        newSLogs.unshift(newLog);
                    }
                    newSLogs.sort((a: any, b: any) => Number(b.dayNumber) - Number(a.dayNumber));
                    return { ...s, logs: newSLogs, updatedAt: new Date().toISOString() };
                }
                return s;
            });
        }

        // Sort logs descending by dayNumber
        challenge.logs.sort((a, b) => Number(b.dayNumber) - Number(a.dayNumber));

        await challenge.save();
        return res.json({ challenge: challenge.toObject(), log: newLog });
    } catch (err: any) {
        console.error('Error logging day for challenge:', err);
        return res.status(500).json({ error: 'Failed to log day' });
    }
});

// Delete a day log
router.delete('/:id/log/:logId', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const challenge = await Challenge.findOne({ id: req.params.id, userId: req.userId });
        if (!challenge) {
            return res.status(404).json({ error: 'Challenge not found' });
        }

        if (challenge.isPrivate) {
            const pinVerified = await verifyPinHeader(req, res);
            if (!pinVerified) return;
        }

        const logId = req.params.logId;
        challenge.logs = challenge.logs.filter((l) => l.id !== logId && String(l.dayNumber) !== logId);

        if (Array.isArray(challenge.sprints)) {
            challenge.sprints = challenge.sprints.map((s: any) => {
                if (Array.isArray(s.logs)) {
                    return {
                        ...s,
                        logs: s.logs.filter((l: any) => l.id !== logId && String(l.dayNumber) !== logId),
                    };
                }
                return s;
            });
        }

        await challenge.save();

        return res.json({ challenge: challenge.toObject() });
    } catch (err: any) {
        console.error('Error deleting log:', err);
        return res.status(500).json({ error: 'Failed to delete log' });
    }
});

// Delete an entire challenge
router.delete('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
    try {
        const challenge = await Challenge.findOne({ id: req.params.id, userId: req.userId });
        if (challenge?.isPrivate) {
            const pinVerified = await verifyPinHeader(req, res);
            if (!pinVerified) return;
        }
        await Challenge.deleteOne({ id: req.params.id, userId: req.userId });
        return res.json({ success: true });
    } catch (err: any) {
        console.error('Error deleting challenge:', err);
        return res.status(500).json({ error: 'Failed to delete challenge' });
    }
});

export default router;
