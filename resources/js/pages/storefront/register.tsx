import { Head, Link, useForm } from '@inertiajs/react';
import { Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { COMMERCE_ENDPOINTS } from '@/config/commerce';

import { AuthShell } from '../useable-components/auth-shell';
import { PasswordField } from '../useable-components/password-field';
import { Stagger, StaggerItem } from '../useable-components/stagger';
import { TextField } from '../useable-components/text-field';

export default function RegisterPage() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(COMMERCE_ENDPOINTS.register, {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthShell
            title="Create your account"
            subtitle="Save your wishlist, track orders and get exclusive offers."
            footer={
                <>
                    Already have an account?{' '}
                    <Link href={COMMERCE_ENDPOINTS.login} className="text-primary font-medium">
                        Log in
                    </Link>
                </>
            }
        >
            <Head title="Sign up - Mobile Bazar" />

            <form onSubmit={submit}>
                <Stagger gap={0.05} delay={0.1} className="space-y-4">
                    <StaggerItem>
                        <TextField
                            id="name"
                            label="Full name"
                            autoComplete="name"
                            autoFocus
                            required
                            value={data.name}
                            error={errors.name}
                            onChange={(e) => setData('name', e.target.value)}
                        />
                    </StaggerItem>
                    <StaggerItem>
                        <TextField
                            id="phone"
                            label="Mobile number"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            maxLength={10}
                            pattern="[0-9]{10}"
                            required
                            value={data.phone}
                            error={errors.phone}
                            onChange={(e) => setData('phone', e.target.value.replace(/\D/g, ''))}
                        />
                    </StaggerItem>
                    <StaggerItem>
                        <TextField
                            id="email"
                            label="Email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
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
                            autoComplete="new-password"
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
                            label="Confirm password"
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
                            Create account
                        </Button>
                    </StaggerItem>

                    <StaggerItem>
                        <p className="text-muted-foreground text-center text-xs">
                            By signing up you agree to our{' '}
                            <Link href="/policies" className="text-foreground underline underline-offset-2">
                                terms and policies
                            </Link>
                            .
                        </p>
                    </StaggerItem>
                </Stagger>
            </form>
        </AuthShell>
    );
}