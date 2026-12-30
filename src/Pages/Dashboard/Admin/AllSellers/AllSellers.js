import React from 'react';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../../../../api/client';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { EmptyState, PageHead, Status, TableButton } from '../../../../Components/Dashboard';

const AllSellers = () => {
    const { data: sellers = [], refetch, isLoading, error } = useQuery({
        queryKey: ['sellers'],
        queryFn: () => api('/users', { params: { role: 'Seller' } }).then(res => res.data)
    })

    const handleDelete = (seller) => {
        if (!window.confirm(`Delete ${seller.name} and all of their listings? This can’t be undone.`)) return;
        api(`/users/${seller._id}`, { method: "DELETE" })
            .then(() => {
                toast.success("Seller deleted")
                refetch()
            })
            .catch(error => toast.error(error.message))
    }

    const handleVerify = (seller) => {
        api(`/users/${seller._id}/verify`, { method: "PATCH" })
            .then(() => {
                toast.success(`${seller.name} is now verified`)
                refetch()
            })
            .catch(error => toast.error(error.message))
    }

    if (isLoading) return <BigLoading></BigLoading>

    const waiting = sellers.filter((seller) => !seller.verify).length;

    return (
        <>
            <PageHead title="All sellers" subtitle={waiting ? `${waiting} of ${sellers.length} sellers ${waiting === 1 ? 'is' : 'are'} waiting to be verified` : 'Every seller is verified'} />
            {error && <p role="alert" className="text-[#B3261E]">{error.message}</p>}
            {sellers.length === 0 ? (
                <EmptyState title="No sellers yet" />
            ) : (
                <div className="overflow-x-auto">
                    <table className="t min-w-[640px]">
                        <thead>
                            <tr>
                                <th scope="col">Seller</th>
                                <th scope="col">Email</th>
                                <th scope="col">Verification</th>
                                <th scope="col"><span className="sr-only">Actions</span></th>
                            </tr>
                        </thead>
                        <tbody>
                            {sellers.map((seller) => (
                                <tr key={seller._id}>
                                    <th scope="row"><span className="font-semibold">{seller.name}</span></th>
                                    <td data-l="Email">{seller.email}</td>
                                    <td data-l="Verification">
                                        {seller.verify
                                            ? <Status paid>Verified</Status>
                                            : <TableButton tone="outline" aria-label={`Verify ${seller.name}`} onClick={() => handleVerify(seller)}>Verify seller</TableButton>}
                                    </td>
                                    <td data-l=""><TableButton tone="danger" aria-label={`Delete ${seller.name}`} onClick={() => handleDelete(seller)}>Delete</TableButton></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
};

export default AllSellers;
