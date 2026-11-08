import { Truck } from 'lucide-react';
import type { ReactNode } from 'react';

import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CART_RULES } from '@/config/storefront';
import type { CartTotals } from '@/lib/cart';
import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/utils';

import { AnimatedNumber } from './animated-number';

type OrderSummaryProps = {
    totals: CartTotals;
    /** Checkout button etc. */
    action?: ReactNode;
    className?: string;
};

function Line({ label, children, valueClass }: { label: string; children: ReactNode; valueClass?: string }) {
    return (
        <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className={cn('font-medium', valueClass)}>{children}</span>
        </div>
    );
}

export function OrderSummary({ totals, action, className }: OrderSummaryProps) {
    const progress = Math.min(100, (totals.subtotal / CART_RULES.freeDeliveryAbove) * 100);

    return (
        <Card className={cn('gap-4 rounded-2xl p-4 shadow-none md:p-5', className)}>
            <h2 className="text-base font-semibold">Order summary</h2>

            <div className="bg-muted/60 rounded-xl p-3">
                <p className="flex items-center gap-2 text-xs font-medium">
                    <Truck className="text-primary size-4" />
                    {totals.toFreeDelivery > 0
                        ? `Add ${formatPrice(totals.toFreeDelivery)} more for free delivery`
                        : 'You get free delivery'}
                </p>
                <Progress value={progress} className="mt-2 h-1.5" />
            </div>

            <div className="space-y-2.5">
                <Line label={`Price (${totals.count} items)`}>
                    <AnimatedNumber value={totals.mrpTotal} />
                </Line>
                {totals.discount > 0 && (
                    <Line label="Discount" valueClass="text-green-600">
                        <AnimatedNumber value={totals.discount} format={(n) => `- ${formatPrice(n)}`} />
                    </Line>
                )}
                <Line label="Delivery" valueClass={totals.deliveryFee === 0 ? 'text-green-600' : undefined}>
                    {totals.deliveryFee === 0 ? 'Free' : <AnimatedNumber value={totals.deliveryFee} />}
                </Line>
            </div>

            <div className="flex items-center justify-between border-t pt-4">
                <span className="font-semibold">Total</span>
                <span className="text-xl font-semibold tracking-tight">
                    <AnimatedNumber value={totals.total} />
                </span>
            </div>

            {totals.discount > 0 && (
                <p className="-mt-2 rounded-lg bg-green-600/10 px-3 py-2 text-center text-xs font-medium text-green-700 dark:text-green-400">
                    <AnimatedNumber
                        value={totals.discount}
                        format={(n) => `You will save ${formatPrice(n)} on this order`}
                    />
                </p>
            )}

            {action}
        </Card>
    );
}