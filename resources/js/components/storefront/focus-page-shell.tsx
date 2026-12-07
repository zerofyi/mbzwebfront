import type { ReactNode } from 'react';

import { DEMO_CART_COUNT } from '@/config/sample/sample-data';
import FocusLayout from '@/layouts/focus-layout';

import { CartIconButton } from './cart-icon-button';

type FocusPageShellProps = {
    title: string;
    backHref?: string;
    cartCount?: number;
    /** Extra phone-header buttons, shown before the cart button. */
    actions?: ReactNode;
    desktopHeader?: 'full' | 'minimal';
    children: ReactNode;
};

/**
 * FocusLayout pre-wired for account/support pages: title, back link and
 * the cart button in the phone top bar. Extra header buttons opt in via
 * the actions prop. Pages with a sticky action bar or other custom layout
 * needs keep using FocusLayout directly.
 */
export function FocusPageShell({
    title,
    backHref,
    cartCount = DEMO_CART_COUNT,
    actions,
    desktopHeader,
    children,
}: FocusPageShellProps) {
    return (
        <FocusLayout
            title={title}
            backHref={backHref}
            cartCount={cartCount}
            desktopHeader={desktopHeader}
            actions={
                <>
                    {actions}
                    <CartIconButton count={cartCount} />
                </>
            }
        >
            {children}
        </FocusLayout>
    );
}
