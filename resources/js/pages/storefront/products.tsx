import { useMemo } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { SearchX } from 'lucide-react';

import { BACKEND_ENABLED } from '@/config/storefront';
import { DEMO_CART_COUNT, SAMPLE_PRODUCTS } from '@/config/sample/sample-data';
import { useNavigationLoading } from '@/hooks/use-navigation-loading';
import FocusLayout from '@/layouts/focus-layout';
import { applyDemoFilters, demoListingTitle, splitUrl } from '@/lib/filters';
import { samplePaginated } from '@/lib/pagination';
import type { Paginated, Product } from '@/types/storefront';

import { ActiveFilters } from '@/components/storefront/active-filters';
import { Breadcrumbs, type Crumb } from '@/components/storefront/breadcrumbs';
import { CartIconButton } from '@/components/storefront/cart-icon-button';
import { EmptyState } from '@/components/storefront/empty-state';
import { PageHeading } from '@/components/storefront/page-heading';
import { Pagination } from '@/components/storefront/pagination';
import { ProductGrid } from '@/components/storefront/product-grid';
import { ProductGridSkeleton } from '@/components/storefront/product-skeletons';
import { ResultsCount } from '@/components/storefront/results-count';
import { ResultsFade } from '@/components/storefront/results-fade';
import { SearchFilterBar } from '@/components/storefront/search-filter-bar';
import { SortSelect } from '@/components/storefront/sort-select';

type ProductsPageProps = {
    /** "Mobiles", "Deals", "Results for iphone"... */
    title?: string;
    description?: string;
    products?: Paginated<Product>;
    breadcrumbs?: Crumb[];
    cartCount?: number;
};

/** One listing page for products, categories, brands, deals and search. */
export default function ProductsPage({
    title,
    description,
    products,
    breadcrumbs,
    cartCount = DEMO_CART_COUNT,
}: ProductsPageProps) {
    const { url } = usePage();
    // true while a filter / sort / page change is loading
    const loading = useNavigationLoading();

    // Demo mode: the sample catalog is filtered client-side from the URL
    // params (?q, ?category, ?deal, filter-sheet params) and the title is
    // derived from them. The live backend owns filtering once
    // BACKEND_ENABLED is true, so this never runs then.
    const demo = useMemo(() => {
        if (BACKEND_ENABLED) return null;
        const { search } = splitUrl(url);
        return {
            listing: samplePaginated(applyDemoFilters(SAMPLE_PRODUCTS, search)),
            title: demoListingTitle(search),
        };
    }, [url]);

    const listing = demo?.listing ?? products ?? samplePaginated(SAMPLE_PRODUCTS);
    const pageTitle = demo?.title ?? title ?? 'All products';

    const crumbs = breadcrumbs ?? [{ label: 'Home', href: '/' }, { label: pageTitle }];

    return (
        <FocusLayout
            title={pageTitle}
            backHref="/"
            cartCount={cartCount}
            actions={<CartIconButton count={cartCount} />}
        >
            <Head title={`${pageTitle} - Mobile Bazar`} />

            <div className="flex flex-col gap-4 md:gap-5">
                <Breadcrumbs items={crumbs} />

                {/* Desktop heading (phones show the title in the top bar) */}
                <PageHeading
                    title={pageTitle}
                    description={description ?? `${listing.total} products`}
                    desktopOnly
                />

                {/* Phones: search + filter. Desktop has them in the navbar. */}
                <SearchFilterBar className="lg:hidden" />

                <div className="flex items-center justify-between gap-3">
                    <ResultsCount from={listing.from} to={listing.to} total={listing.total} />
                    <SortSelect />
                </div>

                <ActiveFilters />

                {loading ? (
                    <ProductGridSkeleton count={8} showTitle={false} />
                ) : listing.data.length > 0 ? (
                    <ResultsFade id={url}>
                        <ProductGrid products={listing.data} />
                        <Pagination paginator={listing} className="mt-4" />
                    </ResultsFade>
                ) : (
                    <EmptyState
                        icon={SearchX}
                        title="No products found"
                        description="Try removing a filter or searching with a different word."
                        action={{ label: 'Browse all products', href: '/products' }}
                    />
                )}
            </div>
        </FocusLayout>
    );
}