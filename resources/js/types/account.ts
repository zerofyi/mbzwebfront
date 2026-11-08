export type NotificationType = 'order' | 'offer' | 'system';

export type AppNotification = {
    id: number;
    type: NotificationType;
    title: string;
    body: string;
    /** ISO date string. */
    at: string;
    read: boolean;
    /** Where the notification leads when tapped. */
    href?: string | null;
};