import { Head, Link, useForm } from '@inertiajs/react';
import { Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { COMMERCE_ENDPOINTS } from '@/config/commerce';

import { AuthShell } from '../useable-components/auth-shell';
import { FadeUp } from '../useable-components/fade-up';
import { Stagger, StaggerItem } from '../useable-components/stagger';
import { TextField } from '../useable-components/text-field';

type ForgotPasswordPageProps = { status?: string };

export default function ForgotPasswordPage({ status }: ForgotPasswordPageProps) {
    const { data, setData, post, processing, errors } = useForm({ email: '' });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(COMMERCE_ENDPOINTS.forgotPassword);
    };

    return (
        <AuthShell
            title="Forgot your password?"
            subtitle="Enter your email and we will send you a link to set a new one."
            footer={
                <Link href={COMMERCE_ENDPOINTS.login} className="text-primary font-medium">
                    Back to log in
                </Link>
            }
        >
            <Head title="Forgot password - Mobile Bazar" />

            {status && (
                <FadeUp y={-6} className="mb-4">
                    <p role="status" className="rounded-xl bg-green-600/10 px-3 py-2 text-sm font-medium text-green-700 dark:text-green-400">
                        {status}
                    </p>
                </FadeUp>
            )}

            <form onSubmit={submit}>
                <Stagger gap={0.06} delay={0.1} className="space-y-4">
                    <StaggerItem>
                        <TextField
                            id="email"
                            label="Email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            autoFocus
                            required
                            placeholder="you@example.com"
                            value={data.email}
                            error={errors.email}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                    </StaggerItem>

                    <StaggerItem>
                        <Button type="submit" disabled={processing} className="h-12 w-full rounded-full text-base">
                            {processing && <Loader2 className="size-4 animate-spin" />}
                            Send reset link
                        </Button>
                    </StaggerItem>
                </Stagger>
            </form>
        </AuthShell>
    );
}