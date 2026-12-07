import { Head } from '@inertiajs/react';
import { Package } from 'lucide-react';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { ORDER_FILTERS } from '@/config/commerce';
import { DEMO_PAGE_SKELETON_MS } from '@/config/sample/motion';
import { SAMPLE_ORDERS } from '@/config/sample/sample-commerce';
import FocusLayout from '@/layouts/focus-layout';
import type { Order } from '@/types/commerce';

import { AnimatedItem, AnimatedList } from '@/components/storefront/animated-list';
import { DeferredSection } from '@/components/storefront/deferred-section';
import { EmptyState } from '@/components/storefront/empty-state';
import { HorizontalScroller } from '@/components/storefront/horizontal-scroller';
import { OrderCard } from '@/components/storefront/order-card';
import { OrderListSkeleton } from '@/components/storefront/page-skeletons';
import { PageHeading } from '@/components/storefront/page-heading';

type OrdersPageProps = { orders?: Order[] };

export default function OrdersPage({ orders = SAMPLE_ORDERS }: OrdersPageProps) {
    const [filter, setFilter] = useState('all');

    const visible = useMemo(() => {
        const statuses = ORDER_FILTERS.find((f) => f.value === filter)?.statuses;
        return statuses ? orders.filter((o) => statuses.includes(o.status)) : orders;
    }, [orders, filter]);

    return (
        <FocusLayout title="My orders" backHref="/account">
            <Head title="My orders - Mobile Bazar" />

            <div className="flex flex-col gap-5">
                <PageHeading title="My orders" desktopOnly />

                <DeferredSection data="orders" demoMs={DEMO_PAGE_SKELETON_MS} fallback={<OrderListSkeleton />}>
                    <div className="flex flex-col gap-5">
                        {orders.length > 0 && (
                            <>
                                <p className="text-muted-foreground -mt-2 text-sm">
                                    {orders.length} {orders.length === 1 ? 'order' : 'orders'}
                                </p>

                                <HorizontalScroller className="gap-2 pb-1">
                                    {ORDER_FILTERS.map((f) => (
                                        <Button
                                            key={f.value}
                                            type="button"
                                            size="sm"
                                            variant={filter === f.value ? 'default' : 'outline'}
                                            aria-pressed={filter === f.value}
                                            onClick={() => setFilter(f.value)}
                                            className="shrink-0 rounded-full"
                                        >
                                            {f.label}
                                        </Button>
                                    ))}
                                </HorizontalScroller>
                            </>
                        )}

                        {visible.length > 0 ? (
                            <AnimatedList className="grid gap-3 md:grid-cols-2 md:gap-4">
                                {visible.map((order) => (
                                    <AnimatedItem key={order.id}>
                                        <OrderCard order={order} />
                                    </AnimatedItem>
                                ))}
                            </AnimatedList>
                        ) : (
                            <EmptyState
                                icon={Package}
                                title={orders.length === 0 ? 'No orders yet' : 'No orders here'}
                                description={
                                    orders.length === 0
                                        ? 'When you place an order, you will see it here.'
                                        : 'Try another filter to see your other orders.'
                                }
                                action={orders.length === 0 ? { label: 'Start shopping', href: '/products' } : undefined}
                            />
                        )}
                    </div>
                </DeferredSection>
            </div>
        </FocusLayout>
    );
}