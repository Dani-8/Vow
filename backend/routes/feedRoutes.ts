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

// POST /api/feed - create a new post
router.post('/', (req: Request, res: Response) => {
    const { authorName, authorBadge, category, title, content, tags } = req.body;

    if (!title || !content) {
        return res.status(400).json({ error: 'Title and content are required' });
    }

    const newPost: BackendFeedPost = {
        id: `post_${Date.now()}`,
        authorName: authorName || 'Anonymous Builder',
        authorBadge: authorBadge || 'Community Member',
        category: category || 'formula',
        title: title.trim(),
        content: content.trim(),
        likesCount: 1,
        savesCount: 0,
        createdAt: new Date().toISOString(),
        tags: Array.isArray(tags) && tags.length > 0 ? tags : ['mindset', category || 'formula'],
    };

    feedPostsStore.unshift(newPost);
    return res.status(201).json({ post: newPost });
});

