import { Head } from '@inertiajs/react';

import { POLICIES } from '@/config/policies';
import FocusLayout from '@/layouts/focus-layout';

import { LinkList } from '../useable-components/link-list';
import { PageHeading } from '../useable-components/page-heading';

export default function PoliciesPage() {
    return (
        <FocusLayout title="Terms & policies" backHref="/account">
            <Head title="Terms & policies - Mobile Bazar" />

            <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
                <PageHeading
                    title="Terms & policies"
                    description="How we work, in plain words."
                    className="hidden lg:flex"
                />

                <LinkList
                    items={POLICIES.map((p) => ({
                        label: p.title,
                        description: p.summary,
                        href: `/policies/${p.slug}`,
                        icon: p.icon,
                    }))}
                />
            </div>
        </FocusLayout>
    );
}