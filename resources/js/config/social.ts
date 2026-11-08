export type SocialId = 'instagram' | 'facebook' | 'youtube' | 'x';

/** Replace the web addresses with your real pages. Remove any you do not use. */
export const SOCIAL_LINKS: { id: SocialId; label: string; href: string }[] = [
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/mobilebazar' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/mobilebazar' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@mobilebazar' },
    { id: 'x', label: 'X', href: 'https://x.com/mobilebazar' },
];