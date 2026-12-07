import { DEMO, unsplash } from '@/config/sample/demo-images';
import type { StoreDetail, StoreHours } from '@/types/stores';

/* Demo stores. Delete this file once your controller sends real stores. */

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** Same hours Monday to Saturday. `sunday` = [opens, closes] or null for closed. */
const week = (opens: string, closes: string, sunday: [string, string] | null): StoreHours[] =>
    DAYS.map((day) => {
        if (day !== 'Sunday') return { day, opens, closes };
        return sunday ? { day, opens: sunday[0], closes: sunday[1] } : { day, opens: null, closes: null };
    });

const SHOP = 'photo-1441986300917-64674bd600d8';
const RETAIL = 'photo-1472851294608-062f824d29cc';

const gallery = (first: string) => [
    unsplash(first, 1200, 900),
    unsplash(DEMO.phone1, 1200, 900),
    unsplash(DEMO.watch1, 1200, 900),
    unsplash(DEMO.headphones1, 1200, 900),
];

export const SAMPLE_STORE_LIST: StoreDetail[] = [
    {
        id: 1,
        slug: 'dinhata',
        name: 'Mobile Bazar - Dinhata',
        address: 'Main Road, Near Bus Stand',
        city: 'Dinhata',
        pincode: '736135',
        phone: '+919000000001',
        whatsapp: '919000000001',
        email: 'dinhata@mobilebazar.example',
        lat: 26.1298,
        lng: 89.4742,
        rating: 4.7,
        reviews: 412,
        opensAt: '10:00',
        closesAt: '21:00',
        hours: week('10:00', '21:00', ['11:00', '19:00']),
        image: unsplash(SHOP, 800, 450),
        images: gallery(SHOP),
        description:
            'Our flagship store. See, hold and try new and certified used phones before you buy, with friendly staff to help you choose.',
        services: ['New phones', 'Used phones', 'Repairs', 'Accessories', 'Exchange'],
        facilities: ['Parking available', 'Air conditioned', 'UPI & cards accepted', 'Free screen guard fitting'],
        brands: ['Apple', 'Samsung', 'Xiaomi', 'Realme', 'Oppo', 'Vivo'],
    },
    {
        id: 2,
        slug: 'cooch-behar',
        name: 'Mobile Bazar - Cooch Behar',
        address: 'Rupnarayan Road',
        city: 'Cooch Behar',
        pincode: '736101',
        phone: '+919000000002',
        whatsapp: '919000000002',
        lat: 26.3452,
        lng: 89.4482,
        rating: 4.5,
        reviews: 268,
        opensAt: '10:00',
        closesAt: '21:30',
        hours: week('10:00', '21:30', ['11:00', '20:00']),
        image: unsplash(RETAIL, 800, 450),
        images: gallery(RETAIL),
        description: 'A busy city-centre store with the widest range of accessories in town.',
        services: ['New phones', 'Used phones', 'Accessories'],
        facilities: ['Air conditioned', 'UPI & cards accepted'],
        brands: ['Apple', 'Samsung', 'OnePlus', 'boAt', 'Noise'],
    },
    {
        id: 3,
        slug: 'siliguri',
        name: 'Mobile Bazar - Siliguri',
        address: 'Hill Cart Road',
        city: 'Siliguri',
        pincode: '734001',
        phone: '+919000000003',
        whatsapp: '919000000003',
        lat: 26.7271,
        lng: 88.3953,
        rating: 4.6,
        reviews: 530,
        opensAt: '10:30',
        closesAt: '21:30',
        hours: week('10:30', '21:30', ['11:00', '20:00']),
        image: unsplash(SHOP, 800, 451),
        images: gallery(SHOP),
        description: 'Our biggest showroom, with an in-house repair desk and exchange counter.',
        services: ['New phones', 'Repairs', 'Accessories', 'Exchange'],
        facilities: ['Parking available', 'Air conditioned', 'UPI & cards accepted', 'Same-day repairs'],
        brands: ['Apple', 'Samsung', 'Xiaomi', 'Realme', 'Vivo', 'Nothing'],
    },
    {
        id: 4,
        slug: 'jalpaiguri',
        name: 'Mobile Bazar - Jalpaiguri',
        address: 'Court More',
        city: 'Jalpaiguri',
        pincode: '735101',
        phone: '+919000000004',
        lat: 26.5167,
        lng: 88.7167,
        rating: 4.4,
        reviews: 143,
        opensAt: '10:00',
        closesAt: '20:30',
        hours: week('10:00', '20:30', null),
        image: unsplash(RETAIL, 800, 451),
        images: gallery(RETAIL),
        description: 'A compact store for certified used phones and everyday accessories.',
        services: ['Used phones', 'Accessories'],
        facilities: ['UPI & cards accepted'],
        brands: ['Samsung', 'Xiaomi', 'Realme', 'boAt'],
    },
];