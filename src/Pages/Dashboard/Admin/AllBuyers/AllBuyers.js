import React from 'react';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../../../../api/client';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { EmptyState, PageHead, TableButton } from '../../../../Components/Dashboard';

const AllBuyers = () => {
    const { data: buyers = [], refetch, isLoading, error } = useQuery({
        queryKey: ['buyers'],
        queryFn: () => api('/users', { params: { role: 'Buyer' } }).then(res => res.data)
    })

    const handleDelete = (buyer) => {
        if (!window.confirm(`Delete ${buyer.name}? This can’t be undone.`)) return;
        api(`/users/${buyer._id}`, { method: "DELETE" })
            .then(() => {
                toast.success("Buyer deleted")
                refetch()
            })
            .catch(error => toast.error(error.message))
    }

    if (isLoading) return <BigLoading></BigLoading>

    return (
        <>
            <PageHead title="All buyers" subtitle={buyers.length === 1 ? '1 buyer' : `${buyers.length} buyers`} />
            {error && <p role="alert" className="text-[#B3261E]">{error.message}</p>}
            {buyers.length === 0 ? (
                <EmptyState title="No buyers yet" />
            ) : (
                <div className="overflow-x-auto">
                    <table className="t min-w-[600px]">
                        <thead>
                            <tr>
                                <th scope="col" className="w-[36%]">Buyer</th>
                                <th scope="col" className="w-1/2">Email</th>
                                <th scope="col" className="w-[14%]"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {buyers.map((buyer) => (
                                <tr key={buyer._id}>
                                    <th scope="row"><span className="font-semibold">{buyer.name}</span></th>
                                    <td data-l="Email">{buyer.email}</td>
                                    <td data-l=""><TableButton tone="danger" aria-label={`Delete ${buyer.name}`} onClick={() => handleDelete(buyer)}>Delete</TableButton></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
};

export default AllBuyers;
