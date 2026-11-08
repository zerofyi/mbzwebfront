import { Head } from '@inertiajs/react';
import {
    Bell,
    FileText,
    Info,
    LifeBuoy,
    MapPin,
    Package,
    Palette,
    Tag,
    Trash2,
    TrendingDown,
    UserRound,
} from 'lucide-react';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { APP_VERSION } from '@/config/account';
import { SAMPLE_USER } from '@/config/sample-data';
import { STORE_NAME } from '@/config/storefront';
import { usePreferences, type Preferences } from '@/hooks/use-preferences';
import FocusLayout from '@/layouts/focus-layout';
import { clearRecentSearches, getRecentSearches } from '@/lib/recent-searches';
import { toast } from '@/lib/toast';
import type { User } from '@/types/storefront';

import { LinkList } from '../useable-components/link-list';
import { PageHeading } from '../useable-components/page-heading';
import { SettingRow, SettingsSection } from '../useable-components/settings-section';
import { ThemeToggle } from '../useable-components/theme-toggle';

type SettingsPageProps = {
    /** null = guest: only the settings that do not need an account are shown. */
    user?: User | null;
    /** Saved notification choices from the server. */
    preferences?: Partial<Preferences>;
    cartCount?: number;
};

export default function SettingsPage({ user = SAMPLE_USER, preferences, cartCount = 2 }: SettingsPageProps) {
    const { prefs, update } = usePreferences(preferences);
    const [hasRecent, setHasRecent] = useState(false);

    useEffect(() => setHasRecent(getRecentSearches().length > 0), []);

    const clearSearches = () => {
        clearRecentSearches();
        setHasRecent(false);
        toast({ title: 'Recent searches cleared' });
    };

    return (
        <FocusLayout title="Settings" backHref="/account" cartCount={cartCount}>
            <Head title="Settings - Mobile Bazar" />

            <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
                <PageHeading
                    title="Settings"
                    description="Make Mobile Bazar work the way you like."
                    className="hidden lg:flex"
                />

                <SettingsSection title="Appearance">
                    <div className="flex flex-col gap-4 p-4">
                        <div className="flex items-center gap-3">
                            <span className="bg-muted flex size-9 shrink-0 items-center justify-center rounded-full">
                                <Palette className="size-4" />
                            </span>
                            <div>
                                <p className="text-sm leading-snug font-medium">Theme</p>
                                <p className="text-muted-foreground text-xs">Light, dark, or match your device</p>
                            </div>
                        </div>
                        <ThemeToggle />
                    </div>
                </SettingsSection>

                {user && (
                    <SettingsSection title="Notifications">
                        <SettingRow
                            icon={Package}
                            title="Order updates"
                            description="When your order ships or arrives"
                            htmlFor="pref-orders"
                        >
                            <Switch
                                id="pref-orders"
                                checked={prefs.orderUpdates}
                                onCheckedChange={(value) => update('orderUpdates', value)}
                            />
                        </SettingRow>
                        <SettingRow
                            icon={Tag}
                            title="Offers & deals"
                            description="Sales and new arrivals"
                            htmlFor="pref-offers"
                        >
                            <Switch
                                id="pref-offers"
                                checked={prefs.offers}
                                onCheckedChange={(value) => update('offers', value)}
                            />
                        </SettingRow>
                        <SettingRow
                            icon={TrendingDown}
                            title="Wishlist price drops"
                            description="When something you saved gets cheaper"
                            htmlFor="pref-price"
                        >
                            <Switch
                                id="pref-price"
                                checked={prefs.priceDrops}
                                onCheckedChange={(value) => update('priceDrops', value)}
                            />
                        </SettingRow>
                    </SettingsSection>
                )}

                <SettingsSection title="Privacy">
                    <SettingRow icon={Trash2} title="Recent searches" description="Words you searched for on this device">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={!hasRecent}
                            onClick={clearSearches}
                            className="rounded-full"
                        >
                            Clear
                        </Button>
                    </SettingRow>
                </SettingsSection>

                {user && (
                    <LinkList
                        title="Account"
                        items={[
                            { label: 'Edit profile', href: '/account/profile', icon: UserRound, description: 'Name, phone, email and password' },
                            { label: 'Saved addresses', href: '/account/addresses', icon: MapPin, description: 'Where we deliver your orders' },
                            { label: 'Notifications', href: '/account/notifications', icon: Bell, description: 'Your messages from us' },
                        ]}
                    />
                )}

                <LinkList
                    title="Help & about"
                    items={[
                        { label: 'Help & support', href: '/support', icon: LifeBuoy, description: 'Call, WhatsApp or email us' },
                        { label: 'About us', href: '/about', icon: Info },
                        { label: 'Terms & policies', href: '/policies', icon: FileText },
                    ]}
                />

                <p className="text-muted-foreground text-center text-xs">
                    {STORE_NAME} · Version {APP_VERSION}
                </p>
            </div>
        </FocusLayout>
    );
}