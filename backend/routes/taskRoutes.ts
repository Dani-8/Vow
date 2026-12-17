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
