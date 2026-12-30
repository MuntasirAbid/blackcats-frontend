import { useQuery } from '@tanstack/react-query';
import React from 'react';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { api } from '../../../../api/client';
import NoElements from '../../NoElements/NoElements';

const MyBuyers = () => {
    const { data: myBuyers = [], isLoading } = useQuery({
        queryKey: ['myBuyers'],
        queryFn: () => api('/bookings/sales').then(res => res.data)
    })

    if (isLoading) {
        return <BigLoading></BigLoading>
    }
    if (myBuyers.length < 1) {
        return <NoElements item="Buyers"></NoElements>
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
                            <th>Phone Number</th>
                            <th>Email Address</th>
                            <th>Location</th>
                            <th>Product</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            myBuyers.map((myBuyer, i) => <tr key={myBuyer._id}>
                                <th>
                                    {i + 1}
                                </th>
                                <td>{myBuyer.buyerName}</td>
                                <td>{myBuyer.phone}</td>
                                <td>{myBuyer.buyerEmail}</td>
                                <td>{myBuyer.location}</td>
                                <td>{myBuyer.productName.slice(0, 40)}</td>
                                <td>{myBuyer.status}</td>

                            </tr>)
                        }


                    </tbody>



                </table>
            </div>
        </div>
    );
};

export default MyBuyers;