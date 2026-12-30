import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../../../api/client';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { EmptyState, ItemCell, PageHead, Stats, Status, TableButton, money } from '../../../../Components/Dashboard';

const MyOrders = () => {
    const navigate = useNavigate();
    const { data: orders = [], isLoading, error } = useQuery({
        queryKey: ['myBookings'],
        queryFn: () => api('/bookings/mine').then(res => res.data)
    })

    if (isLoading) return <BigLoading></BigLoading>

    const sum = (list) => list.reduce((total, order) => total + order.price, 0);
    const unpaid = orders.filter((order) => order.status !== 'Paid');
    const paid = orders.filter((order) => order.status === 'Paid');

    return (
        <>
            <PageHead title="My orders" subtitle="Pay for an order once you’re happy with it" />
            {error && <p role="alert" className="text-[#B3261E]">{error.message}</p>}
            {orders.length === 0 ? (
                <EmptyState title="No orders yet" text="When you order something it will show up here." action={{ to: '/listings', label: 'Browse listings' }} />
            ) : (
                <>
                    <Stats items={[['Orders', orders.length], ['Left to pay', money(sum(unpaid))], ['Paid', money(sum(paid))]]} />
                    <div className="overflow-x-auto">
                        <table className="t min-w-[760px]">
                            <thead>
                                <tr>
                                    <th scope="col" className="w-[38%]">Item</th>
                                    <th scope="col" className="w-[10%]">Price</th>
                                    <th scope="col" className="w-[22%]">Seller</th>
                                    <th scope="col" className="w-[18%]">Status</th>
                                    <th scope="col" className="w-[12%]"><span className="sr-only">Actions</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order._id}>
                                        <th scope="row">
                                            <Link to={`/product/${order.product}`} className="text-ink no-underline hover:text-ink">
                                                <ItemCell img={order.img} name={order.productName} sub={order.quantity > 1 ? `Quantity ${order.quantity}` : undefined} />
                                            </Link>
                                        </th>
                                        <td data-l="Price"><span className="text-[17px] font-semibold">{money(order.price)}</span></td>
                                        <td data-l="Seller">{order.sellerEmail}</td>
                                        <td data-l="Status"><Status paid={order.status === 'Paid'}>{order.status === 'Paid' ? 'Paid' : 'Not paid yet'}</Status></td>
                                        {order.status === 'Paid' ? (
                                            <td className="max-[860px]:hidden" aria-hidden="true"></td>
                                        ) : (
                                            <td data-l="">
                                                <TableButton aria-label={`Pay for ${order.productName}`} onClick={() => navigate(`/dashboard/payment/${order._id}`)}>Pay</TableButton>
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </>
    );
};

export default MyOrders;
