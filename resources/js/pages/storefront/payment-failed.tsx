import { Head, Link } from '@inertiajs/react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PAYMENT_FAILED } from '@/config/info';
import { SAMPLE_ORDERS } from '@/config/sample-commerce';
import FocusLayout from '@/layouts/focus-layout';
import { formatPrice } from '@/lib/format';
import type { Order } from '@/types/commerce';

import { FadeUp } from '../useable-components/fade-up';
import { FailureMark } from '../useable-components/failure-mark';

type PaymentFailedPageProps = {
    order?: Pick<Order, 'number' | 'total'>;
    /** Message from the payment gateway, if it sent one. */
    reason?: string | null;
};

export default function PaymentFailedPage({
    order = { number: SAMPLE_ORDERS[0].number, total: SAMPLE_ORDERS[0].total },
    reason = null,
}: PaymentFailedPageProps) {
    return (
        <FocusLayout title="Payment failed" backHref="/cart" showBack={false} desktopHeader="minimal" desktopLabel="Payment">
            <Head title="Payment failed - Mobile Bazar" />

            <div className="mx-auto flex max-w-md flex-col items-center gap-6 py-6 text-center md:py-12">
                <FailureMark />

                <FadeUp delay={0.5}>
                    <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Payment did not go through</h2>
                    <p className="text-muted-foreground mt-2 text-sm">
                        {reason ?? 'Your payment could not be completed.'} {PAYMENT_FAILED.refundNote}
                    </p>
                </FadeUp>

                <FadeUp delay={0.6} className="w-full">
                    <Card className="w-full gap-2.5 rounded-2xl p-4 text-left shadow-none">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Order number</span>
                            <span className="font-medium">#{order.number}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Amount</span>
                            <span className="font-medium">{formatPrice(order.total)}</span>
                        </div>
                    </Card>
                </FadeUp>

                <FadeUp delay={0.7} className="w-full">
                    <div className="grid w-full gap-3">
                        <Button asChild className="h-12 rounded-full text-base">
                            <Link href="/checkout">Try payment again</Link>
                        </Button>
                        <Button asChild variant="outline" className="h-12 rounded-full text-base">
                            <Link href="/cart">Back to cart</Link>
                        </Button>
                        <Button asChild variant="ghost" className="rounded-full">
                            <Link href="/support">Need help?</Link>
                        </Button>
                    </div>
                </FadeUp>
            </div>
        </FocusLayout>
    );
}