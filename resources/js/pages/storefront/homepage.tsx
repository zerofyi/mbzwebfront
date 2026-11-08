import { Head } from '@inertiajs/react';

import { DEMO, unsplash } from '@/config/demo-images';
import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from '@/config/sample-data';
import { SAMPLE_BRANDS, SAMPLE_REVIEW_STATS, SAMPLE_SLIDES, SAMPLE_TESTIMONIALS } from '@/config/sample-more';
import { SAMPLE_STORE_LIST } from '@/config/sample-stores';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { ShopperReview } from '@/types/reviews';
import type { Brand, Category, HeroSlide, Product } from '@/types/storefront';
import type { StoreDetail } from '@/types/stores';

import { BackToTop } from '../useable-components/back-to-top';
import { BrandRail } from '../useable-components/brand-rail';
import { CategoryRail } from '../useable-components/category-rail';
import { DeferredSection } from '../useable-components/deferred-section';
import { HeroSection } from '../useable-components/hero-section';
import { PageContainer } from '../useable-components/page-container';
import { ProductGrid } from '../useable-components/product-grid';
import { ProductRail } from '../useable-components/product-rail';
import { ProductGridSkeleton, ProductRailSkeleton } from '../useable-components/product-skeletons';
import { PromoBanner } from '../useable-components/promo-banner';
import {
    BrandRailSkeleton,
    StoreRailSkeleton,
    TestimonialRailSkeleton,
} from '../useable-components/section-skeletons';
import { StoreRail } from '../useable-components/store-rail';
import { TestimonialRail } from '../useable-components/testimonial-rail';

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
    cartCount = 2,
}: HomepageProps) {
    return (
        // hideOnScroll: on phones the header and tab bar hide when scrolling down, show when scrolling up
        <StorefrontLayout cartCount={cartCount} fullWidth hideOnScroll>
            <Head title="Mobile Bazar - Mobiles, Watches & Accessories" />

            {/* Shown immediately: this is the first impression */}
            <HeroSection slides={slides} />

            <PageContainer className="flex flex-col gap-8 py-8 md:gap-14 md:py-12">
                {/* pulled up a little on phones, so it sits closer to "Just for you" */}
                <div className="-mb-2 md:mb-0">
                    <CategoryRail categories={categories} href="/categories" />
                </div>

                <DeferredSection data="justForYou" fallback={<ProductRailSkeleton />}>
                    <ProductRail title="Just for you" href="/products" products={justForYou} />
                </DeferredSection>

                <PromoBanner
                    eyebrow="Limited time"
                    title="Deals up to"
                    highlight="60% OFF"
                    description="On phones, cases, chargers, cables and more. Grab them before they're gone."
                    cta="Shop deals"
                    href="/deals"
                    image={unsplash(DEMO.deals, 1600, 700)}
                    productImage={unsplash(DEMO.phone2, 600, 600)}
                />

                <DeferredSection data="usedPhones" fallback={<ProductRailSkeleton />} demoStagger={250}>
                    <ProductRail title="Certified used phones" href="/mobiles?condition=used" products={usedPhones} />
                </DeferredSection>

                <DeferredSection data="stores" fallback={<StoreRailSkeleton />} demoStagger={500}>
                    <StoreRail stores={stores} />
                </DeferredSection>

                <DeferredSection data="brands" fallback={<BrandRailSkeleton />} demoStagger={750}>
                    <BrandRail brands={brands} href="/brands" />
                </DeferredSection>

                <DeferredSection data="bestSellers" fallback={<ProductGridSkeleton />} demoStagger={1000}>
                    <ProductGrid title="Best sellers" href="/products?sort=best" products={bestSellers} />
                </DeferredSection>

                <DeferredSection data="testimonials" fallback={<TestimonialRailSkeleton />} demoStagger={1250}>
                    <TestimonialRail reviews={testimonials} stats={reviewStats} />
                </DeferredSection>

                <BackToTop />
            </PageContainer>
        </StorefrontLayout>
    );
}