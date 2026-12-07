import { Deferred } from '@inertiajs/react';
import { useEffect, useState, type ReactNode } from 'react';

import { DEMO_SKELETON_MS } from '@/config/sample/motion';
import { BACKEND_ENABLED } from '@/config/storefront';

import { FadeUp } from './fade-up';

type DeferredSectionProps = {
    /** Name(s) of the deferred Inertia prop(s) this section needs. */
    data: string | string[];
    /** Skeleton shown until the data has arrived. */
    fallback: ReactNode;
    children: ReactNode;
    /** Demo mode only: extra ms, so sections appear one after another. */
    demoStagger?: number;
    /** Demo mode only: how long to pretend to load. Defaults to DEMO_SKELETON_MS. */
    demoMs?: number;
};

type DemoDeferredProps = {
    delay: number;
    fallback: ReactNode;
    children: ReactNode;
};

/** Demo mode: pretend the data takes a moment, so the skeleton can be seen. */
function DemoDeferred({ delay, fallback, children }: DemoDeferredProps) {
    const [ready, setReady] = useState(delay <= 0);

    useEffect(() => {
        if (ready) return;
        const timer = setTimeout(() => setReady(true), delay);
        return () => clearTimeout(timer);
    }, [ready, delay]);

    return ready ? <FadeUp y={6}>{children}</FadeUp> : <>{fallback}</>;
}

/**
 * Shows a skeleton until the section's data is ready, then fades it in.
 * With the backend on it uses Inertia's real deferred props. In demo mode it
 * fakes a short wait (see config/sample/motion.ts).
 */
export function DeferredSection({ data, fallback, children, demoStagger = 0, demoMs }: DeferredSectionProps) {
    if (BACKEND_ENABLED) {
        return (
            <Deferred data={data} fallback={fallback}>
                <FadeUp y={6}>{children}</FadeUp>
            </Deferred>
        );
    }

    const base = demoMs ?? DEMO_SKELETON_MS;

    return (
        <DemoDeferred delay={base > 0 ? base + demoStagger : 0} fallback={fallback}>
            {children}
        </DemoDeferred>
    );
}