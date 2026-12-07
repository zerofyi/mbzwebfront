import { Head, Link, usePage } from '@inertiajs/react';
import { MessageSquarePlus, Star } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

import { Button } from '@/components/ui/button';
import { DEMO_PAGE_SKELETON_MS } from '@/config/sample/motion';
import { DEMO_CART_COUNT, SAMPLE_PRODUCTS, SAMPLE_PRODUCT_DETAIL } from '@/config/sample/sample-data';
import { SAMPLE_REVIEWS } from '@/config/sample/sample-extras';
import { BACKEND_ENABLED } from '@/config/storefront';
import FocusLayout from '@/layouts/focus-layout';
import { splitUrl } from '@/lib/filters';
import { summarize } from '@/lib/reviews';
import type { RatingSummary as Summary, Review } from '@/types/reviews';
import type { Product } from '@/types/storefront';

import { AppImage } from '@/components/storefront/app-image';
import { CartIconButton } from '@/components/storefront/cart-icon-button';
import { DeferredSection } from '@/components/storefront/deferred-section';
import { EmptyState } from '@/components/storefront/empty-state';
import { HomeBreadcrumbs } from '@/components/storefront/home-breadcrumbs';
import { PageHeading } from '@/components/storefront/page-heading';
import { RatingSummarySkeleton, ReviewListSkeleton } from '@/components/storefront/page-skeletons';
import { RatingSummary } from '@/components/storefront/rating-summary';
import { ResultsFade } from '@/components/storefront/results-fade';
import { ReviewCard } from '@/components/storefront/review-card';
import { ReviewFilters } from '@/components/storefront/review-filters';
import { ReviewFormSheet } from '@/components/storefront/review-form-sheet';
import { SubmitButton } from '@/components/storefront/submit-button';

type ReviewsPageProps = {
    product?: Pick<Product, 'id' | 'name' | 'href' | 'image' | 'brand'>;
    reviews?: Review[];
    /** When missing, it is worked out from `reviews`. */
    summary?: Summary;
    cartCount?: number;
};

const PAGE_SIZE = 6;

export default function ReviewsPage({
    product: productProp = SAMPLE_PRODUCT_DETAIL,
    reviews = SAMPLE_REVIEWS,
    summary,
    cartCount = DEMO_CART_COUNT,
}: ReviewsPageProps) {
    const { url } = usePage();

    // Demo mode: the product comes from the /products/{id}/reviews URL.
    // The live backend owns this once BACKEND_ENABLED is true.
    const product = useMemo(() => {
        if (BACKEND_ENABLED) return productProp;
        const parts = splitUrl(url).path.split('/').filter(Boolean);
        const id = Number(parts[1]);
        const matched = Number.isInteger(id) ? SAMPLE_PRODUCTS.find((p) => p.id === id) : undefined;
        return matched
            ? { id: matched.id, name: matched.name, href: matched.href, image: matched.image, brand: matched.brand }
            : productProp;
    }, [url, productProp]);

    const [list, setList] = useState<Review[]>(reviews);
    const [filter, setFilter] = useState<number | null>(null);
    const [shown, setShown] = useState(PAGE_SIZE);
    const [sheetOpen, setSheetOpen] = useState(false);

    // Live mode: the list follows the prop when the server sends new reviews.
    useEffect(() => setList(reviews), [reviews]);

    // a new review from the form changes the numbers too
    const stats = useMemo(() => (list === reviews && summary ? summary : summarize(list)), [list, reviews, summary]);

    const counts = useMemo(() => {
        const byStar: Record<number, number> = {};
        for (const review of list) {
            const star = Math.round(review.rating);
            byStar[star] = (byStar[star] ?? 0) + 1;
        }
        return byStar;
    }, [list]);

    const visible = useMemo(
        () => (filter ? list.filter((r) => Math.round(r.rating) === filter) : list),
        [list, filter],
    );

    const writeButton = (
        <SubmitButton type="button" className="h-11" onClick={() => setSheetOpen(true)}>
            <MessageSquarePlus className="size-4" />
            Write a review
        </SubmitButton>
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
                <HomeBreadcrumbs
                    items={[{ label: product.name, href: product.href }, { label: 'Reviews' }]}
                />

                <PageHeading title="Ratings & reviews" desktopOnly />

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
                                <ReviewFilters
                                    total={list.length}
                                    counts={counts}
                                    filter={filter}
                                    onChange={(next) => {
                                        setFilter(next);
                                        setShown(PAGE_SIZE);
                                    }}
                                />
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