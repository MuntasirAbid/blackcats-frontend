import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { AuthContext } from '../Contexts/AuthProvider';
import { money } from './ProductCard';

// Places an order for one product (with a choice of quantity) or for a whole cart.
// The server works out prices; the total shown here is only for the buyer to read.
const OrderDialog = ({ items, quantityEditable = false, onClose, onPlaced }) => {
    const { user } = useContext(AuthContext);
    const [quantity, setQuantity] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [placed, setPlaced] = useState(false);

    const lines = items.map((item) => ({ ...item, quantity: quantityEditable ? quantity : item.quantity }));
    const total = Math.round(lines.reduce((sum, line) => sum + line.resalePrice * line.quantity, 0) * 100) / 100;
    const stock = items[0]?.stock;
    const single = items.length === 1;
    const sellerName = items[0]?.sellerName;

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.target;
        setSubmitting(true);
        setError('');
        try {
            for (const line of lines) {
                await api('/bookings', {
                    method: 'POST',
                    body: {
                        productId: line._id,
                        quantity: Number(line.quantity),
                        phone: form.elements.phone.value,
                        location: form.elements.place.value,
                    },
                });
            }
            setPlaced(true);
            if (onPlaced) onPlaced();
        } catch (failure) {
            setError(failure.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="dl fixed inset-0 z-50 overflow-y-auto bg-[rgba(4,18,13,.72)] px-5 pb-10 pt-[110px] max-sm:px-3 max-sm:pt-5">
            <div role="dialog" aria-modal="true" aria-labelledby="order-title" className="pop mx-auto box-border max-w-[640px] rounded-[10px] bg-white p-[clamp(24px,4vw,40px)]">
                {placed ? (
                    <div className="flex flex-col items-start gap-[18px]">
                        <h2 id="order-title" className="text-[34px]">{single ? 'Order placed' : 'Orders placed'}</h2>
                        <p className="m-0">
                            {sellerName && single ? `${sellerName} has` : 'The sellers have'} your phone number and meeting place.
                            Pay {money(total)} from your orders when you’re ready.
                        </p>
                        <div className="flex flex-wrap gap-3.5">
                            <Link to="/dashboard/my-orders" className="btn btn-primary">See my orders</Link>
                            <button type="button" onClick={onClose} className="btn btn-outline">Keep looking</button>
                        </div>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-[22px]">
                        <div className="flex items-center gap-5">
                            <img src={items[0].img} alt="" className="h-[72px] w-[72px] rounded-lg bg-mist object-contain" />
                            <div className="min-w-0">
                                <h2 id="order-title" className="text-[22px] leading-[1.3]">{single ? 'Order this item' : `Order ${items.length} items`}</h2>
                                <span className="text-muted">{single ? `${items[0].name}, ${money(items[0].resalePrice)} each` : 'One order is made for each item'}</span>
                            </div>
                        </div>

                        <p className="m-0 border-y border-rule py-3.5">
                            Ordering as <strong className="font-semibold">{user?.name}</strong>, {user?.email}
                        </p>

                        {quantityEditable && (
                            <div className="flex flex-col gap-1.5">
                                <label htmlFor="quantity" className="font-medium">Quantity</label>
                                <input
                                    id="quantity" name="quantity" type="number" min="1" max={stock} required
                                    value={quantity} onChange={(event) => setQuantity(event.target.value)}
                                    className="field !w-[120px]"
                                />
                                {Number(quantity) > stock && <span className="text-sm text-[#B3261E]">Only {stock} in stock</span>}
                            </div>
                        )}

                        <div className="flex flex-wrap gap-5">
                            <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-1.5">
                                <label htmlFor="phone" className="font-medium">Phone number</label>
                                <input id="phone" name="phone" type="tel" required minLength={5} className="field" />
                            </div>
                            <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-1.5">
                                <label htmlFor="place" className="font-medium">Meeting place</label>
                                <input id="place" name="place" type="text" required className="field" />
                                <span className="text-[15px] text-muted">Somewhere public is best</span>
                            </div>
                        </div>

                        {error && <p role="alert" className="m-0 text-[#B3261E]">{error}</p>}

                        <div className="flex flex-wrap items-center gap-3.5 pt-1.5">
                            <span className="mr-auto">Total <span className="ml-2 text-[26px] font-semibold tracking-tight">{money(total)}</span></span>
                            <button type="button" onClick={onClose} className="btn btn-outline">Cancel</button>
                            <button type="submit" disabled={submitting || (quantityEditable && (Number(quantity) < 1 || Number(quantity) > stock))} className="btn btn-primary">
                                {submitting ? 'Placing order…' : 'Place order'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default OrderDialog;
