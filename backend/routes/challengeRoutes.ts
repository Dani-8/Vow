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
