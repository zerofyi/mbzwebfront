import { Head } from '@inertiajs/react';
import { PackageSearch } from 'lucide-react';

import { DEMO_PAGE_SKELETON_MS } from '@/config/sample/motion';
import { DEMO_CART_COUNT, SAMPLE_CATEGORIES } from '@/config/sample/sample-data';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { Category } from '@/types/storefront';

import { CategoryCard } from '@/components/storefront/category-card';
import { DeferredSection } from '@/components/storefront/deferred-section';
import { EmptyState } from '@/components/storefront/empty-state';
import { CategoryGridSkeleton } from '@/components/storefront/page-skeletons';
import { PageHeading } from '@/components/storefront/page-heading';
import { TileGrid } from '@/components/storefront/tile-grid';

type CategoriesPageProps = {
    categories?: Category[];
    cartCount?: number;
};

export default function CategoriesPage({
    categories = SAMPLE_CATEGORIES,
    cartCount = DEMO_CART_COUNT,
}: CategoriesPageProps) {
    return (
        <StorefrontLayout cartCount={cartCount}>
            <Head title="Categories - Mobile Bazar" />

            <div className="flex flex-col gap-5 pt-1">
                <PageHeading
                    title="Shop by category"
                    description="Everything for your phone, in one place."
                    desktopOnly
                />

                <DeferredSection
                    data="categories"
                    demoMs={DEMO_PAGE_SKELETON_MS}
                    fallback={<CategoryGridSkeleton />}
                >
                    {categories.length > 0 ? (
                        <TileGrid cols="grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                            {categories.map((category) => (
                                <CategoryCard key={category.id} category={category} />
                            ))}

                            <CategoryCard variant="all" />
                        </TileGrid>
                    ) : (
                        <EmptyState
                            icon={PackageSearch}
                            title="No categories yet"
                            description="Categories will show up here once products are added."
                            action={{ label: 'Browse all products', href: '/products' }}
                        />
                    )}
                </DeferredSection>
            </div>
        </StorefrontLayout>
    );
}
