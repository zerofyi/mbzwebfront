import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { DesktopNavbar } from '@/pages/useable-components/desktop-navbar';
import { FocusHeader } from '@/pages/useable-components/focus-header';
import { MinimalDesktopHeader } from '@/pages/useable-components/minimal-desktop-header';
import { MotionProvider } from '@/pages/useable-components/motion-provider';
import { PageContainer } from '@/pages/useable-components/page-container';
import { PageTransition } from '@/pages/useable-components/page-transition';
import { SiteFooter } from '@/pages/useable-components/site-footer';

type FocusLayoutProps = {
    children: ReactNode;
    /** Shown in the phone top bar. */
    title: string;
    backHref?: string;
    showBack?: boolean;
    /** Right side buttons in the phone top bar. */
    actions?: ReactNode;
    cartCount?: number;
    /** 'full' = normal desktop navbar. 'minimal' = logo only (checkout). */
    desktopHeader?: 'full' | 'minimal';
    desktopLabel?: string;
    /** Adds bottom space for a sticky action bar. */
    stickyBar?: boolean;
};

/**
 * Layout for focus pages (product, cart, checkout, orders...).
 * Phones: slim top bar only. No bottom nav, no footer, nothing extra.
 * Desktop: navbar (or minimal header) and footer.
 */
export default function FocusLayout({
    children,
    title,
    backHref,
    showBack = true,
    actions,
    cartCount = 0,
    desktopHeader = 'full',
    desktopLabel = 'Secure checkout',
    stickyBar = false,
}: FocusLayoutProps) {
    return (
        <MotionProvider>
            <div
                className={cn(
                    'bg-background text-foreground min-h-svh',
                    stickyBar ? 'pb-28 lg:pb-10' : 'pb-8 lg:pb-10',
                )}
            >
                <header className="bg-background/90 sticky top-0 z-40 backdrop-blur lg:border-b">
                    <FocusHeader
                        title={title}
                        backHref={backHref}
                        showBack={showBack}
                        actions={actions}
                        className="lg:hidden"
                    />
                    {desktopHeader === 'full' ? (
                        <DesktopNavbar cartCount={cartCount} hasNotifications={false} showSearch />
                    ) : (
                        <MinimalDesktopHeader label={desktopLabel} />
                    )}
                </header>

                <main>
                    <PageTransition>
                        <PageContainer className="pt-2 pb-6 md:pt-5">{children}</PageContainer>
                    </PageTransition>
                </main>

                <div className="hidden lg:block">
                    <SiteFooter />
                </div>
            </div>
        </MotionProvider>
    );
}