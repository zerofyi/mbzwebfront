import { Head, Link } from '@inertiajs/react';
import { Download, HelpCircle, RotateCcw, XCircle } from 'lucide-react'; // CHANGED: added RotateCcw
import { useEffect, useState, type ReactNode } from 'react';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CANCELLABLE, COMMERCE_ENDPOINTS, paymentLabel } from '@/config/commerce';
import { EXTRAS_ENDPOINTS } from '@/config/extras'; // CHANGED: new import
import { SAMPLE_ORDERS } from '@/config/sample-commerce';
import { useAccountActions } from '@/hooks/use-account-actions';
import FocusLayout from '@/layouts/focus-layout';
import { formatDate } from '@/lib/date';
import type { Order, OrderStatus } from '@/types/commerce';

import { AddressDetails } from '../useable-components/address-card';
import { Breadcrumbs } from '../useable-components/breadcrumbs';
import { LineItem } from '../useable-components/line-item';
import { OrderStatusBadge } from '../useable-components/order-status-badge';
import { OrderTimeline } from '../useable-components/order-timeline';
import { PageHeading } from '../useable-components/page-heading';
import { PriceBreakdown } from '../useable-components/price-breakdown';

type OrderDetailProps = { order?: Order };

function Panel({ title, children }: { title: string; children: ReactNode }) {
    return (
        <Card className="gap-4 rounded-2xl p-4 shadow-none md:p-5">
            <h2 className="text-base font-semibold">{title}</h2>
            {children}
        </Card>
    );
}

export default function OrderDetailPage({ order = SAMPLE_ORDERS[1] }: OrderDetailProps) {
    const { cancelOrder } = useAccountActions();
    const [status, setStatus] = useState<OrderStatus>(order.status);
    const [cancelOpen, setCancelOpen] = useState(false);

    useEffect(() => setStatus(order.status), [order.status]);

    const cancelled = status === 'cancelled';
    const canCancel = CANCELLABLE.includes(status);
    const isPickup = order.deliveryMethod === 'pickup';

    const handleCancel = () =>
        cancelOrder(order.id, () => {
            setStatus('cancelled');
            setCancelOpen(false);
        });

    const mapsUrl = order.store
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${order.store.name} ${order.store.address}`)}`
        : '#';

    return (
        <FocusLayout title={`Order #${order.number}`} backHref={COMMERCE_ENDPOINTS.orders}>
            <Head title={`Order #${order.number} - Mobile Bazar`} />

            <div className="flex flex-col gap-5">
                <Breadcrumbs
                    items={[
                        { label: 'Account', href: '/account' },
                        { label: 'My orders', href: COMMERCE_ENDPOINTS.orders },
                        { label: `#${order.number}` },
                    ]}
                />

                <PageHeading title={`Order #${order.number}`} className="hidden lg:flex" />

                {/* Placed date + status (all screens) */}
                <div className="-mt-1 flex items-center justify-between gap-3">
                    <p className="text-muted-foreground text-sm">Placed on {formatDate(order.placedAt)}</p>
                    <OrderStatusBadge status={status} />
                </div>

                <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start lg:gap-8">
                    {/* Left */}
                    <div className="flex flex-col gap-4">
                        <Panel title={cancelled ? 'Order cancelled' : 'Order status'}>
                            {!cancelled && order.expectedBy && status !== 'delivered' && (
                                <p className="-mt-2 text-sm font-medium text-green-600">
                                    {isPickup ? 'Ready for pick-up by' : 'Arriving by'} {formatDate(order.expectedBy)}
                                </p>
                            )}
                            <OrderTimeline
                                steps={
                                    cancelled && order.status !== 'cancelled'
                                        ? [
                                              ...order.timeline.filter((s) => s.at),
                                              { label: 'Order cancelled', description: 'Refund will be processed shortly', at: new Date().toISOString() },
                                          ]
                                        : order.timeline
                                }
                            />
                        </Panel>

                        <Panel title={`Items (${order.items.reduce((n, i) => n + i.quantity, 0)})`}>
                            <div className="space-y-4">
                                {order.items.map((item) => (
                                    <LineItem key={item.id} {...item} />
                                ))}
                            </div>
                        </Panel>
                    </div>

                    {/* Right */}
                    <div className="flex flex-col gap-4 lg:sticky lg:top-24">
                        <Panel title={isPickup ? 'Pick-up store' : 'Delivery address'}>
                            {isPickup && order.store ? (
                                <div className="text-sm">
                                    <p className="font-semibold">{order.store.name}</p>
                                    <p className="text-muted-foreground mt-1">
                                        {order.store.address}, {order.store.city}
                                    </p>
                                    <Button asChild variant="outline" size="sm" className="mt-3 rounded-full">
                                        <a href={mapsUrl} target="_blank" rel="noreferrer">
                                            Get directions
                                        </a>
                                    </Button>
                                </div>
                            ) : order.address ? (
                                <AddressDetails address={order.address} />
                            ) : null}
                        </Panel>

                        <Panel title="Payment">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">{paymentLabel(order.paymentMethod)}</span>
                                <span className="font-medium capitalize">{order.paymentStatus}</span>
                            </div>
                            <PriceBreakdown
                                mrpTotal={order.mrpTotal}
                                discount={order.discount}
                                deliveryFee={order.deliveryFee}
                                total={order.total}
                            />
                        </Panel>

                        <div className="grid gap-2.5">
                            {/* CHANGED: new button, only for delivered orders */}
                            {status === 'delivered' && (
                                <Button asChild className="h-11 rounded-full">
                                    <Link href={EXTRAS_ENDPOINTS.returnRequest(order.id)}>
                                        <RotateCcw className="size-4" />
                                        Return or replace
                                    </Link>
                                </Button>
                            )}

                            {!cancelled && (
                                <Button asChild variant="outline" className="h-11 rounded-full">
                                    <a href={`${COMMERCE_ENDPOINTS.orders}/${order.id}/invoice`}>
                                        <Download className="size-4" />
                                        Download invoice
                                    </a>
                                </Button>
                            )}
                            <Button asChild variant="outline" className="h-11 rounded-full">
                                <Link href="/support">
                                    <HelpCircle className="size-4" />
                                    Need help with this order?
                                </Link>
                            </Button>

                            {canCancel && (
                                <AlertDialog open={cancelOpen} onOpenChange={setCancelOpen}>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="ghost" className="text-destructive hover:text-destructive h-11 rounded-full">
                                            <XCircle className="size-4" />
                                            Cancel order
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Cancel this order?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This cannot be undone. If you have already paid, the refund goes back to your original payment method.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Keep order</AlertDialogCancel>
                                            <AlertDialogAction onClick={handleCancel}>Yes, cancel it</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </FocusLayout>
    );
}