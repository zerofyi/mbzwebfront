import { Head, Link, useForm } from '@inertiajs/react';
import { Loader2, PackageSearch } from 'lucide-react';
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { INFO_ENDPOINTS } from '@/config/info';
import { SAMPLE_ORDERS } from '@/config/sample-commerce';
import { BACKEND_ENABLED } from '@/config/storefront';
import FocusLayout from '@/layouts/focus-layout';
import { formatDate } from '@/lib/date';
import type { Order } from '@/types/commerce';

import { LineItem } from '../useable-components/line-item';
import { OrderStatusBadge } from '../useable-components/order-status-badge';
import { OrderTimeline } from '../useable-components/order-timeline';
import { PageHeading } from '../useable-components/page-heading';
import { SwapPanel } from '../useable-components/swap-panel';
import { TextField } from '../useable-components/text-field';

type TrackOrderPageProps = {
    /** Sent by the server after a successful lookup. */
    order?: Order | null;
    cartCount?: number;
};

const normalize = (value: string) => value.replace(/[#\s]/g, '').toUpperCase();

function Panel({ title, children }: { title: string; children: ReactNode }) {
    return (
        <Card className="gap-4 rounded-2xl p-4 shadow-none md:p-5">
            <h2 className="text-base font-semibold">{title}</h2>
            {children}
        </Card>
    );
}

export default function TrackOrderPage({ order = null, cartCount = 0 }: TrackOrderPageProps) {
    const form = useForm({ number: '', phone: '' });
    const { data, setData, errors, processing } = form;

    const [result, setResult] = useState<Order | null>(order);
    const [demoError, setDemoError] = useState<string | null>(null);

    useEffect(() => setResult(order), [order]);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        setDemoError(null);

        if (!BACKEND_ENABLED) {
            // demo mode: look the order up in the sample data
            const found = SAMPLE_ORDERS.find((o) => normalize(o.number) === normalize(data.number));
            if (found) setResult(found);
            else setDemoError('We could not find an order with these details.');
            return;
        }

        form.post(INFO_ENDPOINTS.trackOrder, { preserveScroll: true });
    };

    const trackAnother = () => {
        setResult(null);
        form.reset();
    };

    const destination =
        result?.deliveryMethod === 'pickup'
            ? result.store?.name
            : result?.address
              ? `${result.address.city} - ${result.address.pincode}`
              : null;

    return (
        <FocusLayout title="Track order" backHref="/" cartCount={cartCount}>
            <Head title="Track your order - Mobile Bazar" />

            <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
                <PageHeading
                    title="Track your order"
                    description="No login needed. Use the details from your order message."
                    className="hidden lg:flex"
                />

                {/* The form and the result cross-fade into each other */}
                <SwapPanel id={result ? 'result' : 'form'}>
                    {!result ? (
                        <div className="flex flex-col gap-5">
                            <Card className="gap-5 rounded-2xl p-4 shadow-none md:p-6">
                                <span className="bg-primary/10 text-primary flex size-12 items-center justify-center rounded-full">
                                    <PackageSearch className="size-6" />
                                </span>

                                <form onSubmit={submit} className="space-y-4">
                                    <TextField
                                        id="track-number"
                                        label="Order number"
                                        placeholder="MB-1049"
                                        autoCapitalize="characters"
                                        autoComplete="off"
                                        required
                                        value={data.number}
                                        error={errors.number ?? demoError ?? undefined}
                                        onChange={(e) => setData('number', e.target.value)}
                                    />
                                    <TextField
                                        id="track-phone"
                                        label="Mobile number"
                                        hint="The number you used when ordering"
                                        type="tel"
                                        inputMode="numeric"
                                        autoComplete="tel-national"
                                        maxLength={10}
                                        pattern="[0-9]{10}"
                                        required
                                        value={data.phone}
                                        error={errors.phone}
                                        onChange={(e) => setData('phone', e.target.value.replace(/\D/g, ''))}
                                    />

                                    <Button type="submit" disabled={processing} className="h-12 w-full rounded-full text-base">
                                        {processing && <Loader2 className="size-4 animate-spin" />}
                                        Track order
                                    </Button>
                                </form>
                            </Card>

                            <p className="text-muted-foreground text-center text-sm">
                                Have an account?{' '}
                                <Link href="/orders" className="text-primary font-medium">
                                    See all your orders
                                </Link>
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-5">
                            <div className="flex items-center justify-between gap-3">
                                <div>
                                    <p className="text-base font-semibold">Order #{result.number}</p>
                                    <p className="text-muted-foreground text-sm">Placed on {formatDate(result.placedAt)}</p>
                                </div>
                                <OrderStatusBadge status={result.status} />
                            </div>

                            <Panel title="Order status">
                                {result.expectedBy && !['delivered', 'cancelled', 'returned'].includes(result.status) && (
                                    <p className="-mt-2 text-sm font-medium text-green-600">
                                        {result.deliveryMethod === 'pickup' ? 'Ready for pick-up by' : 'Arriving by'}{' '}
                                        {formatDate(result.expectedBy)}
                                    </p>
                                )}
                                <OrderTimeline steps={result.timeline} />
                            </Panel>

                            <Panel title={`Items (${result.items.reduce((n, i) => n + i.quantity, 0)})`}>
                                <div className="space-y-4">
                                    {result.items.map((item) => (
                                        <LineItem key={item.id} {...item} href={undefined} />
                                    ))}
                                </div>
                                {destination && (
                                    <p className="text-muted-foreground border-t pt-4 text-sm">
                                        {result.deliveryMethod === 'pickup' ? 'Pick-up store: ' : 'Delivering to: '}
                                        <span className="text-foreground font-medium">{destination}</span>
                                    </p>
                                )}
                            </Panel>

                            <div className="grid grid-cols-2 gap-3">
                                <Button type="button" variant="outline" className="h-11 rounded-full" onClick={trackAnother}>
                                    Track another
                                </Button>
                                <Button asChild className="h-11 rounded-full">
                                    <Link href="/support">Need help?</Link>
                                </Button>
                            </div>
                        </div>
                    )}
                </SwapPanel>
            </div>
        </FocusLayout>
    );
}