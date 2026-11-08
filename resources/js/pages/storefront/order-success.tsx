import { Head, Link } from '@inertiajs/react';
import { MapPin, Store as StoreIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { COMMERCE_ENDPOINTS, paymentLabel } from '@/config/commerce';
import { SAMPLE_ORDERS } from '@/config/sample-commerce';
import FocusLayout from '@/layouts/focus-layout';
import { formatDate } from '@/lib/date';
import { formatPrice } from '@/lib/format';
import type { Order } from '@/types/commerce';

import { Confetti } from '../useable-components/confetti';
import { FadeUp } from '../useable-components/fade-up';
import { LineItem } from '../useable-components/line-item';
import { SuccessCheck } from '../useable-components/success-check';

type OrderSuccessProps = { order?: Order };

function Row({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className="text-right font-medium">{value}</span>
        </div>
    );
}

export default function OrderSuccessPage({ order = SAMPLE_ORDERS[0] }: OrderSuccessProps) {
    const isPickup = order.deliveryMethod === 'pickup';

    // Confetti plays once per order, not again if the page is reloaded
    const storageKey = `mb_celebrated_${order.number}`;
    const [celebrate] = useState(() => {
        try {
            return window.sessionStorage.getItem(storageKey) === null;
        } catch {
            return true;
        }
    });

    useEffect(() => {
        try {
            window.sessionStorage.setItem(storageKey, '1');
        } catch {
            /* private mode: confetti may play again, which is harmless */
        }
    }, [storageKey]);

    return (
        <FocusLayout
            title="Order placed"
            backHref="/"
            showBack={false}
            desktopHeader="minimal"
            desktopLabel="Order confirmed"
        >
            <Head title="Order placed - Mobile Bazar" />

            <div className="mx-auto flex max-w-xl flex-col items-center gap-6 py-4 text-center md:py-10">
                {/* z-10 keeps the confetti above the cards that fade in below it */}
                <div className="relative z-10">
                    <SuccessCheck />
                    {celebrate && <Confetti />}
                </div>

                <FadeUp delay={0.45}>
                    <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Order placed!</h2>
                    <p className="text-muted-foreground mt-2 text-sm">
                        Thank you for shopping with Mobile Bazar. We have sent the details to you.
                    </p>
                </FadeUp>

                <FadeUp delay={0.55} className="w-full">
                    <Card className="w-full gap-4 rounded-2xl p-4 text-left shadow-none md:p-5">
                        <div className="space-y-2.5">
                            <Row label="Order number" value={`#${order.number}`} />
                            <Row label="Placed on" value={formatDate(order.placedAt)} />
                            <Row label="Payment" value={paymentLabel(order.paymentMethod)} />
                            <Row label="Total" value={formatPrice(order.total)} />
                            {order.expectedBy && (
                                <Row
                                    label={isPickup ? 'Ready for pick-up' : 'Arriving by'}
                                    value={formatDate(order.expectedBy)}
                                />
                            )}
                        </div>

                        <div className="bg-muted/60 flex items-start gap-2.5 rounded-xl p-3 text-sm">
                            {isPickup ? (
                                <StoreIcon className="text-primary mt-0.5 size-4 shrink-0" />
                            ) : (
                                <MapPin className="text-primary mt-0.5 size-4 shrink-0" />
                            )}
                            <p className="text-muted-foreground leading-snug">
                                {isPickup && order.store
                                    ? `Collect from ${order.store.name}, ${order.store.address}`
                                    : order.address
                                      ? `Delivering to ${order.address.name}, ${order.address.city} - ${order.address.pincode}`
                                      : 'We will update you when it ships'}
                            </p>
                        </div>

                        <div className="space-y-4 border-t pt-4">
                            {order.items.map((item) => (
                                <LineItem key={item.id} {...item} />
                            ))}
                        </div>
                    </Card>
                </FadeUp>

                <FadeUp delay={0.65} className="w-full">
                    <div className="grid w-full grid-cols-2 gap-3">
                        <Button asChild variant="outline" className="h-12 rounded-full">
                            <Link href="/products">Continue shopping</Link>
                        </Button>
                        <Button asChild className="h-12 rounded-full">
                            <Link href={`${COMMERCE_ENDPOINTS.orders}/${order.id}`}>Track order</Link>
                        </Button>
                    </div>
                </FadeUp>
            </div>
        </FocusLayout>
    );
}