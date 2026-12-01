import { Router, Request, Response } from 'express';
import { buildInitialFeedPosts, BackendFeedPost } from '../initialData/feed/initialFeedPosts.js';

export type { BackendFeedPost };

const router = Router();

// In-memory feed posts store initialized from backend/initialData/feed
let feedPostsStore: BackendFeedPost[] = buildInitialFeedPosts();

// GET /api/feed - get all posts
router.get('/', (req: Request, res: Response) => {
    return res.json({ posts: feedPostsStore });
});
