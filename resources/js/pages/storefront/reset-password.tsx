import { Head, useForm } from '@inertiajs/react';
import { Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { ACCOUNT_ENDPOINTS } from '@/config/account';

import { AuthShell } from '../useable-components/auth-shell';
import { PasswordField } from '../useable-components/password-field';
import { Stagger, StaggerItem } from '../useable-components/stagger';
import { TextField } from '../useable-components/text-field';

type ResetPasswordPageProps = {
    token?: string;
    email?: string;
};

export default function ResetPasswordPage({ token = '', email = '' }: ResetPasswordPageProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(ACCOUNT_ENDPOINTS.resetPassword, {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthShell title="Set a new password" subtitle="Choose a password you have not used before.">
            <Head title="Reset password - Mobile Bazar" />

            <form onSubmit={submit}>
                <Stagger gap={0.06} delay={0.1} className="space-y-4">
                    <StaggerItem>
                        <TextField
                            id="email"
                            label="Email"
                            type="email"
                            autoComplete="email"
                            readOnly
                            value={data.email}
                            error={errors.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                    </StaggerItem>
                    <StaggerItem>
                        <PasswordField
                            id="password"
                            label="New password"
                            autoComplete="new-password"
                            autoFocus
                            required
                            hint="At least 8 characters"
                            value={data.password}
                            error={errors.password}
                            onChange={(e) => setData('password', e.target.value)}
                        />
                    </StaggerItem>
                    <StaggerItem>
                        <PasswordField
                            id="password_confirmation"
                            label="Confirm new password"
                            autoComplete="new-password"
                            required
                            value={data.password_confirmation}
                            error={errors.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                        />
                    </StaggerItem>

                    <StaggerItem>
                        <Button type="submit" disabled={processing} className="h-12 w-full rounded-full text-base">
                            {processing && <Loader2 className="size-4 animate-spin" />}
                            Reset password
                        </Button>
                    </StaggerItem>
                </Stagger>
            </form>
        </AuthShell>
    );
}