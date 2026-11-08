/** Is this nav link the current page? Home only matches "/" exactly. */
export const isActivePath = (path: string, href: string): boolean =>
    href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);