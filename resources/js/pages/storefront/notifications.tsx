import { Head, router } from '@inertiajs/react';
import { Bell, CheckCheck, Package, Tag, type LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ACCOUNT_ENDPOINTS } from '@/config/account';
import { DEMO_PAGE_SKELETON_MS } from '@/config/motion';
import { SAMPLE_NOTIFICATIONS } from '@/config/sample-more';
import { BACKEND_ENABLED } from '@/config/storefront';
import FocusLayout from '@/layouts/focus-layout';
import { timeAgo } from '@/lib/date';
import { cn } from '@/lib/utils';
import type { AppNotification, NotificationType } from '@/types/account';

import { DeferredSection } from '../useable-components/deferred-section';
import { EmptyState } from '../useable-components/empty-state';
import { HeaderIconButton } from '../useable-components/focus-header';
import { NotificationListSkeleton } from '../useable-components/page-skeletons';
import { PageHeading } from '../useable-components/page-heading';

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
        setItems((prev) => prev.map((n) => ({ ...n, read: true })));
        if (BACKEND_ENABLED) {
            router.post(ACCOUNT_ENDPOINTS.notificationsReadAll, {}, { preserveScroll: true, preserveState: true });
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
                { preserveScroll: true, preserveState: true, onSuccess: go },
            );
        } else {
            go();
        }
    };

    return (
        <FocusLayout
            title="Notifications"
            backHref="/account"
            actions={
                <HeaderIconButton aria-label="Mark all as read" disabled={unread === 0} onClick={markAllRead}>
                    <CheckCheck className="size-5" />
                </HeaderIconButton>
            }
        >
            <Head title="Notifications - Mobile Bazar" />

            <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
                <PageHeading
                    title="Notifications"
                    className="hidden lg:flex"
                    actions={
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="rounded-full"
                            disabled={unread === 0}
                            onClick={markAllRead}
                        >
                            <CheckCheck className="size-4" />
                            Mark all as read
                        </Button>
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
                                        <span className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-full">
                                            <Icon className="size-5" />
                                        </span>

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
        </FocusLayout>
    );
}