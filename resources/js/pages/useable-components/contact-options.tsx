import { Link } from '@inertiajs/react';
import { Mail, MessageCircle, Phone, Store, type LucideIcon } from 'lucide-react';

import { SUPPORT } from '@/config/commerce';

type Option = { icon: LucideIcon; title: string; text: string; href: string; internal?: boolean };

const OPTIONS: Option[] = [
    { icon: Phone, title: 'Call us', text: SUPPORT.phoneDisplay, href: `tel:${SUPPORT.phone}` },
    { icon: MessageCircle, title: 'WhatsApp', text: 'Chat with us', href: `https://wa.me/${SUPPORT.whatsapp}` },
    { icon: Mail, title: 'Email', text: SUPPORT.email, href: `mailto:${SUPPORT.email}` },
    { icon: Store, title: 'Visit a store', text: 'Find a store near you', href: '/stores', internal: true },
];

const tileClass =
    'hover:bg-muted/60 active:bg-muted flex items-center gap-3 rounded-2xl border p-3.5 transition-colors';

export function ContactOptions() {
    return (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {OPTIONS.map(({ icon: Icon, title, text, href, internal }) => {
                const content = (
                    <>
                        <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
                            <Icon className="size-5" />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-sm font-semibold">{title}</span>
                            <span className="text-muted-foreground block truncate text-xs">{text}</span>
                        </span>
                    </>
                );

                return internal ? (
                    <Link key={title} href={href} className={tileClass}>
                        {content}
                    </Link>
                ) : (
                    <a key={title} href={href} className={tileClass} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                        {content}
                    </a>
                );
            })}
        </div>
    );
}