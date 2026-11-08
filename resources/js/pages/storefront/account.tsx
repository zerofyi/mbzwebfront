import { Head, Link, router } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import { useState } from 'react';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { ACCOUNT_ENDPOINTS, ACCOUNT_SECTIONS, QUICK_LINKS } from '@/config/account';
import { SAMPLE_USER } from '@/config/sample-data';
import { ENDPOINTS } from '@/config/storefront';
import StorefrontLayout from '@/layouts/storefront-layout';
import type { User } from '@/types/storefront';

import { LinkList } from '../useable-components/link-list';
import { PageHeading } from '../useable-components/page-heading';
import { ProfileCard } from '../useable-components/profile-card';
import { Stagger, StaggerItem } from '../useable-components/stagger';

type AccountPageProps = {
    /** Pass null for a guest (shows log in / sign up). */
    user?: User | null;
    unreadNotifications?: number;
    cartCount?: number;
};

export default function AccountPage({
    user = SAMPLE_USER,
    unreadNotifications = 2,
    cartCount = 2,
}: AccountPageProps) {
    const [signOutOpen, setSignOutOpen] = useState(false);

    const sections = ACCOUNT_SECTIONS.filter((s) => user || s.guestVisible).map((section) => ({
        ...section,
        items: section.items.map((item) =>
            item.href === ACCOUNT_ENDPOINTS.notifications && unreadNotifications > 0
                ? { ...item, badge: unreadNotifications }
                : item,
        ),
    }));

    return (
        <StorefrontLayout cartCount={cartCount} showSearch={false}>
            <Head title="My account - Mobile Bazar" />

            <div className="flex flex-col gap-5 pt-1">
                <PageHeading title="My account" className="hidden lg:flex" />

                {/* The profile, tiles and rows rise in one after another (kept quick) */}
                <Stagger
                    gap={0.04}
                    className="flex flex-col gap-5 lg:grid lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-start lg:gap-8"
                >
                    {/* Left: profile + quick tiles */}
                    <div className="flex flex-col gap-4 lg:sticky lg:top-24">
                        <StaggerItem>
                            <ProfileCard user={user} />
                        </StaggerItem>

                        {user && (
                            <div className="grid grid-cols-3 gap-2">
                                {QUICK_LINKS.map(({ label, href, icon: Icon }) => (
                                    <StaggerItem key={href} className="h-full">
                                        <Link
                                            href={href}
                                            className="bg-card hover:bg-muted/60 flex h-full flex-col items-center gap-2 rounded-2xl border py-4 text-xs font-medium transition-colors"
                                        >
                                            <Icon className="text-primary size-5" />
                                            {label}
                                        </Link>
                                    </StaggerItem>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: lists */}
                    <div className="flex flex-col gap-5">
                        {sections.map((section) => (
                            <LinkList key={section.title} title={section.title} items={section.items} />
                        ))}

                        {user && (
                            <StaggerItem>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setSignOutOpen(true)}
                                    className="text-destructive hover:text-destructive h-12 w-full rounded-full"
                                >
                                    <LogOut className="size-4" />
                                    Sign out
                                </Button>
                            </StaggerItem>
                        )}
                    </div>
                </Stagger>
            </div>

            <AlertDialog open={signOutOpen} onOpenChange={setSignOutOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Sign out?</AlertDialogTitle>
                        <AlertDialogDescription>
                            You will need to log in again to see your orders and wishlist.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Stay signed in</AlertDialogCancel>
                        <AlertDialogAction onClick={() => router.post(ENDPOINTS.logout)}>Sign out</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </StorefrontLayout>
    );
}