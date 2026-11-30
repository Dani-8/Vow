export function daysAgo(days: number, baseDate: Date = new Date()): Date {
    const d = new Date(baseDate);
    d.setDate(d.getDate() - days);
    return d;
}

export function daysFromNow(days: number, baseDate: Date = new Date()): Date {
    const d = new Date(baseDate);
    d.setDate(d.getDate() + days);
    return d;
}

export function toDateISO(date: Date): string {
    return date.toISOString().split('T')[0];
}

export function formatShortDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
    });
}

export function formatFullDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}
