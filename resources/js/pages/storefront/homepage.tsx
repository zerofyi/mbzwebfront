import { Head } from '@inertiajs/react';

import { DEMO, unsplash } from '@/config/sample/demo-images';
import { DEMO_CART_COUNT, SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from '@/config/sample/sample-data';
import { SAMPLE_BRANDS, SAMPLE_REVIEW_STATS, SAMPLE_SLIDES, SAMPLE_TESTIMONIALS } from '@/config/sample/sample-more';
import { SAMPLE_STORE_LIST } from '@/config/sample/sample-stores';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { ShopperReview } from '@/types/reviews';
import type { Brand, Category, HeroSlide, Product } from '@/types/storefront';
import type { StoreDetail } from '@/types/stores';

import { BackToTop } from '@/components/storefront/back-to-top';
import { BrandRail } from '@/components/storefront/brand-rail';
import { CategoryRail } from '@/components/storefront/category-rail';
import { DeferredGrid, DeferredRail } from '@/components/storefront/deferred-rail';
import { EmptyState } from '@/components/storefront/empty-state';
import { HeroSection } from '@/components/storefront/hero-section';
import { PageContainer } from '@/components/storefront/page-container';
import { ProductGrid } from '@/components/storefront/product-grid';
import { ProductRail } from '@/components/storefront/product-rail';
import { PromoBanner } from '@/components/storefront/promo-banner';
import { StoreRail } from '@/components/storefront/store-rail';
import { TestimonialRail } from '@/components/storefront/testimonial-rail';

type HomepageProps = {
    slides?: HeroSlide[];
    categories?: Category[];
    justForYou?: Product[];
    usedPhones?: Product[];
    stores?: StoreDetail[];
    bestSellers?: Product[];
    brands?: Brand[];
    /** A handful of your best customer reviews. */
    testimonials?: ShopperReview[];
    /** Overall rating of the shop, e.g. { average: 4.7, total: 1280 }. */
    reviewStats?: { average: number; total: number };
    cartCount?: number;
};

export default function Homepage({
    slides = SAMPLE_SLIDES,
    categories = SAMPLE_CATEGORIES,
    justForYou = SAMPLE_PRODUCTS,
    usedPhones = SAMPLE_PRODUCTS.filter((p) => p.condition === 'used'),
    stores = SAMPLE_STORE_LIST,
    bestSellers = SAMPLE_PRODUCTS,
    brands = SAMPLE_BRANDS,
    testimonials = SAMPLE_TESTIMONIALS,
    reviewStats = SAMPLE_REVIEW_STATS,
    cartCount = DEMO_CART_COUNT,
}: HomepageProps) {
    // Demo data only: "Best sellers" is the same sample list re-sorted by
    // rating (then review count), so it is not a copy of "Just for you".
    const demoBestSellers =
        bestSellers === SAMPLE_PRODUCTS
            ? [...SAMPLE_PRODUCTS].sort(
                  (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.reviews ?? 0) - (a.reviews ?? 0),
              )
            : bestSellers;
    const hasProducts = justForYou.length > 0 || usedPhones.length > 0 || demoBestSellers.length > 0;

    return (
        // hideOnScroll: on phones the header and tab bar hide when scrolling down, show when scrolling up
        <StorefrontLayout cartCount={cartCount} fullWidth hideOnScroll>
            <Head title="Mobile Bazar - Mobiles, Watches & Accessories" />

            {/* Shown immediately: this is the first impression */}
            <HeroSection slides={slides} />

            <PageContainer className="flex flex-col gap-8 py-8 md:gap-14 md:py-12">
                {!hasProducts ? (
                    <EmptyState
                        title="No products yet"
                        description="Products will show up here once they are added."
                        action={{ label: 'Browse all products', href: '/products' }}
                    />
                ) : (
                    <>
                {/* pulled up a little on phones, so it sits closer to "Just for you" */}
                <div className="-mb-2 md:mb-0">
                    <CategoryRail categories={categories} href="/categories" />
                </div>

                <DeferredRail data="justForYou">
                    <ProductRail title="Just for you" href="/products" products={justForYou} />
                </DeferredRail>

                <PromoBanner
                    eyebrow="Limited time"
                    title="Deals up to"
                    highlight="60% OFF"
                    description="On phones, cases, chargers, cables and more. Grab them before they're gone."
                    cta="Shop deals"
                    href="/products?deal=1"
                    image={unsplash(DEMO.deals, 1600, 700)}
                    productImage={unsplash(DEMO.phone2, 600, 600)}
                />

                <DeferredRail data="usedPhones" demoStagger={250}>
                    <ProductRail
                        title="Certified used phones"
                        href="/products?category=mobiles&condition=used"
                        products={usedPhones}
                    />
                </DeferredRail>

                <DeferredRail data="stores" kind="store" demoStagger={500}>
                    <StoreRail stores={stores} />
                </DeferredRail>

                <DeferredRail data="brands" kind="brand" demoStagger={750}>
                    <BrandRail brands={brands} href="/brands" />
                </DeferredRail>

                <DeferredGrid data="bestSellers" demoStagger={1000}>
                    <ProductGrid title="Best sellers" href="/products?sort=best" products={demoBestSellers} />
                </DeferredGrid>

                <DeferredRail data="testimonials" kind="testimonial" demoStagger={1250}>
                    <TestimonialRail reviews={testimonials} stats={reviewStats} />
                </DeferredRail>
                    </>
                )}

                <BackToTop />
            </PageContainer>
        </StorefrontLayout>
    );
}