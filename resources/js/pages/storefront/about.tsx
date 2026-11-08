import { Head, Link } from '@inertiajs/react';
import { Store as StoreIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { unsplash } from '@/config/demo-images';
import { ABOUT } from '@/config/info';
import { SAMPLE_STORE_LIST } from '@/config/sample-stores';
import { STORE_NAME } from '@/config/storefront';
import FocusLayout from '@/layouts/focus-layout';

import { AppImage } from '../useable-components/app-image';
import { BenefitList } from '../useable-components/benefit-list';
import { PageHeading } from '../useable-components/page-heading';

type AboutPageProps = {
    storeCount?: number;
    cartCount?: number;
};

export default function AboutPage({ storeCount = SAMPLE_STORE_LIST.length, cartCount = 2 }: AboutPageProps) {
    return (
        <FocusLayout title="About us" backHref="/account" cartCount={cartCount}>
            <Head title={`About us - ${STORE_NAME}`} />

            <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 md:gap-10">
                <PageHeading title="About us" className="hidden lg:flex" />

                {/* Hero */}
                <div className="relative isolate overflow-hidden rounded-3xl bg-neutral-900 text-white">
                    <AppImage
                        src={unsplash('photo-1441986300917-64674bd600d8', 1600, 700)}
                        alt=""
                        fallback={null}
                        className="absolute inset-0 -z-10 size-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    <div className="flex min-h-56 items-end p-5 md:min-h-80 md:p-10">
                        <div className="max-w-xl">
                            <p className="text-[11px] font-medium tracking-[0.2em] text-white/75 uppercase">
                                About {STORE_NAME}
                            </p>
                            <h2 className="mt-2 text-3xl leading-tight font-semibold tracking-tight md:text-4xl">
                                Your trusted mobile shop
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Story */}
                <section className="flex flex-col gap-4">
                    {ABOUT.story.map((paragraph) => (
                        <p key={paragraph} className="text-muted-foreground text-sm leading-relaxed md:text-base">
                            {paragraph}
                        </p>
                    ))}
                </section>

                {/* Why us */}
                <section className="flex flex-col gap-3">
                    <h2 className="text-lg font-semibold tracking-tight">Why {STORE_NAME}</h2>
                    <BenefitList
                        items={ABOUT.values.map((v) => ({ icon: v.icon, title: v.title, text: v.text }))}
                    />
                </section>

                {/* Visit us */}
                <Card className="gap-4 rounded-2xl p-5 shadow-none md:p-6">
                    <div className="flex items-center gap-3">
                        <span className="bg-primary/10 text-primary flex size-11 shrink-0 items-center justify-center rounded-full">
                            <StoreIcon className="size-5" />
                        </span>
                        <div>
                            <h2 className="font-semibold">Come and see for yourself</h2>
                            <p className="text-muted-foreground text-sm">
                                {storeCount} {storeCount === 1 ? 'store' : 'stores'} where you can see and try before you buy.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Button asChild variant="outline" className="h-11 rounded-full">
                            <Link href="/support">Contact us</Link>
                        </Button>
                        <Button asChild className="h-11 rounded-full">
                            <Link href="/stores">Find a store</Link>
                        </Button>
                    </div>
                </Card>
            </div>
        </FocusLayout>
    );
}