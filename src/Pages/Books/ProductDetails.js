import React, { useContext, useState } from 'react';
import { Link, useLoaderData, useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../../api/client';
import { AuthContext } from '../../Contexts/AuthProvider';
import { addToCart, getCart } from '../../utilities/cart';
import OrderDialog from '../../Components/OrderDialog';
import ProductCard, { money } from '../../Components/ProductCard';
import { VerifiedBadge } from '../../Components/Icons';

const initials = (name = '') => name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
const panel = 'rounded-[14px] border border-rule p-7';

const ProductDetails = () => {
    const product = useLoaderData();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [ordering, setOrdering] = useState(false);
    const [inCart, setInCart] = useState(() => getCart().some((item) => item._id === product._id));
    const [justAdded, setJustAdded] = useState(false);

    const { data: more = [] } = useQuery({
        queryKey: ['more-from-seller', product.seller],
        queryFn: () => api('/products', { params: { seller: product.seller, size: 5 } }).then((res) => res.data),
    });
    const others = more.filter((item) => item._id !== product._id).slice(0, 4);

    const canBuy = !user || user.role === 'Buyer';

    const requireLogin = () => {
        navigate('/login', { state: { from: location } });
    };

    const handleBuy = () => (user ? setOrdering(true) : requireLogin());

    const handleAdd = () => {
        addToCart(product);
        setInCart(true);
        setJustAdded(true);
        toast.success('Added to your cart');
    };

    const handleReport = () => {
        if (!user) return requireLogin();
        api(`/products/${product._id}/report`, { method: 'POST' })
            .then(() => toast.success('Thanks, an admin will take a look at this listing'))
            .catch((error) => toast.error(error.message));
    };

    const details = [
        ['Condition', product.condition],
        ['Bought in', product.yearOfPurchase],
        ['Years used', product.yearOfUse],
        ['In stock', product.quantity],
        ['Location', product.location],
    ];

    return (
        <main className="page pb-[72px] pt-6">
            <nav aria-label="Breadcrumb" className="mb-3 text-[15px] text-muted">
                <Link to="/" className="inline-block py-2.5 underline-offset-4">Home</Link> <span>/</span>{' '}
                <Link to={`/listings?category=${encodeURIComponent(product.category)}`} className="inline-block py-2.5 underline-offset-4">{product.category}</Link>{' '}
                <span>/</span> {product.name}
            </nav>

            <div className="flex flex-wrap items-start gap-x-14 gap-y-10">
                <div className="flex min-w-0 flex-[999_1_540px] flex-col gap-10 max-[1035px]:contents">
                    <div className="flex justify-center rounded-[14px] bg-mist p-8 max-sm:p-4 max-[1035px]:order-1 max-[1035px]:w-full">
                        <img src={product.img} alt={product.name} className="block max-h-[560px] w-full max-w-[560px] rounded-lg object-contain mix-blend-multiply" />
                    </div>
                    <section className="max-[1035px]:order-3 max-[1035px]:w-full">
                        <h2 className="mb-3 text-xl">Description</h2>
                        <p className="m-0 max-w-[40em]">{product.description}</p>
                    </section>
                    <section className="max-[1035px]:order-3 max-[1035px]:w-full">
                        <h2 className="mb-3 text-xl">Details</h2>
                        <dl className="m-0 border-b border-rule">
                            {details.map(([term, value]) => (
                                <div key={term} className="flex justify-between gap-5 border-t border-rule py-[11px]">
                                    <dt className="text-muted">{term}</dt>
                                    <dd className="m-0 font-medium">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                </div>

                <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-5 max-[1035px]:order-2 max-[1035px]:basis-full">
                    <section className={panel}>
                        <h1 className="text-[26px] leading-tight [text-wrap:balance]">{product.name}</h1>
                        <p className="mb-0 mt-5 flex items-baseline gap-3">
                            <span className="text-4xl font-semibold leading-none tracking-tight">{money(product.resalePrice)}</span>
                            <span className="text-muted"><s>{money(product.originalPrice)}</s> original price</span>
                        </p>
                        <p className="mb-[22px] mt-3.5">{product.condition}, {product.quantity} in stock, {product.location}</p>
                        {canBuy ? (
                            <div className="flex flex-col gap-3">
                                <button type="button" onClick={handleBuy} className="btn btn-primary">Buy now</button>
                                <button type="button" onClick={handleAdd} disabled={inCart} className={`btn btn-outline ${justAdded ? 'bump' : ''}`}>
                                    {inCart ? 'In your cart' : 'Add to cart'}
                                </button>
                            </div>
                        ) : (
                            <p className="m-0 text-muted">Log in with a buyer account to order this item.</p>
                        )}
                        <p className="mb-0 mt-[18px] text-[15px] text-muted">You choose where to meet when you order. Pay from My orders when you’re ready.</p>
                    </section>

                    <section className={panel}>
                        <div className="mb-5 flex items-center gap-4">
                            <span className="grid h-[52px] w-[52px] flex-none place-items-center rounded-full bg-[#0B241C] font-semibold text-white">{initials(product.sellerName)}</span>
                            <div className="min-w-0 [overflow-wrap:anywhere]">
                                <h2 className="flex items-center gap-2 text-lg">{product.sellerName}{product.sellerVerified && <VerifiedBadge />}</h2>
                                <span className="text-[15px] text-muted">{product.sellerEmail}</span>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <a href={`mailto:${product.sellerEmail}`} className="btn btn-outline !flex-[1_1_130px] !px-2.5 whitespace-nowrap">Email seller</a>
                            <a href={`tel:${product.sellerPhone.replace(/[^+\d]/g, '')}`} className="btn btn-outline !flex-[1_1_150px] !px-2.5 whitespace-nowrap">{product.sellerPhone}</a>
                        </div>
                    </section>

                    <section className="rounded-[14px] bg-mist px-7 py-[22px]">
                        <h2 className="mb-1.5 text-[17px]">Meeting the seller?</h2>
                        <p className="m-0">Choose a public place, and check the item before you pay.</p>
                        <button type="button" onClick={handleReport} className="mt-2 min-h-[44px] cursor-pointer border-0 bg-transparent py-2 text-[15px] text-[#9B2C1F] underline underline-offset-4" style={{ font: 'inherit', fontSize: 15 }}>
                            Report this listing
                        </button>
                    </section>
                </div>
            </div>

            {others.length > 0 && (
                <section className="pt-16">
                    <h2 className="mb-6 text-2xl leading-tight">More from {product.sellerName}</h2>
                    <div className="pg p4">
                        {others.map((item) => <ProductCard key={item._id} product={item} />)}
                    </div>
                </section>
            )}

            {ordering && <OrderDialog items={[product]} quantityEditable onClose={() => setOrdering(false)} />}
        </main>
    );
};

export default ProductDetails;
