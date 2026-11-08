import { Head } from '@inertiajs/react';

import { FAQS, SUPPORT } from '@/config/commerce';
import FocusLayout from '@/layouts/focus-layout';

import { ContactOptions } from '../useable-components/contact-options';
import { FaqList } from '../useable-components/faq-list';
import { PageHeading } from '../useable-components/page-heading';

export default function SupportPage() {
    return (
        <FocusLayout title="Help & support" backHref="/account">
            <Head title="Help & support - Mobile Bazar" />

            <div className="flex flex-col gap-6 md:gap-8">
                <PageHeading
                    title="Help & support"
                    description={`We are here ${SUPPORT.hours}.`}
                    className="hidden lg:flex"
                />

                <section aria-label="Contact us" className="flex flex-col gap-3">
                    <h2 className="text-lg font-semibold tracking-tight">Talk to us</h2>
                    <ContactOptions />
                </section>

                <section aria-label="Frequently asked questions" className="flex flex-col gap-3">
                    <h2 className="text-lg font-semibold tracking-tight">Frequently asked questions</h2>
                    <FaqList items={FAQS} />
                </section>
            </div>
        </FocusLayout>
    );
}