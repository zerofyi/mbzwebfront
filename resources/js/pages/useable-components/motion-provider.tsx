import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

import { CartFlightLayer } from './cart-flight-layer';
import { SplashScreen } from './splash-screen';
import { ToastViewport } from './toast-viewport';

/**
 * Wrap a layout in this once. It makes every animation inside respect the
 * device's "reduce motion" setting, and mounts the add-to-cart flight layer,
 * the toast messages and the loading screen.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <SplashScreen />
            <CartFlightLayer />
            <ToastViewport />
            {children}
        </MotionConfig>
    );
}