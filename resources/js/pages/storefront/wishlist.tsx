import { Head } from '@inertiajs/react';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

import { DEMO_PAGE_SKELETON_MS } from '@/config/motion';
import { SAMPLE_PRODUCTS } from '@/config/sample-data';
import FocusLayout from '@/layouts/focus-layout';
import type { Product } from '@/types/storefront';

import { AnimatedItem, AnimatedList } from '../useable-components/animated-list';
import { CartIconButton } from '../useable-components/cart-icon-button';
import { DeferredSection } from '../useable-components/deferred-section';
import { EmptyState } from '../useable-components/empty-state';
import { PageHeading } from '../useable-components/page-heading';
import { ProductGridSkeleton } from '../useable-components/product-skeletons';
import { ProductCard } from '../useable-components/product-card';

type WishlistPageProps = { items?: Product[]; cartCount?: number };

export default function WishlistPage({ items = SAMPLE_PRODUCTS.slice(0, 6), cartCount = 2 }: WishlistPageProps) {
    const [list, setList] = useState<Product[]>(items);

    useEffect(() => setList(items), [items]);

    // The card's heart already saves the change and shows the toast.
    // Here we only take the card off the screen.
    const remove = (product: Product) => setList((prev) => prev.filter((p) => p.id !== product.id));

    return (
        <FocusLayout
            title="My wishlist"
            backHref="/account"
            cartCount={cartCount}
            actions={<CartIconButton count={cartCount} />}
        >
            <Head title="Wishlist - Mobile Bazar" />

            <div className="flex flex-col gap-5">
                <PageHeading title="My wishlist" className="hidden lg:flex" />

                <DeferredSection
                    data="items"
                    demoMs={DEMO_PAGE_SKELETON_MS}
                    fallback={<ProductGridSkeleton count={6} showTitle={false} />}
                >
                    {list.length > 0 ? (
                        <div className="flex flex-col gap-4">
                            <p className="text-muted-foreground -mt-2 text-sm">
                                {list.length} saved {list.length === 1 ? 'item' : 'items'}
                            </p>

                            {/* Removing a product: its card fades out and the others slide into the gap */}
                            <AnimatedList className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-5 xl:grid-cols-6">
                                {list.map((product) => (
                                    <AnimatedItem key={product.id}>
                                        <ProductCard
                                            product={product}
                                            wishlisted
                                            showAddToCart
                                            className="h-full"
                                            onToggleWishlist={(p, next) => {
                                                if (!next) remove(p);
                                            }}
                                        />
                                    </AnimatedItem>
                                ))}
                            </AnimatedList>
                        </div>
                    ) : (
                        <EmptyState
                            icon={Heart}
                            title="Your wishlist is empty"
                            description="Tap the heart on any product to save it here for later."
                            action={{ label: 'Explore products', href: '/products' }}
                        />
                    )}
                </DeferredSection>
            </div>
        </FocusLayout>
    );
}