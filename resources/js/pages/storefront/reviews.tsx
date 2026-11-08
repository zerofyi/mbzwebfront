import { Head, Link } from '@inertiajs/react';
import { MessageSquarePlus, Star } from 'lucide-react';
import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { DEMO_PAGE_SKELETON_MS } from '@/config/motion';
import { SAMPLE_PRODUCT_DETAIL } from '@/config/sample-data';
import { SAMPLE_REVIEWS, summarize } from '@/config/sample-extras';
import FocusLayout from '@/layouts/focus-layout';
import { cn } from '@/lib/utils';
import type { RatingSummary as Summary, Review } from '@/types/reviews';
import type { Product } from '@/types/storefront';

import { AppImage } from '../useable-components/app-image';
import { Breadcrumbs } from '../useable-components/breadcrumbs';
import { CartIconButton } from '../useable-components/cart-icon-button';
import { DeferredSection } from '../useable-components/deferred-section';
import { EmptyState } from '../useable-components/empty-state';
import { HorizontalScroller } from '../useable-components/horizontal-scroller';
import { PageHeading } from '../useable-components/page-heading';
import { RatingSummarySkeleton, ReviewListSkeleton } from '../useable-components/page-skeletons';
import { RatingSummary } from '../useable-components/rating-summary';
import { ResultsFade } from '../useable-components/results-fade';
import { ReviewCard } from '../useable-components/review-card';
import { ReviewFormSheet } from '../useable-components/review-form-sheet';

type ReviewsPageProps = {
    product?: Pick<Product, 'id' | 'name' | 'href' | 'image' | 'brand'>;
    reviews?: Review[];
    /** When missing, it is worked out from `reviews`. */
    summary?: Summary;
    cartCount?: number;
};

const PAGE_SIZE = 6;

export default function ReviewsPage({
    product = SAMPLE_PRODUCT_DETAIL,
    reviews = SAMPLE_REVIEWS,
    summary,
    cartCount = 2,
}: ReviewsPageProps) {
    const [list, setList] = useState<Review[]>(reviews);
    const [filter, setFilter] = useState<number | null>(null);
    const [shown, setShown] = useState(PAGE_SIZE);
    const [sheetOpen, setSheetOpen] = useState(false);

    // a new review from the form changes the numbers too
    const stats = useMemo(() => (list === reviews && summary ? summary : summarize(list)), [list, reviews, summary]);

    const visible = useMemo(
        () => (filter ? list.filter((r) => Math.round(r.rating) === filter) : list),
        [list, filter],
    );

    const writeButton = (
        <Button type="button" className="h-11 w-full rounded-full" onClick={() => setSheetOpen(true)}>
            <MessageSquarePlus className="size-4" />
            Write a review
        </Button>
    );

    return (
        <FocusLayout
            title="Ratings & reviews"
            backHref={product.href}
            cartCount={cartCount}
            actions={<CartIconButton count={cartCount} />}
        >
            <Head title={`Reviews for ${product.name} - Mobile Bazar`} />

            <div className="flex flex-col gap-5">
                <Breadcrumbs
                    items={[
                        { label: 'Home', href: '/' },
                        { label: product.name, href: product.href },
                        { label: 'Reviews' },
                    ]}
                />

                <PageHeading title="Ratings & reviews" className="hidden lg:flex" />

                <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-start lg:gap-12">
                    {/* Left: product + summary */}
                    <div className="flex flex-col gap-5 lg:sticky lg:top-24">
                        <Link href={product.href} className="bg-muted/60 hover:bg-muted flex items-center gap-3 rounded-2xl p-3 transition-colors">
                            <span className="bg-background size-14 shrink-0 overflow-hidden rounded-xl">
                                <AppImage src={product.image} alt="" className="size-full object-cover" />
                            </span>
                            <span className="min-w-0">
                                {product.brand && (
                                    <span className="text-muted-foreground block text-[10px] font-medium tracking-wider uppercase">
                                        {product.brand}
                                    </span>
                                )}
                                <span className="line-clamp-2 text-sm leading-snug font-medium">{product.name}</span>
                            </span>
                        </Link>

                        <DeferredSection data="reviews" demoMs={DEMO_PAGE_SKELETON_MS} fallback={<RatingSummarySkeleton />}>
                            {stats.total > 0 && <RatingSummary summary={stats} />}
                        </DeferredSection>

                        {writeButton}
                    </div>

                    {/* Right: list */}
                    <div className="min-w-0">
                        <DeferredSection data="reviews" demoMs={DEMO_PAGE_SKELETON_MS} fallback={<ReviewListSkeleton />}>
                            {list.length > 0 && (
                                <HorizontalScroller className="gap-2 pb-1">
                                    <Button
                                        type="button"
                                        size="sm"
                                        variant={filter === null ? 'default' : 'outline'}
                                        aria-pressed={filter === null}
                                        onClick={() => {
                                            setFilter(null);
                                            setShown(PAGE_SIZE);
                                        }}
                                        className="shrink-0 rounded-full"
                                    >
                                        All ({list.length})
                                    </Button>
                                    {([5, 4, 3, 2, 1] as const).map((star) => {
                                        const count = list.filter((r) => Math.round(r.rating) === star).length;
                                        return (
                                            <Button
                                                key={star}
                                                type="button"
                                                size="sm"
                                                variant={filter === star ? 'default' : 'outline'}
                                                aria-pressed={filter === star}
                                                disabled={count === 0}
                                                onClick={() => {
                                                    setFilter(star);
                                                    setShown(PAGE_SIZE);
                                                }}
                                                className="shrink-0 rounded-full"
                                            >
                                                {star}
                                                <Star className={cn('size-3.5', filter === star ? 'fill-current' : 'fill-amber-400 text-amber-400')} />
                                                ({count})
                                            </Button>
                                        );
                                    })}
                                </HorizontalScroller>
                            )}

                            {visible.length > 0 ? (
                                <>
                                    {/* the list fades in again each time you pick another rating */}
                                    <ResultsFade id={filter ?? 'all'} className="divide-y">
                                        {visible.slice(0, shown).map((review) => (
                                            <ReviewCard key={review.id} review={review} />
                                        ))}
                                    </ResultsFade>

                                    {visible.length > shown && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="mt-2 h-11 w-full rounded-full"
                                            onClick={() => setShown((n) => n + PAGE_SIZE)}
                                        >
                                            Show more reviews
                                        </Button>
                                    )}
                                </>
                            ) : (
                                <EmptyState
                                    icon={Star}
                                    title={list.length === 0 ? 'No reviews yet' : 'No reviews with this rating'}
                                    description={
                                        list.length === 0
                                            ? 'Be the first to share what you think about this product.'
                                            : 'Try another rating.'
                                    }
                                />
                            )}
                        </DeferredSection>
                    </div>
                </div>
            </div>

            <ReviewFormSheet
                open={sheetOpen}
                onOpenChange={setSheetOpen}
                productId={product.id}
                productName={product.name}
                onSubmitted={(review) => {
                    setList((prev) => [review, ...prev]);
                    setFilter(null);
                }}
            />
        </FocusLayout>
    );
}