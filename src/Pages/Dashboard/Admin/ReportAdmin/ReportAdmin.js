import React from 'react';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../../../../api/client';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { EmptyState, ItemCell, PageHead, TableButton } from '../../../../Components/Dashboard';

const ReportAdmin = () => {
    const { data: items = [], refetch, isLoading, error } = useQuery({
        queryKey: ['reportedItems'],
        queryFn: () => api('/products/reported').then(res => res.data)
    })

    const handleDelete = (item) => {
        if (!window.confirm(`Delete the listing “${item.name}”? This can’t be undone.`)) return;
        api(`/products/${item._id}`, { method: "DELETE" })
            .then(() => {
                toast.success("Listing deleted")
                refetch()
            })
            .catch(error => toast.error(error.message))
    }

    if (isLoading) return <BigLoading></BigLoading>

    return (
        <>
            <PageHead title="Reported items" subtitle={items.length === 0 ? 'Nothing needs a decision' : items.length === 1 ? '1 listing needs a decision' : `${items.length} listings need a decision`} />
            {error && <p role="alert" className="text-[#B3261E]">{error.message}</p>}
            {items.length === 0 ? (
                <EmptyState title="No reported listings" text="Listings that buyers report will show up here." />
            ) : (
                <div className="overflow-x-auto">
                    <table className="t min-w-[600px]">
                        <thead>
                            <tr>
                                <th scope="col">Listing</th>
                                <th scope="col">Seller</th>
                                <th scope="col"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr key={item._id}>
                                    <th scope="row"><ItemCell img={item.img} name={item.name} /></th>
                                    <td data-l="Seller">{item.sellerName}</td>
                                    <td data-l=""><TableButton tone="danger" aria-label={`Delete ${item.name}`} onClick={() => handleDelete(item)}>Delete</TableButton></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
};

export default ReportAdmin;
