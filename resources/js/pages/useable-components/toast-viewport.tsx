import { Link } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Check, Info, X, type LucideIcon } from 'lucide-react';
import { useEffect, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

import { Button } from '@/components/ui/button';
import { EASE_OUT } from '@/lib/motion';
import {
    dismissToast,
    getServerToasts,
    getToasts,
    subscribeToasts,
    type ToastItem,
    type ToastVariant,
} from '@/lib/toast';
import { cn } from '@/lib/utils';

const STYLES: Record<ToastVariant, { icon: LucideIcon; className: string }> = {
    success: { icon: Check, className: 'bg-green-600 text-white' },
    info: { icon: Info, className: 'bg-primary text-primary-foreground' },
    error: { icon: AlertCircle, className: 'bg-destructive text-white' },
};

const noopSubscribe = () => () => {};

function ToastCard({ item }: { item: ToastItem }) {
    const { icon: Icon, className } = STYLES[item.variant];

    // closes by itself
    useEffect(() => {
        const timer = setTimeout(() => dismissToast(item.id), item.duration);
        return () => clearTimeout(timer);
    }, [item.id, item.duration]);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: -18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="bg-background pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border p-3 pr-2 shadow-lg"
        >
            <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-full', className)}>
                <Icon className="size-4" strokeWidth={2.5} />
            </span>

            <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug font-medium">{item.title}</p>
                {item.description && <p className="text-muted-foreground text-xs leading-snug">{item.description}</p>}
            </div>

            {item.action && (
                <Button asChild variant="ghost" size="sm" className="text-primary shrink-0 rounded-full">
                    <Link href={item.action.href} onClick={() => dismissToast(item.id)}>
                        {item.action.label}
                    </Link>
                </Button>
            )}

            <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Dismiss"
                onClick={() => dismissToast(item.id)}
                className="text-muted-foreground size-8 shrink-0 rounded-full"
            >
                <X className="size-4" />
            </Button>
        </motion.div>
    );
}

/** Shows toast messages at the top of the screen. Mounted once by MotionProvider. */
export function ToastViewport() {
    const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
    const toasts = useSyncExternalStore(subscribeToasts, getToasts, getServerToasts);

    if (!isClient) return null;

    return createPortal(
        <div
            aria-live="polite"
            className="pointer-events-none fixed inset-x-0 top-0 z-[120] flex flex-col items-center gap-2 px-4"
            style={{ paddingTop: 'calc(env(safe-area-inset-top) + 0.75rem)' }}
        >
            <AnimatePresence initial={false}>
                {toasts.map((item) => (
                    <ToastCard key={item.id} item={item} />
                ))}
            </AnimatePresence>
        </div>,
        document.body,
    );
}