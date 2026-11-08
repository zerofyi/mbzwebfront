import { Head, router, useForm } from '@inertiajs/react';
import { Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';

import { Button } from '@/components/ui/button';
import { INFO_ENDPOINTS } from '@/config/info';
import { ENDPOINTS } from '@/config/storefront';

import { AuthShell } from '../useable-components/auth-shell';

type VerifyEmailPageProps = {
    /** Laravel sends "verification-link-sent" after a resend. */
    status?: string;
    email?: string | null;
};

export default function VerifyEmailPage({ status, email }: VerifyEmailPageProps) {
    const { post, processing } = useForm({});

    const resend = (e: FormEvent) => {
        e.preventDefault();
        post(INFO_ENDPOINTS.resendVerification);
    };

    return (
        <AuthShell
            title="Verify your email"
            subtitle={
                email
                    ? `We sent a verification link to ${email}. Open it to finish setting up your account.`
                    : 'We sent you a verification link. Open it to finish setting up your account.'
            }
            footer={
                <Button
                    type="button"
                    variant="link"
                    className="text-primary h-auto p-0 font-medium"
                    onClick={() => router.post(ENDPOINTS.logout)}
                >
                    Log out
                </Button>
            }
        >
            <Head title="Verify email - Mobile Bazar" />

            {status === 'verification-link-sent' && (
                <p role="status" className="mb-4 rounded-xl bg-green-600/10 px-3 py-2 text-sm font-medium text-green-700 dark:text-green-400">
                    A new verification link has been sent to your email.
                </p>
            )}

            <form onSubmit={resend} className="space-y-3">
                <Button type="submit" disabled={processing} className="h-12 w-full rounded-full text-base">
                    {processing && <Loader2 className="size-4 animate-spin" />}
                    Resend verification email
                </Button>
                <p className="text-muted-foreground text-center text-xs">
                    Cannot find it? Check your spam folder.
                </p>
            </form>
        </AuthShell>
    );
}