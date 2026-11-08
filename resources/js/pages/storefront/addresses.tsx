import { Head } from '@inertiajs/react';
import { MapPin, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { SAMPLE_ADDRESSES } from '@/config/sample-commerce';
import { useAccountActions } from '@/hooks/use-account-actions';
import FocusLayout from '@/layouts/focus-layout';
import type { Address } from '@/types/commerce';

import { AddressCard } from '../useable-components/address-card';
import { AddressFormSheet } from '../useable-components/address-form-sheet';
import { AnimatedItem, AnimatedList } from '../useable-components/animated-list';
import { EmptyState } from '../useable-components/empty-state';
import { HeaderIconButton } from '../useable-components/focus-header';
import { PageHeading } from '../useable-components/page-heading';

type AddressesPageProps = { addresses?: Address[] };

export default function AddressesPage({ addresses = SAMPLE_ADDRESSES }: AddressesPageProps) {
    const { deleteAddress, setDefaultAddress } = useAccountActions();

    const [list, setList] = useState<Address[]>(addresses);
    const [editing, setEditing] = useState<Address | null>(null);
    const [sheetOpen, setSheetOpen] = useState(false);
    const [deleting, setDeleting] = useState<Address | null>(null);

    useEffect(() => setList(addresses), [addresses]);

    const openAdd = () => {
        setEditing(null);
        setSheetOpen(true);
    };

    const openEdit = (address: Address) => {
        setEditing(address);
        setSheetOpen(true);
    };

    const handleSaved = (saved: Address) =>
        setList((prev) => {
            const base = saved.isDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev;
            return base.some((a) => a.id === saved.id)
                ? base.map((a) => (a.id === saved.id ? saved : a))
                : [...base, saved];
        });

    const makeDefault = (address: Address) => {
        setList((prev) => prev.map((a) => ({ ...a, isDefault: a.id === address.id })));
        setDefaultAddress(address.id);
    };

    const confirmDelete = () => {
        if (!deleting) return;
        setList((prev) => prev.filter((a) => a.id !== deleting.id));
        deleteAddress(deleting.id);
        setDeleting(null);
    };

    return (
        <FocusLayout
            title="Saved addresses"
            backHref="/account"
            actions={
                <HeaderIconButton aria-label="Add new address" onClick={openAdd}>
                    <Plus className="size-5" />
                </HeaderIconButton>
            }
        >
            <Head title="Saved addresses - Mobile Bazar" />

            <div className="flex flex-col gap-5">
                <PageHeading
                    title="Saved addresses"
                    className="hidden lg:flex"
                    actions={
                        <Button type="button" size="sm" className="rounded-full" onClick={openAdd}>
                            <Plus className="size-4" />
                            Add new
                        </Button>
                    }
                />

                {list.length > 0 ? (
                    // a new address fades in, a deleted one fades out and the rest slide up
                    <AnimatedList className="grid gap-3 md:grid-cols-2 md:gap-4">
                        {list.map((address) => (
                            <AnimatedItem key={address.id}>
                                <AddressCard
                                    address={address}
                                    onEdit={openEdit}
                                    onDelete={setDeleting}
                                    onSetDefault={makeDefault}
                                />
                            </AnimatedItem>
                        ))}
                    </AnimatedList>
                ) : (
                    <div>
                        <EmptyState
                            icon={MapPin}
                            title="No saved addresses"
                            description="Add an address so checkout is faster next time."
                        />
                        <div className="-mt-8 flex justify-center">
                            <Button type="button" className="rounded-full px-6" onClick={openAdd}>
                                <Plus className="size-4" />
                                Add address
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            <AddressFormSheet open={sheetOpen} onOpenChange={setSheetOpen} address={editing} onSaved={handleSaved} />

            <AlertDialog open={!!deleting} onOpenChange={(open) => !open && setDeleting(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete this address?</AlertDialogTitle>
                        <AlertDialogDescription>
                            {deleting ? `${deleting.line1}, ${deleting.city} will be removed from your saved addresses.` : ''}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Keep it</AlertDialogCancel>
                        <AlertDialogAction onClick={confirmDelete}>Delete</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </FocusLayout>
    );
}