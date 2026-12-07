import type { LucideIcon } from 'lucide-react';
import { Monitor, Moon, Sun } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Appearance } from '@/hooks/use-appearance';
import { useAppearance } from '@/hooks/use-appearance';
import { cn } from '@/lib/utils';

export default function AppearanceToggleTab({
    className = '',
    // Tabs' own defaultValue/dir are narrower than the div attribute types,
    // so keep them out of the spread.
    defaultValue: _defaultValue,
    dir: _dir,
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    const { appearance, updateAppearance } = useAppearance();

    const tabs: { value: Appearance; icon: LucideIcon; label: string }[] = [
        { value: 'light', icon: Sun, label: 'Light' },
        { value: 'dark', icon: Moon, label: 'Dark' },
        { value: 'system', icon: Monitor, label: 'System' },
    ];

    return (
        <Tabs
            value={appearance}
            onValueChange={(value) => updateAppearance(value as Appearance)}
            className={className}
            {...props}
        >
            <TabsList className="inline-flex gap-1 rounded-lg bg-neutral-100 p-1 dark:bg-neutral-800">
                {tabs.map(({ value, icon: Icon, label }) => (
                    <TabsTrigger
                        key={value}
                        value={value}
                        className={cn(
                            'flex items-center rounded-md px-3.5 py-1.5 transition-colors',
                            'data-[state=active]:bg-white data-[state=active]:shadow-xs dark:data-[state=active]:bg-neutral-700 dark:data-[state=active]:text-neutral-100',
                            'data-[state=inactive]:text-neutral-500 data-[state=inactive]:hover:bg-neutral-200/60 data-[state=inactive]:hover:text-black dark:data-[state=inactive]:text-neutral-400 dark:data-[state=inactive]:hover:bg-neutral-700/60',
                        )}
                    >
                        <Icon className="-ml-1 h-4 w-4" />
                        <span className="ml-1.5 text-sm">{label}</span>
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    );
}
