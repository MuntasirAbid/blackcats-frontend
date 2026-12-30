import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import BigLoading from '../../../../Components/Loading/BigLoading'
import { api } from '../../../../api/client';
import CheckoutForm from './CheckoutForm';

const stripePromise = process.env.REACT_APP_STRIPE_PK ? loadStripe(process.env.REACT_APP_STRIPE_PK) : null;

const Payment = () => {
    const { id } = useParams();
    const { data: booking, isLoading, error } = useQuery({
        queryKey: ['booking', id],
        queryFn: () => api(`/bookings/${id}`).then(res => res.data)
    })

    if (isLoading) {
        return <BigLoading></BigLoading>
    }
    if (error) {
        return <p className='text-center text-red-500 text-2xl mt-16'>{error.message}</p>
    }

    const { price, productName, status } = booking;

    return (
        <div className='text-center mt-16 p-2'>
            <h3 className="text-3xl">Payment for {productName}</h3>
            {status === 'Paid' ?
                <p className="text-xl text-green-500 mt-4">This order has already been paid.</p> :
                <>
                    <p className="text-xl">Please pay <strong>${price}</strong> for your product</p>
                    <div className='w-96 my-12 mx-auto'>
                        {stripePromise ?
                            <Elements stripe={stripePromise}>
                                <CheckoutForm booking={booking} />
                            </Elements> :
                            <p className='text-red-500'>Payments are not set up. Add REACT_APP_STRIPE_PK to your .env file.</p>
                        }
                    </div>
                </>
            }
        </div>
    );
};

export default Payment;
