import { Head, Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import {
    Check,
    Heart,
    LifeBuoy,
    MoreVertical,
    RotateCcw,
    Share2,
    ShieldCheck,
    ShoppingCart,
    Star,
    Truck,
    Zap,
} from 'lucide-react';
import { useState, type MouseEvent, type ReactNode } from 'react';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { SUPPORT } from '@/config/commerce';
import { SAMPLE_PRODUCTS, SAMPLE_PRODUCT_DETAIL } from '@/config/sample-data';
import { useCartActions } from '@/hooks/use-cart-actions';
import FocusLayout from '@/layouts/focus-layout';
import { flyToCart } from '@/lib/cart-feedback';
import { formatCompact } from '@/lib/format';
import { SPRING_POP } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { Product, ProductDetail } from '@/types/storefront';

import { Breadcrumbs } from '../useable-components/breadcrumbs';
import { CartIconButton } from '../useable-components/cart-icon-button';
import { DeviceHealth } from '../useable-components/device-health';
import { HeaderIconButton } from '../useable-components/focus-header';
import { OptionChips } from '../useable-components/option-chips';
import { PriceTag } from '../useable-components/price-tag';
import { ProductGallery } from '../useable-components/product-gallery';
import { ProductRail } from '../useable-components/product-rail';
import { SpecList } from '../useable-components/spec-list';
import { StickyActionBar } from '../useable-components/sticky-action-bar';
import { WhatsAppIcon } from '../useable-components/whatsapp-icon';

type ProductDetailPageProps = {
    product?: ProductDetail;
    related?: Product[];
    cartCount?: number;
};

function Chip({ children }: { children: ReactNode }) {
    return (
        <Badge variant="outline" className="h-8 gap-1.5 rounded-full px-3 text-xs font-medium sm:text-sm">
            {children}
        </Badge>
    );
}

export default function ProductDetailPage({
    product = SAMPLE_PRODUCT_DETAIL,
    related = SAMPLE_PRODUCTS.slice(0, 6),
    cartCount = 2,
}: ProductDetailPageProps) {
    const { addToCart, buyNow, toggleWishlist } = useCartActions();

    const [color, setColor] = useState<string | null>(product.colors?.[0] ?? null);
    const [storage, setStorage] = useState<string | null>(product.storage?.[0] ?? null);
    const [added, setAdded] = useState(false);
    const [liked, setLiked] = useState(false);
    const [heartPop, setHeartPop] = useState(0);

    const handleAdd = (e: MouseEvent<HTMLButtonElement>) => {
        // the product photo flies from the button to the cart icon
        flyToCart({ from: e.currentTarget, image: product.images[0] ?? product.image, size: 56 });
        addToCart({ productId: product.id, color, storage }, () => setAdded(true));
    };

    const handleWishlist = () => {
        const next = !liked;
        setLiked(next);
        setHeartPop((n) => n + 1);
        toggleWishlist(product.id, next);
    };

    const handleShare = async () => {
        const data = { title: product.name, url: window.location.href };
        if (navigator.share) {
            try {
                await navigator.share(data);
            } catch {
                /* user closed the share sheet */
            }
        } else {
            await navigator.clipboard?.writeText(data.url);
        }
    };

    const outOfStock = product.stock === 0;
    const lowStock = product.stock != null && product.stock > 0 && product.stock <= 3;
    const isUsed = product.condition === 'used' || product.batteryHealth != null;

    const chatUrl = `https://wa.me/${SUPPORT.whatsapp}?text=${encodeURIComponent(
        `Hi, I am interested in ${product.name}`,
    )}`;

    const service = [
        { icon: Truck, title: product.deliveryText ?? 'Fast, safe delivery', text: 'Cash on delivery available' },
        { icon: ShieldCheck, title: product.warrantyText ?? 'Brand warranty included' },
        { icon: RotateCcw, title: '7-day replacement', text: 'If you face any issue with the device' },
    ];

    const moreMenu = (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <HeaderIconButton aria-label="More options">
                    <MoreVertical className="size-5" />
                </HeaderIconButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem onSelect={handleShare}>
                    <Share2 />
                    Share
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/cart">
                        <ShoppingCart />
                        Go to cart{cartCount > 0 ? ` (${cartCount})` : ''}
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link href="/support">
                        <LifeBuoy />
                        Help &amp; support
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );

    /**
     * Same buttons for the sticky phone bar and the desktop column:
     * [ cart icon ] [ WhatsApp ] [ Buy now ]
     */
    const buyButtons = (
        <>
            {/*
              Add to cart: icon only. After adding, it becomes a green tick that
              opens the cart. The box has a fixed size, so nothing shifts while
              the icon swaps.
            */}
            <div className="relative size-12 shrink-0">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={added ? 'added' : 'add'}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.14 }}
                        className="absolute inset-0"
                    >
                        {added ? (
                            <Button
                                asChild
                                variant="outline"
                                size="icon"
                                className="size-12 rounded-full border-green-600 text-green-600 shadow-none hover:text-green-600"
                            >
                                <Link href="/cart" aria-label="Added to cart. Go to cart" title="Added. Go to cart">
                                    <Check className="size-5" strokeWidth={2.5} />
                                </Link>
                            </Button>
                        ) : (
                            <Button
                                type="button"
                                variant="outline"
                                size="icon"
                                disabled={outOfStock}
                                onClick={handleAdd}
                                aria-label="Add to cart"
                                title="Add to cart"
                                className="border-primary text-primary hover:text-primary size-12 rounded-full shadow-none"
                            >
                                <ShoppingCart className="size-5" />
                            </Button>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* WhatsApp */}
            <Button
                asChild
                variant="outline"
                size="icon"
                className="size-12 shrink-0 rounded-full border-[#25D366] text-[#25D366] shadow-none hover:text-[#25D366]"
            >
                <a
                    href={chatUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat with us on WhatsApp"
                    title="Chat on WhatsApp"
                >
                    <WhatsAppIcon className="size-6" />
                </a>
            </Button>

            <Button
                type="button"
                disabled={outOfStock}
                onClick={() => buyNow(product.id)}
                className="h-12 flex-1 rounded-full text-base"
            >
                <Zap className="size-5" />
                Buy now
            </Button>
        </>
    );

    return (
        <FocusLayout
            title="Product details"
            backHref="/products"
            // the cart icon is also where the product photo flies to
            actions={
                <>
                    <CartIconButton count={cartCount} />
                    {moreMenu}
                </>
            }
            cartCount={cartCount}
            stickyBar
        >
            <Head title={`${product.name} - Mobile Bazar`} />

            <Breadcrumbs
                className="mb-4"
                items={[
                    { label: 'Home', href: '/' },
                    { label: 'Mobiles', href: '/mobiles' },
                    { label: product.name },
                ]}
            />

            <div className="lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
                <ProductGallery
                    images={product.images}
                    alt={product.name}
                    sharedId={product.id}
                    className="lg:sticky lg:top-24 lg:self-start"
                />

                <div className="mt-5 flex flex-col gap-5 lg:mt-0">
                    {/* Name + wishlist */}
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            {product.brand && (
                                <p className="text-muted-foreground mb-1 text-xs font-medium tracking-wider uppercase">
                                    {product.brand}
                                </p>
                            )}
                            <h2 className="text-xl leading-snug font-semibold tracking-tight md:text-2xl">
                                {product.name}
                            </h2>
                        </div>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
                            aria-pressed={liked}
                            onClick={handleWishlist}
                            className="-mr-2 size-10 shrink-0 rounded-full"
                        >
                            <motion.span
                                key={heartPop}
                                initial={heartPop > 0 ? { scale: 0.5 } : false}
                                animate={{ scale: 1 }}
                                transition={SPRING_POP}
                                className="flex"
                            >
                                <Heart className={cn('size-6', liked && 'fill-destructive text-destructive')} />
                            </motion.span>
                        </Button>
                    </div>

                    {/* Price */}
                    <div>
                        <PriceTag price={product.price} mrp={product.mrp} size="lg" showSavings />
                        <p className="text-muted-foreground mt-1 text-xs">Inclusive of all taxes</p>
                    </div>

                    {/* Quick facts */}
                    <div className="flex flex-wrap gap-2">
                        {outOfStock && <Chip>Out of stock</Chip>}
                        {lowStock && <Chip>{product.stock} left</Chip>}
                        {product.condition && (
                            <Chip>
                                {product.condition === 'used'
                                    ? `Used${product.grade ? ` · ${product.grade}` : ''}`
                                    : 'New'}
                            </Chip>
                        )}
                        {product.batteryHealth != null && <Chip>Battery {product.batteryHealth}%</Chip>}

                        {/* The rating chip opens the reviews page */}
                        {product.rating != null && (
                            <Link href={`${product.href}/reviews`} aria-label="See all reviews">
                                <Chip>
                                    <Star className="size-4 fill-amber-400 text-amber-400" />
                                    {product.rating.toFixed(1)}
                                    {product.reviews != null && (
                                        <span className="text-muted-foreground font-normal">
                                            ({formatCompact(product.reviews)} reviews)
                                        </span>
                                    )}
                                </Chip>
                            </Link>
                        )}
                    </div>

                    <Separator />

                    {product.colors && product.colors.length > 0 && (
                        <OptionChips label="Select colour" options={product.colors} value={color} onChange={setColor} />
                    )}
                    {product.storage && product.storage.length > 0 && (
                        <OptionChips label="Select storage" options={product.storage} value={storage} onChange={setStorage} />
                    )}

                    {isUsed && (
                        <DeviceHealth
                            batteryHealth={product.batteryHealth}
                            imei={product.imei}
                            grade={product.grade}
                        />
                    )}

                    {/* Desktop buttons (phones use the sticky bar) */}
                    <div className="hidden items-center gap-3 lg:flex">{buyButtons}</div>

                    <Accordion type="multiple" defaultValue={['description']}>
                        {product.description && (
                            <AccordionItem value="description">
                                <AccordionTrigger className="text-base font-semibold">Description</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                                    {product.description}
                                    {product.highlights && product.highlights.length > 0 && (
                                        <ul className="mt-3 list-disc space-y-1.5 pl-5">
                                            {product.highlights.map((h) => (
                                                <li key={h}>{h}</li>
                                            ))}
                                        </ul>
                                    )}
                                </AccordionContent>
                            </AccordionItem>
                        )}
                        {product.specs && product.specs.length > 0 && (
                            <AccordionItem value="specs">
                                <AccordionTrigger className="text-base font-semibold">Specifications</AccordionTrigger>
                                <AccordionContent>
                                    <SpecList groups={product.specs} />
                                </AccordionContent>
                            </AccordionItem>
                        )}
                        {product.inBox && product.inBox.length > 0 && (
                            <AccordionItem value="box">
                                <AccordionTrigger className="text-base font-semibold">What is in the box</AccordionTrigger>
                                <AccordionContent>
                                    <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-sm">
                                        {product.inBox.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        )}
                        <AccordionItem value="service" className="border-b-0">
                            <AccordionTrigger className="text-base font-semibold">Delivery &amp; warranty</AccordionTrigger>
                            <AccordionContent>
                                <ul className="space-y-3">
                                    {service.map(({ icon: Icon, title, text }) => (
                                        <li key={title} className="flex items-start gap-3">
                                            <span className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-full">
                                                <Icon className="size-4" />
                                            </span>
                                            <div>
                                                <p className="text-sm font-medium">{title}</p>
                                                {text && <p className="text-muted-foreground text-xs">{text}</p>}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>

            <div className="mt-10 md:mt-14">
                <ProductRail title="You may also like" href="/products" products={related} />
            </div>

            {/* Phones: cart icon | WhatsApp | buy now */}
            <StickyActionBar>{buyButtons}</StickyActionBar>
        </FocusLayout>
    );
}