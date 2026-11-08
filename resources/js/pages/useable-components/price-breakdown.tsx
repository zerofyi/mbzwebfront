import { formatPrice } from '@/lib/format';
import { cn } from '@/lib/utils';

type PriceBreakdownProps = {
    mrpTotal: number;
    discount: number;
    deliveryFee: number;
    total: number;
    className?: string;
};

function Row({ label, value, className }: { label: string; value: string; className?: string }) {
    return (
        <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className={cn('font-medium', className)}>{value}</span>
        </div>
    );
}

/** Price rows for a finished order. */
export function PriceBreakdown({ mrpTotal, discount, deliveryFee, total, className }: PriceBreakdownProps) {
    return (
        <div className={cn('space-y-2.5', className)}>
            <Row label="Price" value={formatPrice(mrpTotal)} />
            {discount > 0 && <Row label="Discount" value={`- ${formatPrice(discount)}`} className="text-green-600" />}
            <Row
                label="Delivery"
                value={deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}
                className={deliveryFee === 0 ? 'text-green-600' : undefined}
            />
            <div className="flex items-center justify-between border-t pt-3">
                <span className="font-semibold">Total</span>
                <span className="text-lg font-semibold tracking-tight">{formatPrice(total)}</span>
            </div>
        </div>
    );
}