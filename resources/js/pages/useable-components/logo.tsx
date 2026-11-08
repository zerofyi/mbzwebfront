import { Link } from '@inertiajs/react';

import { STORE_NAME } from '@/config/storefront';
import { cn } from '@/lib/utils';

import { LogoMark } from './logo-mark';

type LogoProps = {
    className?: string;
    showText?: boolean;
    /** 'lg' is used in the phone header. */
    size?: 'md' | 'lg';
};

/** Round logo + store name. */
export function Logo({ className, showText = true, size = 'md' }: LogoProps) {
    return (
        <Link href="/" aria-label={STORE_NAME} className={cn('flex items-center gap-2.5', className)}>
            <LogoMark className={size === 'lg' ? 'size-11 sm:size-12' : 'size-9 sm:size-10'} />
            {showText && (
                <span
                    className={cn(
                        'font-extrabold tracking-tight whitespace-nowrap',
                        size === 'lg' ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl',
                    )}
                >
                    {STORE_NAME}
                </span>
            )}
        </Link>
    );
}