import logo from '@/assets/mobilebazarlogo.png';
import { cn } from '@/lib/utils';

type LogoMarkProps = {
    /** Give it the size, e.g. "size-10". It is always a circle. */
    className?: string;
};

/**
 * Just the round logo picture. The picture is cropped to fill the circle,
 * so use a square logo for the best result. The white backing keeps a
 * transparent logo visible in dark mode.
 */
export function LogoMark({ className }: LogoMarkProps) {
    return (
        <img
            src={logo}
            alt=""
            draggable={false}
            className={cn(
                'shrink-0 rounded-full bg-white object-cover ring-1 ring-black/10 dark:ring-white/15',
                className,
            )}
        />
    );
}