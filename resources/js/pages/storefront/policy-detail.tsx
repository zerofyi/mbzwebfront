import { Head } from '@inertiajs/react';
import { FileQuestion } from 'lucide-react';

import { POLICIES, findPolicy } from '@/config/policies';
import FocusLayout from '@/layouts/focus-layout';
import { formatDate } from '@/lib/date';

import { Breadcrumbs } from '../useable-components/breadcrumbs';
import { EmptyState } from '../useable-components/empty-state';
import { LinkList } from '../useable-components/link-list';
import { PageHeading } from '../useable-components/page-heading';

type PolicyDetailPageProps = {
    /** terms | privacy | returns | warranty | shipping */
    slug?: string;
};

export default function PolicyDetailPage({ slug = 'terms' }: PolicyDetailPageProps) {
    const policy = findPolicy(slug);

    if (!policy) {
        return (
            <FocusLayout title="Policy" backHref="/policies">
                <Head title="Policy not found - Mobile Bazar" />
                <EmptyState
                    icon={FileQuestion}
                    title="We could not find that page"
                    action={{ label: 'See all policies', href: '/policies' }}
                />
            </FocusLayout>
        );
    }

    const others = POLICIES.filter((p) => p.slug !== policy.slug);

    return (
        <FocusLayout title={policy.title} backHref="/policies">
            <Head title={`${policy.title} - Mobile Bazar`} />

            <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
                <Breadcrumbs
                    items={[
                        { label: 'Home', href: '/' },
                        { label: 'Policies', href: '/policies' },
                        { label: policy.title },
                    ]}
                />

                <PageHeading
                    title={policy.title}
                    description={`Last updated ${formatDate(policy.updated)}`}
                    className="hidden lg:flex"
                />
                <p className="text-muted-foreground -mt-2 text-sm lg:hidden">
                    Last updated {formatDate(policy.updated)}
                </p>

                <article className="flex flex-col gap-6">
                    {policy.sections.map((section) => (
                        <section key={section.heading}>
                            <h2 className="text-base font-semibold md:text-lg">{section.heading}</h2>
                            {section.paragraphs.map((text) => (
                                <p key={text} className="text-muted-foreground mt-2 text-sm leading-relaxed md:text-base">
                                    {text}
                                </p>
                            ))}
                        </section>
                    ))}
                </article>

                <div className="mt-2">
                    <LinkList
                        title="Other policies"
                        items={others.map((p) => ({
                            label: p.title,
                            href: `/policies/${p.slug}`,
                            icon: p.icon,
                        }))}
                    />
                </div>
            </div>
        </FocusLayout>
    );
}