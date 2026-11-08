import { Head, Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import { DEMO_PAGE_SKELETON_MS } from '@/config/motion';
import { SAMPLE_CATEGORIES } from '@/config/sample-data';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { Category } from '@/types/storefront';

import { CategoryCard } from '../useable-components/category-card';
import { DeferredSection } from '../useable-components/deferred-section';
import { CategoryGridSkeleton } from '../useable-components/page-skeletons';
import { PageHeading } from '../useable-components/page-heading';

type CategoriesPageProps = {
    categories?: Category[];
    cartCount?: number;
};

export default function CategoriesPage({
    categories = SAMPLE_CATEGORIES,
    cartCount = 2,
}: CategoriesPageProps) {
    return (
        <StorefrontLayout cartCount={cartCount}>
            <Head title="Categories - Mobile Bazar" />

            <div className="flex flex-col gap-5 pt-1">
                <PageHeading title="Shop by category" description="Everything for your phone, in one place." />

                <DeferredSection
                    data="categories"
                    demoMs={DEMO_PAGE_SKELETON_MS}
                    fallback={<CategoryGridSkeleton />}
                >
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                        {categories.map((category) => (
                            <CategoryCard key={category.id} category={category} />
                        ))}

                        <Link
                            href="/products"
                            className="bg-muted hover:bg-muted/70 flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl text-center transition-colors"
                        >
                            <span className="bg-background flex size-10 items-center justify-center rounded-full">
                                <ArrowRight className="size-5" />
                            </span>
                            <span className="text-sm font-semibold">All products</span>
                        </Link>
                    </div>
                </DeferredSection>
            </div>
        </StorefrontLayout>
    );
}