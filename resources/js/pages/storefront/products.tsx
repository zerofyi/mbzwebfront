import { Head } from '@inertiajs/react';

export default function Products() {
    return (
        <>
            <Head title="Welcome" />
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#FDFDFC] p-6 text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-white lg:p-8">
                <h1 className="text-3xl font-bold">Storefront Products</h1>
            </main>
        </>
    );
}
