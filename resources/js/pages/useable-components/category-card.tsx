import { Link } from '@inertiajs/react';
import { ArrowUpRight, LayoutGrid } from 'lucide-react';

import type { Category } from '@/types/storefront';

import { AppImage } from './app-image';

type CategoryCardProps = { category: Category };

export function CategoryCard({ category }: CategoryCardProps) {
    const Icon = category.icon ?? LayoutGrid;

    return (
        <Link
            href={category.href}
            className="group bg-muted relative isolate block aspect-[4/3] overflow-hidden rounded-2xl"
        >
            <AppImage
                src={category.image}
                alt=""
                loading="lazy"
                fallback={
                    <span className="flex size-full items-center justify-center">
                        <Icon className="text-muted-foreground/60 size-10" strokeWidth={1.3} />
                    </span>
                }
                className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

            <div className="flex h-full items-end justify-between p-3 text-white md:p-4">
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold md:text-lg">{category.name}</p>
                    {category.productCount != null && (
                        <p className="text-xs text-white/75">{category.productCount} products</p>
                    )}
                </div>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur transition-colors group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight className="size-4" />
                </span>
            </div>
        </Link>
    );
}