import { cn } from '@/lib/utils';

import { DesktopNavbar } from './desktop-navbar';
import { MobileHeader } from './mobile-header';

type SiteHeaderProps = {
    cartCount?: number;
    hasNotifications?: boolean;
    showSearch?: boolean;
    /** Phones only: slide the header out of view (used by hide-on-scroll). */
    hidden?: boolean;
};

/** Shows the mobile header below lg and the desktop navbar from lg up. */
export function SiteHeader({
    cartCount = 0,
    hasNotifications = false,
    showSearch = true,
    hidden = false,
}: SiteHeaderProps) {
    return (
        <header
            className={cn(
                'bg-background/90 sticky top-0 z-40 backdrop-blur lg:border-b',
                // "visibility" is animated too, so a hidden header can never be tabbed into
                'transition-[transform,translate,visibility] duration-300 ease-out motion-reduce:transition-none',
                hidden && 'max-lg:invisible max-lg:-translate-y-full',
            )}
        >
            <MobileHeader
                cartCount={cartCount}
                hasNotifications={hasNotifications}
                showSearch={showSearch}
            />
            <DesktopNavbar
                cartCount={cartCount}
                hasNotifications={hasNotifications}
                showSearch={showSearch}
            />
        </header>
    );
}