import { useQuery } from '@tanstack/react-query';
import React from 'react';
import toast from 'react-hot-toast';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { api } from '../../../../api/client';
import NoElements from '../../NoElements/NoElements';

const AllBuyers = () => {
    const { data: buyers = [], refetch, isLoading } = useQuery({
        queryKey: ['buyers'],
        queryFn: () => api('/users', { params: { role: 'Buyer' } }).then(res => res.data)
    })

    const handleDelete = (id) => {
        api(`/users/${id}`, { method: "DELETE" })
            .then(() => {
                toast.success("Delete Successfully !")
                refetch()
            })
            .catch(error => toast.error(error.message))
    }

    if (isLoading) {
        return <BigLoading></BigLoading>
    }
    if (buyers.length === 0) {
        return <NoElements item="Buyers"></NoElements>
    }
    return (
        <div className="overflow-x-auto w-full">
            <table className="table w-full">

                <thead>
                    <tr>
                        <th>

                        </th>
                        <th>Name</th>
                        <th>Email Address</th>
                        <th>Delete</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>

                    {
                        buyers.map((buyer, i) => <tr key={buyer._id}>
                            <th>
                                {i + 1}
                            </th>
                            <td>{buyer.name}</td>
                            <td>{buyer.email}</td>
                            <td>
                                <button className="btn btn-accent " onClick={() => handleDelete(buyer._id)}>Delete</button>
                            </td>

                        </tr>)
                    }

                </tbody>

            </table>
        </div>
    );
};

export default AllBuyers;