import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { authenticateToken, generateToken, AuthenticatedRequest } from '../middleware/auth.js';
import { seedInitialWorkspaceForUser } from '../initialData/seedUserWorkspace.js';
