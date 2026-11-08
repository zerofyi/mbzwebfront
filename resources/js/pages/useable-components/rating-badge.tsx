import { Star } from 'lucide-react';

import { formatCompact } from '@/lib/format';

type RatingBadgeProps = {
    rating: number;
    reviews?: number | null;
};

export function RatingBadge({ rating, reviews }: RatingBadgeProps) {
    return (
        <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-green-600 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                {rating.toFixed(1)}
                <Star className="size-3 fill-white" />
            </span>
            {reviews != null && (
                <span className="text-muted-foreground text-xs">({formatCompact(reviews)} ratings)</span>
            )}
        </div>
    );
}