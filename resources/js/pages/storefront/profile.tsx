import { Head, useForm } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ACCOUNT_ENDPOINTS } from '@/config/account';
import { SAMPLE_USER } from '@/config/sample-data';
import { BACKEND_ENABLED } from '@/config/storefront';
import FocusLayout from '@/layouts/focus-layout';
import type { User } from '@/types/storefront';

import { PageHeading } from '../useable-components/page-heading';
import { PasswordField } from '../useable-components/password-field';
import { TextField } from '../useable-components/text-field';

type ProfilePageProps = { user?: User };

/** true for a moment after you call the setter. */
function useFlash(ms = 2500): [boolean, () => void] {
    const [on, setOn] = useState(false);

    useEffect(() => {
        if (!on) return;
        const t = setTimeout(() => setOn(false), ms);
        return () => clearTimeout(t);
    }, [on, ms]);

    return [on, () => setOn(true)];
}

function Saved({ show }: { show: boolean }) {
    return (
        <AnimatePresence initial={false}>
            {show && (
                <motion.p
                    key="saved"
                    role="status"
                    initial={{ opacity: 0, y: -4, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden text-center text-sm font-medium text-green-600"
                >
                    Changes saved
                </motion.p>
            )}
        </AnimatePresence>
    );
}

export default function ProfilePage({ user = SAMPLE_USER }: ProfilePageProps) {
    const profile = useForm({
        name: user.name,
        phone: (user.phone ?? '').replace(/\D/g, '').slice(-10),
        email: user.email ?? '',
    });

    const password = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const [profileSaved, flashProfile] = useFlash();
    const [passwordSaved, flashPassword] = useFlash();

    const saveProfile = (e: FormEvent) => {
        e.preventDefault();
        if (!BACKEND_ENABLED) return flashProfile(); // demo mode
        profile.patch(ACCOUNT_ENDPOINTS.profile, { preserveScroll: true, onSuccess: flashProfile });
    };

    const savePassword = (e: FormEvent) => {
        e.preventDefault();
        if (!BACKEND_ENABLED) {
            password.reset();
            return flashPassword();
        }
        password.put(ACCOUNT_ENDPOINTS.password, {
            preserveScroll: true,
            onSuccess: () => {
                password.reset();
                flashPassword();
            },
        });
    };

    return (
        <FocusLayout title="Edit profile" backHref="/account">
            <Head title="Edit profile - Mobile Bazar" />

            <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
                <PageHeading title="Edit profile" className="hidden lg:flex" />

                <Card className="gap-5 rounded-2xl p-4 shadow-none md:p-6">
                    <h2 className="text-base font-semibold">Personal details</h2>

                    <form onSubmit={saveProfile} className="space-y-4">
                        <TextField
                            id="name"
                            label="Full name"
                            autoComplete="name"
                            required
                            value={profile.data.name}
                            error={profile.errors.name}
                            onChange={(e) => profile.setData('name', e.target.value)}
                        />
                        <TextField
                            id="phone"
                            label="Mobile number"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            maxLength={10}
                            pattern="[0-9]{10}"
                            required
                            value={profile.data.phone}
                            error={profile.errors.phone}
                            onChange={(e) => profile.setData('phone', e.target.value.replace(/\D/g, ''))}
                        />
                        <TextField
                            id="email"
                            label="Email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            required
                            value={profile.data.email}
                            error={profile.errors.email}
                            onChange={(e) => profile.setData('email', e.target.value)}
                        />

                        <Button type="submit" disabled={profile.processing} className="h-12 w-full rounded-full text-base">
                            {profile.processing && <Loader2 className="size-4 animate-spin" />}
                            Save changes
                        </Button>
                        <Saved show={profileSaved} />
                    </form>
                </Card>

                <Card className="gap-5 rounded-2xl p-4 shadow-none md:p-6">
                    <h2 className="text-base font-semibold">Change password</h2>

                    <form onSubmit={savePassword} className="space-y-4">
                        <PasswordField
                            id="current_password"
                            label="Current password"
                            autoComplete="current-password"
                            required
                            value={password.data.current_password}
                            error={password.errors.current_password}
                            onChange={(e) => password.setData('current_password', e.target.value)}
                        />
                        <PasswordField
                            id="new_password"
                            label="New password"
                            autoComplete="new-password"
                            required
                            hint="At least 8 characters"
                            value={password.data.password}
                            error={password.errors.password}
                            onChange={(e) => password.setData('password', e.target.value)}
                        />
                        <PasswordField
                            id="new_password_confirmation"
                            label="Confirm new password"
                            autoComplete="new-password"
                            required
                            value={password.data.password_confirmation}
                            error={password.errors.password_confirmation}
                            onChange={(e) => password.setData('password_confirmation', e.target.value)}
                        />

                        <Button
                            type="submit"
                            variant="outline"
                            disabled={password.processing}
                            className="h-12 w-full rounded-full text-base"
                        >
                            {password.processing && <Loader2 className="size-4 animate-spin" />}
                            Update password
                        </Button>
                        <Saved show={passwordSaved} />
                    </form>
                </Card>
            </div>
        </FocusLayout>
    );
}