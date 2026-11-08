import { Head, usePage } from '@inertiajs/react';
import { SearchX } from 'lucide-react';

import { SAMPLE_PRODUCTS, samplePaginated } from '@/config/sample-data';
import { useNavigationLoading } from '@/hooks/use-navigation-loading';
import FocusLayout from '@/layouts/focus-layout';
import type { Paginated, Product } from '@/types/storefront';

import { ActiveFilters } from '../useable-components/active-filters';
import { Breadcrumbs, type Crumb } from '../useable-components/breadcrumbs';
import { CartIconButton } from '../useable-components/cart-icon-button';
import { EmptyState } from '../useable-components/empty-state';
import { PageHeading } from '../useable-components/page-heading';
import { Pagination } from '../useable-components/pagination';
import { ProductGrid } from '../useable-components/product-grid';
import { ProductGridSkeleton } from '../useable-components/product-skeletons';
import { ResultsFade } from '../useable-components/results-fade';
import { SearchFilterBar } from '../useable-components/search-filter-bar';
import { SortSelect } from '../useable-components/sort-select';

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
    title = 'All products',
    description,
    products = samplePaginated(SAMPLE_PRODUCTS),
    breadcrumbs,
    cartCount = 2,
}: ProductsPageProps) {
    const { url } = usePage();
    // true while a filter / sort / page change is loading
    const loading = useNavigationLoading();

    const crumbs = breadcrumbs ?? [{ label: 'Home', href: '/' }, { label: title }];

    return (
        <FocusLayout
            title={title}
            backHref="/"
            cartCount={cartCount}
            actions={<CartIconButton count={cartCount} />}
        >
            <Head title={`${title} - Mobile Bazar`} />

            <div className="flex flex-col gap-4 md:gap-5">
                <Breadcrumbs items={crumbs} />

                {/* Desktop heading (phones show the title in the top bar) */}
                <PageHeading
                    title={title}
                    description={description ?? `${products.total} products`}
                    className="hidden lg:flex"
                />

                {/* Phones: search + filter. Desktop has them in the navbar. */}
                <SearchFilterBar className="lg:hidden" />

                <div className="flex items-center justify-between gap-3">
                    <p className="text-muted-foreground text-sm">
                        {products.from && products.to
                            ? `${products.from}-${products.to} of ${products.total} products`
                            : 'No results'}
                    </p>
                    <SortSelect />
                </div>

                <ActiveFilters />

                {loading ? (
                    <ProductGridSkeleton count={8} showTitle={false} />
                ) : products.data.length > 0 ? (
                    <ResultsFade id={url}>
                        <ProductGrid products={products.data} />
                        <Pagination paginator={products} className="mt-4" />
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