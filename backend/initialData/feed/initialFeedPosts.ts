import { daysAgo } from '../dateHelpers.js';

export interface BackendFeedPost {
    id: string;
    authorName: string;
    authorBadge?: string;
    category: 'formula' | 'win' | 'insight' | 'discipline' | 'story';
    title: string;
    content: string;
    likesCount: number;
    savesCount: number;
    createdAt: string;
    tags: string[];
}

export function buildInitialFeedPosts(baseDate: Date = new Date()): BackendFeedPost[] {
    return [
        {
            id: 'post_transformation_story',
            authorName: 'David K.',
            authorBadge: 'From Burnout to Mastery',
            category: 'story',
            title: 'How I Rebuilt My Career and Focus from Complete Scratch in 6 Months',
            content: `Six months ago, I was completely overwhelmed. I had 15 different unfinished side projects, zero daily routine, and felt guilty every evening looking at my untouched todo lists. I would open social media to numb the anxiety, which only made it worse.

The turning point was realizing that motivation is a myth—systems are everything. I started using Vow to lock in just ONE non-negotiable 45-minute focus block per day before checking any messages. 

When you track every sprint without lying to yourself, small compounding gains kick in. That single 45-minute daily block turned into shipping my first production SaaS, losing 18 pounds by tracking daily workouts, and hitting a 90-day unbroken streak. 
