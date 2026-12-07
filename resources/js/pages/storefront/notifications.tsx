import { Head, router } from '@inertiajs/react';
import { Bell, CheckCheck, Package, Tag, type LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Card } from '@/components/ui/card';
import { ACCOUNT_ENDPOINTS } from '@/config/account';
import { DEMO_PAGE_SKELETON_MS } from '@/config/sample/motion';
import { SAMPLE_NOTIFICATIONS } from '@/config/sample/sample-more';
import { BACKEND_ENABLED } from '@/config/storefront';
import { timeAgo } from '@/lib/date';
import { cn } from '@/lib/utils';
import type { AppNotification, NotificationType } from '@/types/account';

import { DeferredSection } from '@/components/storefront/deferred-section';
import { EmptyState } from '@/components/storefront/empty-state';
import { FocusPageShell } from '@/components/storefront/focus-page-shell';
import { IconBadge } from '@/components/storefront/icon-badge';
import { NotificationListSkeleton } from '@/components/storefront/page-skeletons';
import { PageAction } from '@/components/storefront/page-action';
import { PageHeading } from '@/components/storefront/page-heading';

type NotificationsPageProps = { notifications?: AppNotification[] };

const ICONS: Record<NotificationType, LucideIcon> = {
    order: Package,
    offer: Tag,
    system: Bell,
};

export default function NotificationsPage({ notifications = SAMPLE_NOTIFICATIONS }: NotificationsPageProps) {
    const [items, setItems] = useState<AppNotification[]>(notifications);

    useEffect(() => setItems(notifications), [notifications]);

    const unread = items.filter((n) => !n.read).length;

    const markAllRead = () => {
        const previous = items;
        setItems((prev) => prev.map((n) => ({ ...n, read: true })));
        if (BACKEND_ENABLED) {
            router.post(
                ACCOUNT_ENDPOINTS.notificationsReadAll,
                {},
                { preserveScroll: true, preserveState: true, onError: () => setItems(previous) },
            );
        }
    };

    const open = (notification: AppNotification) => {
        setItems((prev) => prev.map((n) => (n.id === notification.id ? { ...n, read: true } : n)));

        const go = () => {
            if (notification.href) router.visit(notification.href);
        };

        if (BACKEND_ENABLED && !notification.read) {
            router.post(
                `${ACCOUNT_ENDPOINTS.notifications}/${notification.id}/read`,
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: go,
                    onError: () =>
                        setItems((prev) => prev.map((n) => (n.id === notification.id ? { ...n, read: false } : n))),
                },
            );
        } else {
            go();
        }
    };

    return (
        <FocusPageShell
            title="Notifications"
            backHref="/account"
            actions={
                <PageAction
                    mode="icon"
                    label="Mark all as read"
                    ariaLabel="Mark all as read"
                    icon={CheckCheck}
                    onClick={markAllRead}
                    disabled={unread === 0}
                />
            }
        >
            <Head title="Notifications - Mobile Bazar" />

            <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
                <PageHeading
                    title="Notifications"
                    desktopOnly
                    actions={
                        <PageAction
                            label="Mark all as read"
                            icon={CheckCheck}
                            onClick={markAllRead}
                            disabled={unread === 0}
                            variant="outline"
                        />
                    }
                />

                <DeferredSection
                    data="notifications"
                    demoMs={DEMO_PAGE_SKELETON_MS}
                    fallback={<NotificationListSkeleton />}
                >
                    {items.length > 0 ? (
                        <Card className="gap-0 divide-y overflow-hidden rounded-2xl py-0 shadow-none">
                            {items.map((n) => {
                                const Icon = ICONS[n.type];
                                return (
                                    <button
                                        key={n.id}
                                        type="button"
                                        onClick={() => open(n)}
                                        className={cn(
                                            'hover:bg-muted/50 flex w-full items-start gap-3 p-4 text-left transition-colors',
                                            !n.read && 'bg-primary/5',
                                        )}
                                    >
                                        <IconBadge icon={Icon} size="md" />

                                        <span className="min-w-0 flex-1">
                                            <span className="flex items-start justify-between gap-2">
                                                <span className={cn('text-sm', n.read ? 'font-medium' : 'font-semibold')}>
                                                    {n.title}
                                                </span>
                                                <span className="text-muted-foreground shrink-0 text-xs">{timeAgo(n.at)}</span>
                                            </span>
                                            <span className="text-muted-foreground mt-0.5 line-clamp-2 block text-sm">
                                                {n.body}
                                            </span>
                                        </span>

                                        {!n.read && (
                                            <span aria-label="Unread" className="bg-primary mt-1.5 size-2 shrink-0 rounded-full" />
                                        )}
                                    </button>
                                );
                            })}
                        </Card>
                    ) : (
                        <EmptyState
                            icon={Bell}
                            title="No notifications yet"
                            description="Order updates and offers will show up here."
                        />
                    )}
                </DeferredSection>
            </div>
        </FocusPageShell>
    );
}
