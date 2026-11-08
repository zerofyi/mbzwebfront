import type { ReactNode } from 'react';

import { useHideOnScroll } from '@/hooks/use-hide-on-scroll';
import { useMediaQuery } from '@/hooks/use-media-query';
import { cn } from '@/lib/utils';
import { BottomNav } from '@/pages/useable-components/bottom-nav';
import { MotionProvider } from '@/pages/useable-components/motion-provider';
import { PageContainer } from '@/pages/useable-components/page-container';
import { PageTransition } from '@/pages/useable-components/page-transition';
import { SiteFooter } from '@/pages/useable-components/site-footer';
import { SiteHeader } from '@/pages/useable-components/site-header';

type StorefrontLayoutProps = {
    children: ReactNode;
    cartCount?: number;
    showSearch?: boolean;
    /**
     * false (default): children are placed inside PageContainer.
     * true: children render edge to edge (wrap the rest in <PageContainer> yourself).
     */
    fullWidth?: boolean;
    /**
     * Hide the phone tab bar. Use on pages that show their own sticky action
     * bar so the two never stack.
     */
    hideBottomNav?: boolean;
    /**
     * Phones: the header and the tab bar slide away when scrolling down and
     * come back when scrolling up. Desktop is not affected.
     */
    hideOnScroll?: boolean;
};

/** Shared shell for every hub page (home, categories, stores, account). */
export default function StorefrontLayout({
    children,
    cartCount = 0,
    showSearch = true,
    fullWidth = false,
    hideBottomNav = false,
    hideOnScroll = false,
}: StorefrontLayoutProps) {
    const isDesktop = useMediaQuery('(min-width: 1024px)');
    const barsHidden = useHideOnScroll({ enabled: hideOnScroll && !isDesktop });

    return (
        <MotionProvider>
            <div
                className={cn(
                    'bg-background text-foreground min-h-svh lg:pb-8',
                    // floating tab bar needs a little more room than a flat one
                    hideBottomNav ? 'pb-28' : 'pb-32',
                )}
            >
                <SiteHeader cartCount={cartCount} showSearch={showSearch} hidden={barsHidden} />
                <main>
                    <PageTransition>
                        {fullWidth ? children : <PageContainer className="pt-3 pb-6 md:pt-5">{children}</PageContainer>}
                    </PageTransition>
                </main>
                <SiteFooter />
                {!hideBottomNav && <BottomNav hidden={barsHidden} />}
            </div>
        </MotionProvider>
    );
}