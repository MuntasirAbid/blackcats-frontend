import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { Link } from 'react-router-dom';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { api } from '../../../../api/client';
import NoElements from '../../NoElements/NoElements';

const MyOrders = () => {
    const { data: myBookings = [], isLoading } = useQuery({
        queryKey: ['myBookings'],
        queryFn: () => api('/bookings/mine').then(res => res.data)
    })

    if (isLoading) {
        return <BigLoading></BigLoading>
    }
    if (myBookings.length < 1) {
        return <NoElements item="Bookings"></NoElements>
    }
    return (
        <div>


            <div className="overflow-x-auto w-full">
                <table className="table w-full">

                    <thead>
                        <tr>
                            <th>

                            </th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Email Address</th>
                            <th>Pay</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            myBookings.map((myBooking, i) => <tr key={myBooking._id}>
                                <th>
                                    {i + 1}
                                </th>
                                <td>
                                    <div className="flex items-center space-x-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle w-12 h-12">
                                                <img src={myBooking.img} alt={myBooking.productName} />
                                            </div>
                                        </div>
                                        <div className="font-bold">{myBooking.productName.length > 60 ? `${myBooking.productName.slice(0, 60)}...` : myBooking.productName}</div>
                                    </div>
                                </td>
                                <td>{myBooking.price}</td>
                                <td>{myBooking.sellerEmail}</td>

                                <td>
                                    {
                                        myBooking.status === "Pending" &&

                                        <Link to={`/dashboard/payment/${myBooking._id}`}>

                                            <button className="btn btn-accent " >Pay</button>
                                        </Link>

                                    }{
                                        myBooking.status === "Paid" &&
                                        <button className="btn btn-primary " >Paid</button>

                                    }
                                </td>

                            </tr>)
                        }


                    </tbody>



                </table>
            </div>
        </div>
    );
};

export default MyOrders;