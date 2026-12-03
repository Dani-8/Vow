import { Challenge, Task, TaskMap } from '../types';

export const slugifyText = (text: string): string => {
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
};

// -------------------- Tasks --------------------

export const getTaskSlug = (task: Task): string => {
    const shortId = task._id ? task._id.replace(/^task_/, '').slice(-5) : '';
    if (!task.title) return task._id;
    const slug = slugifyText(task.title);
    return slug ? (shortId ? `${slug}-${shortId}` : slug) : task._id;
};

export const findTaskBySlugParam = (tasks: Task[], param: string): Task | undefined => {
    const paramLower = param.toLowerCase();
    return tasks.find(
        (t) =>
            t._id === param ||
            getTaskSlug(t).toLowerCase() === paramLower ||
            t.title.toLowerCase() === paramLower ||
            slugifyText(t.title) === paramLower
    );
};

// -------------------- Challenges --------------------

export const getChallengeSlug = (challenge: Challenge): string => {
    const rawId = challenge.id || challenge._id || '';
    const shortId = rawId.replace(/^challenge_/, '').slice(-5);
    if (!challenge.title) return rawId;
    const slug = slugifyText(challenge.title);
    return slug ? (shortId ? `${slug}-${shortId}` : slug) : rawId;
};

export const findChallengeBySlugParam = (
    challenges: Challenge[],
    param: string
): Challenge | undefined => {
    const paramLower = param.toLowerCase();
    return challenges.find((c) => {
        const rawId = (c.id || c._id || '').toLowerCase();
        return (
            (c.id && c.id.toLowerCase() === paramLower) ||
            (c._id && c._id.toLowerCase() === paramLower) ||
            getChallengeSlug(c).toLowerCase() === paramLower ||
            (c.title && slugifyText(c.title) === paramLower) ||
            (c.title && c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === paramLower) ||
            (rawId && paramLower.endsWith(`-${rawId.slice(-5)}`))
        );
    });
};

// -------------------- Task Maps --------------------

export const generateRandom5CharId = (): string => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let id = '';
    for (let i = 0; i < 5; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
};

export const hashStringTo5CharId = (str: string): string => {
    let hash = 5381;
    for (let i = 0; i < str.length; i++) {
        hash = (hash * 33) ^ str.charCodeAt(i);
    }
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    let val = Math.abs(hash);
    for (let i = 0; i < 5; i++) {
        result += chars[(val + i * 13) % chars.length];
        val = Math.floor(val / chars.length) + (str.charCodeAt(i % str.length) || 1);
    }
    return result;
};

export const getMapShortId = (map: TaskMap | string): string => {
    const idStr = typeof map === 'string' ? map : map.id || '';
    const nameStr = typeof map === 'string' ? '' : (map.name || '').toLowerCase().trim();
    const cleaned = idStr.replace(/^map-/, '').trim().toLowerCase();

    if (/^[a-z0-9]{5}$/.test(cleaned) && !/^\d+$/.test(cleaned)) {
        return cleaned;
    }

    if (cleaned.length >= 5) {
        const tail = cleaned.slice(-5);
        if (/^[a-z0-9]{5}$/.test(tail) && !/^\d+$/.test(tail)) {
            return tail;
        }
    }

    return hashStringTo5CharId(`${idStr}_${nameStr}`);
};

export const generateShortAlphanumericId = (seed?: string): string => {
    if (seed) return getMapShortId(seed);
    return generateRandom5CharId();
};

export const getMapSlug = (map: TaskMap): string => {
    const shortId = getMapShortId(map);
    if (!map.name) return map.id;
    const slug = slugifyText(map.name);
    return slug ? `${slug}-${shortId}` : map.id;
};

export const normalizeTaskMaps = (loaded: TaskMap[]): TaskMap[] => {
    return loaded
        .filter((m) => !!m && !!m.name)
        .map((m) => {
            const shortId = getMapShortId(m);
            const stripped = m.id.replace(/^map-/, '');
            const hasProperId =
                m.id.startsWith('map-') &&
                /^[a-z0-9]{5}$/i.test(stripped) &&
                !/^\d+$/.test(stripped);
            return {
                ...m,
                id: hasProperId ? m.id : `map-${shortId}`,
            };
        });
};

export const findMapBySlugParam = (
    maps: TaskMap[],
    param: string | null
): TaskMap | null => {
    if (!param) return null;
    const paramLower = param.toLowerCase();
    return (
        maps.find((m) => {
            const titleSlug = slugifyText(m.name);
            const shortId = getMapShortId(m).toLowerCase();
            const directSlug = `${titleSlug}-${shortId}`;

            return (
                m.id.toLowerCase() === paramLower ||
                paramLower === directSlug ||
                paramLower.endsWith(`-${shortId}`) ||
                paramLower === shortId
            );
        }) || null
    );
};
