import React, { useContext, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthContext } from '../../../Contexts/AuthProvider';
import OrderDialog from '../../../Components/OrderDialog';
import { money } from '../../../Components/ProductCard';
import { cartTotal, clearCart, getCart, groupBySeller, setCart } from '../../../utilities/cart';

const initials = (name = '') => name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
const step = 'h-[42px] w-[42px] cursor-pointer border-0 bg-transparent text-xl text-ink';

const Cart = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [items, setItems] = useState(getCart);
    // A snapshot of the cart taken when the dialog opens, since placing the orders empties the cart.
    const [ordering, setOrdering] = useState(null);

    useEffect(() => {
        const refresh = () => setItems(getCart());
        window.addEventListener('cart-updated', refresh);
        return () => window.removeEventListener('cart-updated', refresh);
    }, []);

    const change = (id, update) => setCart(items.flatMap((item) => {
        if (item._id !== id) return [item];
        const next = update(item);
        return next ? [next] : [];
    }));

    const units = items.reduce((sum, item) => sum + item.quantity, 0);
    const total = cartTotal(items);

    const handleCheckout = () => {
        if (!user) navigate('/login', { state: { from: location } });
        else if (user.role !== 'Buyer') toast.error('Only buyer accounts can place orders');
        else setOrdering(items);
    };

    return (
        <main className="page pb-[72px] pt-6">
            <nav aria-label="Breadcrumb" className="text-[15px] text-muted">
                <Link to="/" className="inline-block py-2.5 underline-offset-4">Home</Link> <span>/</span> Cart
            </nav>
            <div className="mb-7 mt-1.5 flex flex-wrap items-baseline gap-x-3.5 gap-y-1.5">
                <h1 className="text-[34px] leading-tight">Your cart</h1>
                <span role="status" className="text-muted">{items.length === 1 ? '1 listing' : `${items.length} listings`}</span>
            </div>

            {items.length > 0 ? (
                <div className="flex flex-wrap items-start gap-x-8 gap-y-7">
                    <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
                        {groupBySeller(items).map((group) => (
                            <section key={group.key} aria-label={`Items from ${group.name}`} className="box-border overflow-hidden rounded-[14px] border border-rule">
                                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-rule bg-mist px-6 py-4">
                                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0B241C] text-sm font-semibold text-white">{initials(group.name)}</span>
                                    <span className="mr-auto">Sold by <strong className="font-semibold">{group.name}</strong></span>
                                    {group.email && <a href={`mailto:${group.email}`} className="py-2 font-medium underline-offset-4">Email seller</a>}
                                </div>
                                <ul className="m-0 list-none px-6 py-0">
                                    {group.items.map((item, index) => (
                                        <li key={item._id} className={`grid grid-cols-[84px_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-4 py-[22px] sm:flex sm:flex-wrap sm:gap-x-[22px] ${index > 0 ? 'border-t border-rule' : ''}`}>
                                            <span className="h-[84px] w-[84px] flex-none overflow-hidden rounded-[10px] bg-mist sm:h-28 sm:w-28">
                                                <img src={item.img} alt="" className="block h-full w-full object-contain p-2 mix-blend-multiply" />
                                            </span>
                                            <div className="col-[2/-1] flex min-w-0 flex-col items-start sm:flex-[1_1_230px]">
                                                <Link to={`/product/${item._id}`} className="text-[17px] font-semibold leading-snug text-ink no-underline hover:underline">{item.name}</Link>
                                                {item.location && <span className="mt-1 text-[15px] text-muted">{item.location}</span>}
                                                <span className="text-[15px] text-muted">{money(item.resalePrice)} each{item.stock ? `, ${item.stock} available` : ''}</span>
                                                <button type="button" onClick={() => change(item._id, () => null)} aria-label={`Remove ${item.name}`} className="min-h-[40px] cursor-pointer border-0 bg-transparent pt-2 text-[15px] text-[#9B2C1F] underline underline-offset-4" style={{ font: 'inherit', fontSize: 15 }}>
                                                    Remove
                                                </button>
                                            </div>
                                            <div className="col-[1/3] flex items-center justify-self-start rounded-lg border border-edge sm:justify-self-auto">
                                                <button type="button" className={step} aria-label={`Fewer ${item.name}`} onClick={() => change(item._id, (current) => ({ ...current, quantity: Math.max(1, current.quantity - 1) }))}>−</button>
                                                <span aria-live="polite" className="min-w-[28px] text-center font-semibold">{item.quantity}</span>
                                                <button type="button" className={step} aria-label={`More ${item.name}`} onClick={() => change(item._id, (current) => ({ ...current, quantity: Math.min(current.stock || Infinity, current.quantity + 1) }))}>+</button>
                                            </div>
                                            <span className="min-w-[84px] text-right text-xl font-semibold tracking-tight">{money(item.resalePrice * item.quantity)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>

                    <aside aria-label="Order summary" className="box-border flex flex-[1_1_340px] flex-col gap-3.5 rounded-[14px] border border-rule p-[26px]">
                        <h2 className="mb-1 text-xl">Order summary</h2>
                        <div className="flex justify-between gap-4"><span className="text-muted">{units === 1 ? '1 item' : `${units} items`}</span><span>{money(total)}</span></div>
                        <div className="flex justify-between gap-4"><span className="text-muted">Payment</span><span>From My orders</span></div>
                        <div className="flex items-baseline justify-between border-t border-rule pt-4">
                            <span className="font-semibold">Total</span>
                            <span className="text-[30px] font-semibold leading-none tracking-tight">{money(total)}</span>
                        </div>
                        <button type="button" onClick={handleCheckout} className="btn btn-primary mt-1.5">Place orders</button>
                        <Link to="/listings" className="btn btn-outline">Keep shopping</Link>
                        <div className="mt-1.5 border-t border-rule pt-[18px] text-[15px] text-muted">
                            Meeting in person? Choose a public place and check the items before you pay.
                        </div>
                    </aside>
                </div>
            ) : (
                <div className="box-border flex flex-col items-center gap-4 rounded-[14px] border border-rule px-6 py-14 text-center">
                    <h2 className="text-[22px]">Your cart is empty</h2>
                    <span className="text-muted">Add something you like and it will show up here.</span>
                    <Link to="/listings" className="btn btn-primary">Browse listings</Link>
                </div>
            )}

            {ordering && (
                <OrderDialog items={ordering} onClose={() => setOrdering(null)} onPlaced={() => { clearCart(); }} />
            )}
        </main>
    );
};

export default Cart;
