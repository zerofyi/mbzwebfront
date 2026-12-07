import type { ReactNode } from 'react';

import { DeferredSection } from './deferred-section';
import { ProductGridSkeleton, ProductRailSkeleton } from './product-skeletons';
import {
    BrandRailSkeleton,
    StoreRailSkeleton,
    TestimonialRailSkeleton,
} from './section-skeletons';

type DeferredRailProps = {
    /** Name(s) of the deferred Inertia prop(s) this section needs. */
    data: string | string[];
    children: ReactNode;
    /** Which skeleton matches the section. Defaults to the product rail. */
    kind?: 'rail' | 'store' | 'brand' | 'testimonial';
    /** Demo mode only: extra ms, so sections appear one after another. */
    demoStagger?: number;
    /** Demo mode only: how long to pretend to load. */
    demoMs?: number;
};

const RAIL_SKELETONS = {
    rail: <ProductRailSkeleton />,
    store: <StoreRailSkeleton />,
    brand: <BrandRailSkeleton />,
    testimonial: <TestimonialRailSkeleton />,
} as const;

/** DeferredSection + its matching rail skeleton + demo stagger, as one component. */
export function DeferredRail({ data, children, kind = 'rail', demoStagger, demoMs }: DeferredRailProps) {
    return (
        <DeferredSection data={data} fallback={RAIL_SKELETONS[kind]} demoStagger={demoStagger} demoMs={demoMs}>
            {children}
        </DeferredSection>
    );
}

type DeferredGridProps = {
    /** Name(s) of the deferred Inertia prop(s) this section needs. */
    data: string | string[];
    children: ReactNode;
    /** Demo mode only: extra ms, so sections appear one after another. */
    demoStagger?: number;
    /** Demo mode only: how long to pretend to load. */
    demoMs?: number;
};

/** DeferredSection + the product grid skeleton + demo stagger, as one component. */
export function DeferredGrid({ data, children, demoStagger, demoMs }: DeferredGridProps) {
    return (
        <DeferredSection data={data} fallback={<ProductGridSkeleton />} demoStagger={demoStagger} demoMs={demoMs}>
            {children}
        </DeferredSection>
    );
}
