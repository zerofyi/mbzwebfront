import { Head, Link, useForm } from '@inertiajs/react';
import { Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { COMMERCE_ENDPOINTS } from '@/config/commerce';

import { AuthShell } from '../useable-components/auth-shell';
import { FadeUp } from '../useable-components/fade-up';
import { PasswordField } from '../useable-components/password-field';
import { Stagger, StaggerItem } from '../useable-components/stagger';
import { TextField } from '../useable-components/text-field';

type LoginPageProps = {
    status?: string;
    canResetPassword?: boolean;
};

export default function LoginPage({ status, canResetPassword = true }: LoginPageProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(COMMERCE_ENDPOINTS.login, { onFinish: () => reset('password') });
    };

    return (
        <AuthShell
            title="Welcome back"
            subtitle="Log in to track orders and checkout faster."
            footer={
                <>
                    New to Mobile Bazar?{' '}
                    <Link href={COMMERCE_ENDPOINTS.register} className="text-primary font-medium">
                        Create an account
                    </Link>
                </>
            }
        >
            <Head title="Log in - Mobile Bazar" />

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
                        <PasswordField
                            id="password"
                            label="Password"
                            autoComplete="current-password"
                            required
                            placeholder="Enter your password"
                            value={data.password}
                            error={errors.password}
                            onChange={(e) => setData('password', e.target.value)}
                            labelAction={
                                canResetPassword ? (
                                    <Link href={COMMERCE_ENDPOINTS.forgotPassword} className="text-primary text-xs font-medium">
                                        Forgot password?
                                    </Link>
                                ) : undefined
                            }
                        />
                    </StaggerItem>

                    <StaggerItem className="flex items-center gap-2">
                        <Checkbox
                            id="remember"
                            checked={data.remember}
                            onCheckedChange={(checked) => setData('remember', checked === true)}
                        />
                        <Label htmlFor="remember" className="font-normal">
                            Keep me logged in
                        </Label>
                    </StaggerItem>

                    <StaggerItem>
                        <Button type="submit" disabled={processing} className="h-12 w-full rounded-full text-base">
                            {processing && <Loader2 className="size-4 animate-spin" />}
                            Log in
                        </Button>
                    </StaggerItem>
                </Stagger>
            </form>
        </AuthShell>
    );
}