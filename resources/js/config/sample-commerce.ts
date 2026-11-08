import { SAMPLE_PRODUCTS, SAMPLE_STORES } from '@/config/sample-data';
import type { Address, Order, OrderItem } from '@/types/commerce';
import type { Product } from '@/types/storefront';

/* Demo data for the new pages. Delete this file once controllers send real props. */

export const SAMPLE_ADDRESSES: Address[] = [
    { id: 1, name: 'Rahul Sharma', phone: '9000000000', line1: 'House 12, Station Road', line2: null, landmark: 'Near Bus Stand', city: 'Dinhata', state: 'West Bengal', pincode: '736135', type: 'home', isDefault: true },
    { id: 2, name: 'Rahul Sharma', phone: '9000000000', line1: 'Shop 4, Main Market', line2: null, landmark: null, city: 'Cooch Behar', state: 'West Bengal', pincode: '736101', type: 'work' },
];

const toItem = (p: Product, quantity = 1): OrderItem => ({
    id: p.id,
    name: p.name,
    href: p.href,
    image: p.image,
    brand: p.brand,
    quantity,
    price: p.price,
    condition: p.condition,
});

const [galaxy, iphone, , , neckband, charger] = SAMPLE_PRODUCTS;

export const SAMPLE_ORDERS: Order[] = [
    {
        id: 102,
        number: 'MB-1049',
        status: 'placed',
        placedAt: '2026-11-03T10:05:00+05:30',
        expectedBy: '2026-11-07T00:00:00+05:30',
        items: [toItem(neckband, 1), toItem(charger, 1)],
        mrpTotal: 2498,
        discount: 1100,
        deliveryFee: 0,
        total: 1398,
        paymentMethod: 'upi',
        paymentStatus: 'paid',
        deliveryMethod: 'delivery',
        address: SAMPLE_ADDRESSES[0],
        timeline: [
            { label: 'Order placed', description: 'We have received your order', at: '2026-11-03T10:05:00+05:30' },
            { label: 'Confirmed', description: 'Seller is preparing your items' },
            { label: 'Packed' },
            { label: 'Shipped' },
            { label: 'Out for delivery' },
            { label: 'Delivered' },
        ],
    },
    {
        id: 101,
        number: 'MB-1048',
        status: 'shipped',
        placedAt: '2026-10-31T11:20:00+05:30',
        expectedBy: '2026-11-05T00:00:00+05:30',
        items: [toItem(iphone, 1), toItem(neckband, 2)],
        mrpTotal: 55898,
        discount: 15301,
        deliveryFee: 0,
        total: 40597,
        paymentMethod: 'upi',
        paymentStatus: 'paid',
        deliveryMethod: 'delivery',
        address: SAMPLE_ADDRESSES[0],
        timeline: [
            { label: 'Order placed', at: '2026-10-31T11:20:00+05:30' },
            { label: 'Confirmed', at: '2026-10-31T11:45:00+05:30' },
            { label: 'Packed', at: '2026-11-01T10:10:00+05:30' },
            { label: 'Shipped', description: 'On the way to your city', at: '2026-11-02T09:30:00+05:30' },
            { label: 'Out for delivery' },
            { label: 'Delivered' },
        ],
    },
    {
        id: 100,
        number: 'MB-1031',
        status: 'delivered',
        placedAt: '2026-10-12T15:00:00+05:30',
        items: [toItem(galaxy, 1)],
        mrpTotal: 18999,
        discount: 3000,
        deliveryFee: 0,
        total: 15999,
        paymentMethod: 'cod',
        paymentStatus: 'paid',
        deliveryMethod: 'delivery',
        address: SAMPLE_ADDRESSES[1],
        timeline: [
            { label: 'Order placed', at: '2026-10-12T15:00:00+05:30' },
            { label: 'Confirmed', at: '2026-10-12T15:20:00+05:30' },
            { label: 'Packed', at: '2026-10-13T10:00:00+05:30' },
            { label: 'Shipped', at: '2026-10-13T18:00:00+05:30' },
            { label: 'Out for delivery', at: '2026-10-15T09:00:00+05:30' },
            { label: 'Delivered', at: '2026-10-15T13:40:00+05:30' },
        ],
    },
    {
        id: 99,
        number: 'MB-1020',
        status: 'cancelled',
        placedAt: '2026-10-05T12:00:00+05:30',
        items: [toItem({ ...SAMPLE_PRODUCTS[4], id: 5, price: 249, mrp: 499, name: 'Type-C Braided Fast Charging Cable 1.5m' }, 1)],
        mrpTotal: 499,
        discount: 250,
        deliveryFee: 49,
        total: 298,
        paymentMethod: 'upi',
        paymentStatus: 'refunded',
        deliveryMethod: 'delivery',
        address: SAMPLE_ADDRESSES[0],
        timeline: [
            { label: 'Order placed', at: '2026-10-05T12:00:00+05:30' },
            { label: 'Order cancelled', description: 'Refund sent to your UPI account', at: '2026-10-05T14:30:00+05:30' },
        ],
    },
];

export const SAMPLE_PICKUP_STORES = SAMPLE_STORES;