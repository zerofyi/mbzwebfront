import { Head } from '@inertiajs/react';

import { DEMO_PAGE_SKELETON_MS } from '@/config/sample/motion';
import { DEMO_CART_COUNT } from '@/config/sample/sample-data';
import { SAMPLE_STORE_LIST } from '@/config/sample/sample-stores';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { StoreDetail } from '@/types/stores';

import { DeferredSection } from '@/components/storefront/deferred-section';
import { PageHeading } from '@/components/storefront/page-heading';
import { StoreListSkeleton } from '@/components/storefront/page-skeletons';
import { StoresBrowser } from '@/components/storefront/stores-browser';

type StoresPageProps = {
    stores?: StoreDetail[];
    cartCount?: number;
};

export default function StoresPage({ stores = SAMPLE_STORE_LIST, cartCount = DEMO_CART_COUNT }: StoresPageProps) {
    return (
        <StorefrontLayout cartCount={cartCount} showSearch={false}>
            <Head title="Our stores - Mobile Bazar" />

            <div className="flex flex-col gap-5 pt-1">
                <PageHeading title="Our stores" />

                <DeferredSection data="stores" demoMs={DEMO_PAGE_SKELETON_MS} fallback={<StoreListSkeleton />}>
                    <StoresBrowser stores={stores} />
                </DeferredSection>
            </div>
        </StorefrontLayout>
    );
}
