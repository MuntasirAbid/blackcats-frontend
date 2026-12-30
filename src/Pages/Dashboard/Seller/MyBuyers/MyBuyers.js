import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../../api/client';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { EmptyState, PageHead } from '../../../../Components/Dashboard';

const MyBuyers = () => {
    const { data: orders = [], isLoading, error } = useQuery({
        queryKey: ['myBuyers'],
        queryFn: () => api('/bookings/sales').then(res => res.data)
    })

    if (isLoading) return <BigLoading></BigLoading>

    const people = new Set(orders.map((order) => order.buyerEmail)).size;

    return (
        <>
            <PageHead title="My buyers" subtitle={people === 1 ? '1 person has ordered from you' : `${people} people have ordered from you`} />
            {error && <p role="alert" className="text-[#B3261E]">{error.message}</p>}
            {orders.length === 0 ? (
                <EmptyState title="No orders yet" text="When someone orders from you, their details show up here." />
            ) : (
                <div className="overflow-x-auto">
                    <table className="t min-w-[760px]">
                        <thead>
                            <tr>
                                <th scope="col">Buyer</th>
                                <th scope="col">Ordered</th>
                                <th scope="col">Meeting place</th>
                                <th scope="col">Phone</th>
                                <th scope="col">Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((order) => (
                                <tr key={order._id}>
                                    <th scope="row"><span className="font-semibold">{order.buyerName}</span></th>
                                    <td data-l="Ordered">{order.productName}{order.quantity > 1 ? ` (×${order.quantity})` : ''}</td>
                                    <td data-l="Meeting place">{order.location}</td>
                                    <td data-l="Phone"><a href={`tel:${order.phone.replace(/[^+\d]/g, '')}`} className="font-medium">{order.phone}</a></td>
                                    <td data-l="Email">{order.buyerEmail}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </>
    );
};

export default MyBuyers;
