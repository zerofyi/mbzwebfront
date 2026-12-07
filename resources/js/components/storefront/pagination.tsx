import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import {
    Pagination as UIPagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
} from '@/components/ui/pagination';
import type { Paginated } from '@/types/storefront';

type PaginationProps = {
    paginator: Pick<
        Paginated<unknown>,
        'current_page' | 'last_page' | 'links' | 'prev_page_url' | 'next_page_url'
    >;
    className?: string;
};

/** Works with Laravel's paginator (use ->withQueryString() so filters survive). */
export function Pagination({ paginator, className }: PaginationProps) {
    const { current_page, last_page, links = [], prev_page_url, next_page_url } =
        paginator;

    if (last_page <= 1) {
        return null;
    }

    // keep only numbered links and "..." from Laravel's links array
    const pages = links.filter((l) => /^\d+$/.test(l.label) || l.label === '...');

    return (
        <UIPagination className={className}>
            <PaginationContent>
                <PaginationItem>
                    {prev_page_url ? (
                        <PaginationLink
                            asChild
                            size="default"
                            className="gap-1 px-2.5 sm:pl-2.5"
                        >
                            <Link href={prev_page_url} aria-label="Go to previous page">
                                <ChevronLeft className="size-4" />
                                <span className="hidden sm:inline">Previous</span>
                            </Link>
                        </PaginationLink>
                    ) : (
                        <PaginationLink
                            size="default"
                            aria-disabled="true"
                            className="pointer-events-none gap-1 px-2.5 opacity-50 sm:pl-2.5"
                        >
                            <ChevronLeft className="size-4" />
                            <span className="hidden sm:inline">Previous</span>
                        </PaginationLink>
                    )}
                </PaginationItem>

                {/* Phones: simple "Page x of y" */}
                <PaginationItem className="md:hidden">
                    <span className="text-muted-foreground px-3 text-sm">
                        Page {current_page} of {last_page}
                    </span>
                </PaginationItem>

                {/* Tablet and up: numbers */}
                {pages.map((page, i) =>
                    page.label === '...' || !page.url ? (
                        <PaginationItem key={`gap-${i}`} className="hidden md:list-item">
                            <PaginationEllipsis />
                        </PaginationItem>
                    ) : (
                        <PaginationItem key={page.label} className="hidden md:list-item">
                            <PaginationLink asChild isActive={page.active}>
                                <Link
                                    href={page.url}
                                    aria-current={page.active ? 'page' : undefined}
                                >
                                    {page.label}
                                </Link>
                            </PaginationLink>
                        </PaginationItem>
                    ),
                )}

                <PaginationItem>
                    {next_page_url ? (
                        <PaginationLink
                            asChild
                            size="default"
                            className="gap-1 px-2.5 sm:pr-2.5"
                        >
                            <Link href={next_page_url} aria-label="Go to next page">
                                <span className="hidden sm:inline">Next</span>
                                <ChevronRight className="size-4" />
                            </Link>
                        </PaginationLink>
                    ) : (
                        <PaginationLink
                            size="default"
                            aria-disabled="true"
                            className="pointer-events-none gap-1 px-2.5 opacity-50 sm:pr-2.5"
                        >
                            <span className="hidden sm:inline">Next</span>
                            <ChevronRight className="size-4" />
                        </PaginationLink>
                    )}
                </PaginationItem>
            </PaginationContent>
        </UIPagination>
    );
}
