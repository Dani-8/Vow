import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { Task } from '../models/Task.js';
import { User } from '../models/User.js';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth.js';
import { calculateTaskEffectiveStreak, registerTaskCompletion, calculateMasterStreak } from '../utils/streaks.js';
