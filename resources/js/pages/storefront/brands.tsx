import { Head } from '@inertiajs/react';

import { SAMPLE_BRANDS } from '@/config/sample-more';
import FocusLayout from '@/layouts/focus-layout';
import type { Brand } from '@/types/storefront';

import { BrandCard } from '../useable-components/brand-card';
import { CartIconButton } from '../useable-components/cart-icon-button';
import { PageHeading } from '../useable-components/page-heading';
import { Stagger, StaggerItem } from '../useable-components/stagger';

type BrandsPageProps = {
    brands?: Brand[];
    cartCount?: number;
};

export default function BrandsPage({ brands = SAMPLE_BRANDS, cartCount = 2 }: BrandsPageProps) {
    return (
        <FocusLayout
            title="Shop by brand"
            backHref="/"
            cartCount={cartCount}
            actions={<CartIconButton count={cartCount} />}
        >
            <Head title="Shop by brand - Mobile Bazar" />

            <div className="flex flex-col gap-5">
                <PageHeading
                    title="Shop by brand"
                    description={`${brands.length} brands`}
                    className="hidden lg:flex"
                />

                {/* tiles rise in one after another, very lightly */}
                <Stagger
                    gap={0.03}
                    delay={0.05}
                    className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 md:gap-4 lg:grid-cols-6 xl:grid-cols-8"
                >
                    {brands.map((brand) => (
                        <StaggerItem key={brand.name} className="h-full">
                            <BrandCard brand={brand} className="h-full p-3 md:p-4" />
                        </StaggerItem>
                    ))}
                </Stagger>
            </div>
        </FocusLayout>
    );
}