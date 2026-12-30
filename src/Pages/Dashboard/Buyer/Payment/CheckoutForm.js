import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../../api/client';

const CheckoutForm = ({ booking }) => {
    const { buyerName, buyerEmail } = booking;

    const [cardError, setCardError] = useState('');
    const [success, setSuccess] = useState('');
    const [processing, setProcessing] = useState(false);
    const [transactionId, setTransactionId] = useState('');
    const [clientSecret, setClientSecret] = useState("");

    const stripe = useStripe();
    const elements = useElements();

    useEffect(() => {
        // The server works out the amount from the order, so only the id is sent.
        api('/payments/intent', { method: 'POST', body: { bookingId: booking._id } })
            .then((data) => setClientSecret(data.clientSecret))
            .catch((error) => setCardError(error.message));
    }, [booking._id]);

    const handleSubmit = async (e) => {
        e.preventDefault()

        const card = elements?.getElement(CardElement);
        if (!stripe || !card) {
            return;
        }

        setCardError('');
        setProcessing(true);

        const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card,
                billing_details: { name: buyerName, email: buyerEmail },
            },
        });

        if (error) {
            setCardError(error.message);
            setProcessing(false);
            return;
        }

        if (paymentIntent.status === "succeeded") {
            // The server checks the payment with Stripe before marking the order as paid.
            try {
                await api('/payments/confirm', { method: 'POST', body: { bookingId: booking._id, paymentIntentId: paymentIntent.id } })
                setSuccess('Congrats! your payment completed');
                setTransactionId(paymentIntent.id);
                toast.success("Payment Successfull !")
            } catch (confirmError) {
                setCardError(confirmError.message);
            }
        }

        setProcessing(false)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <CardElement
                    className='rounded-lg border border-edge bg-white p-4'
                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#0E2019',
                                '::placeholder': {
                                    color: '#7D9187',
                                },
                            },
                            invalid: {
                                color: '#B3261E',
                            },
                        },
                    }}
                />
                <button type="submit" className='btn btn-primary mt-5 w-full'
                    disabled={!stripe || !clientSecret || processing}>
                    {processing ? 'Paying…' : 'Pay now'}
                </button>
            </form>

            <p role="alert" className="mb-0 mt-3 font-medium text-[#B3261E]">{cardError}</p>
            {
                success && <div className="mt-3">
                    <p className='m-0 font-medium text-brand-dark'>{success}</p>
                    <p className="m-0 mt-1 text-[15px] text-muted">Your transaction id: <span className='font-semibold text-ink'>{transactionId}</span></p>
                </div>
            }
        </div>
    );
};

export default CheckoutForm;
