import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import BigLoading from '../../../../Components/Loading/BigLoading'
import { PageHead, money } from '../../../../Components/Dashboard';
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
        return <p role="alert" className="text-xl text-[#B3261E]">{error.message}</p>
    }

    const { price, productName, status, img } = booking;

    return (
        <>
            <PageHead title="Payment" subtitle={`Pay for ${productName}`} />
            <div className="box-border max-w-[520px] rounded-[14px] border border-line bg-white p-[26px]">
                <div className="mb-5 flex items-center gap-4">
                    <img src={img} alt="" className="h-[72px] w-[72px] flex-none rounded-lg bg-mist object-contain" />
                    <div>
                        <div className="font-semibold">{productName}</div>
                        <div className="text-[28px] font-semibold tracking-tight">{money(price)}</div>
                    </div>
                </div>
                {status === 'Paid' ? (
                    <p className="m-0 font-medium text-brand-dark">This order has already been paid.</p>
                ) : stripePromise ? (
                    <Elements stripe={stripePromise}>
                        <CheckoutForm booking={booking} />
                    </Elements>
                ) : (
                    <p className="m-0 text-[#B3261E]">Payments are not set up. Add REACT_APP_STRIPE_PK to your .env file.</p>
                )}
                <Link to="/dashboard/my-orders" className="mt-5 inline-block py-2.5 underline-offset-4">Back to my orders</Link>
            </div>
        </>
    );
};

export default Payment;
