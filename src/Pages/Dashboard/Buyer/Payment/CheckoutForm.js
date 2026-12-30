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
        <div className='mr-10'>
            <form onSubmit={handleSubmit}>


                <CardElement className='shadow-xl p-10 rounded-md'


                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#424770',
                                '::placeholder': {
                                    color: '#aab7c4',
                                },
                            },
                            invalid: {
                                color: '#9e2146',
                            },
                        },
                    }}
                />
                <button type="submit" className='btn my-7'
                    disabled={!stripe || !clientSecret || processing}>
                    Pay
                </button>
            </form>

            <p className="text-red-500 font-semibold">{cardError}</p>
            {
                success && <div>
                    <p className='text-green-500'>{success}</p>
                    <p>Your transactionId: <span className='font-bold'>{transactionId}</span></p>
                </div>
            }
        </div>
    );
};

export default CheckoutForm;