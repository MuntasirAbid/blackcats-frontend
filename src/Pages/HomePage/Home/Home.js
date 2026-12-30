import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../api/client';
import { categoryImage } from '../../../Components/categoryImages';
import ProductCard from '../../../Components/ProductCard';
import hero from '../../../assets/design/hero.jpg';

const benefits = [
    { title: 'Verified sellers', text: 'Look for the green check mark', icon: <><path d="M12 3l7.5 2.8v5.4c0 4.6-3 8-7.5 9.8-4.5-1.8-7.5-5.2-7.5-9.8V5.8z" /><path d="M8.8 11.8l2.3 2.3 4.2-4.5" /></> },
    { title: 'You choose where to meet', text: 'Set the place when you order', icon: <><path d="M12 21c4.5-4.6 6.8-8 6.8-11.2a6.8 6.8 0 0 0-13.6 0C5.2 13 7.5 16.4 12 21z" /><circle cx="12" cy="9.8" r="2.4" /></> },
    { title: 'Pay when you’re ready', text: 'From your own orders page', icon: <><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18M7 15h3" /></> },
    { title: 'Report a problem', text: 'There’s a link on every listing', icon: <><path d="M5.5 21V4M5.5 4.8c4-2.2 7 2 12.5 0v8.7c-5.5 2-8.5-2.2-12.5 0" /></> },
];

const buying = [
    ['Find it', 'Search, or choose a category and narrow it down.'],
    ['Place your order', 'Tell the seller how many you want and where to meet.'],
    ['Pay from My orders', 'Your order stays there until it’s paid.'],
];
const selling = [
    ['List your item', 'Add a photo, your price and how to reach you.'],
    ['Get orders', 'See each buyer’s phone number and meeting place.'],
    ['Reach more buyers', 'Advertise a listing from My products.'],
];

const Steps = ({ title, steps }) => (
    <div className="min-w-0 flex-[1_1_380px]">
        <h2 className="mb-7 text-2xl leading-tight">{title}</h2>
        <ol className="m-0 flex list-none flex-col gap-5 p-0">
            {steps.map(([name, text], index) => (
                <li key={name} className="flex gap-4">
                    <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-brand-tint font-semibold text-brand-dark">{index + 1}</span>
                    <span><span className="font-semibold">{name}</span><br /><span className="text-muted">{text}</span></span>
                </li>
            ))}
        </ol>
    </div>
);

const Home = () => {
    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: () => api('/categories').then((res) => res.data),
        staleTime: 5 * 60 * 1000,
    });
    const { data: featured = [] } = useQuery({
        queryKey: ['featured'],
        queryFn: () => api('/products', { params: { advertised: true, size: 8 } }).then((res) => res.data),
    });

    return (
        <main>
            <section className="hero text-white" style={{ '--hero': `url(${hero})` }}>
                <div className="hero-in page flex min-h-[400px] flex-col items-start justify-center gap-[18px] py-12">
                    <h1 className="m-0 max-w-[11em] text-[clamp(36px,3.9vw,54px)] font-semibold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">
                        Buy and sell with people across the country
                    </h1>
                    <p className="m-0 max-w-[24em] text-[19px] text-[#DCE8E0] [text-wrap:balance]">Find what you need for less, or list something you no longer use.</p>
                    <div className="mt-2 flex flex-wrap gap-3">
                        <Link to="/listings" className="btn btn-light">Browse listings</Link>
                        <Link to="/register" className="btn border border-white bg-transparent !text-white">Sell an item</Link>
                    </div>
                </div>
            </section>

            <section aria-label="Why use Black Cats" className="border-b border-line">
                <div className="page flex flex-wrap gap-x-8 gap-y-[18px] py-[26px]">
                    {benefits.map((benefit) => (
                        <div key={benefit.title} className="flex flex-[1_1_240px] gap-3.5">
                            <span className="pt-px">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0A6B4B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">{benefit.icon}</svg>
                            </span>
                            <span><span className="font-semibold">{benefit.title}</span><br /><span className="text-[15px] text-muted">{benefit.text}</span></span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="page pt-[52px]">
                <h2 className="mb-6 text-2xl leading-tight">Shop by category</h2>
                <div className="pg" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '26px 20px' }}>
                    {categories.map((category) => (
                        <Link key={category._id} to={`/listings?category=${encodeURIComponent(category.name)}`} className="flex flex-col gap-2.5 text-ink no-underline hover:text-ink">
                            <img src={categoryImage(category)} alt="" className="block aspect-[2/1] w-full rounded-[10px] object-cover" />
                            <span className="nm font-medium leading-snug">{category.name}</span>
                        </Link>
                    ))}
                    <Link to="/listings" className="flex flex-col gap-2.5 text-ink no-underline hover:text-ink">
                        <span className="grid aspect-[2/1] w-full place-items-center rounded-[10px] bg-mist">
                            <svg width="32" height="32" viewBox="0 0 32 32" fill="#0A6B4B" aria-hidden="true"><rect x="3" y="3" width="11" height="11" rx="2" /><rect x="18" y="3" width="11" height="11" rx="2" /><rect x="3" y="18" width="11" height="11" rx="2" /><rect x="18" y="18" width="11" height="11" rx="2" /></svg>
                        </span>
                        <span className="nm font-medium leading-snug">All listings</span>
                    </Link>
                </div>
            </section>

            {featured.length > 0 && (
                <section className="page pt-16">
                    <div className="mb-6 flex flex-wrap items-baseline gap-3">
                        <h2 className="mr-auto text-2xl leading-tight">Featured listings</h2>
                        <Link to="/listings" className="py-2.5 font-semibold underline-offset-4">See all listings</Link>
                    </div>
                    <div className="pg p4">
                        {featured.map((product) => <ProductCard key={product._id} product={product} />)}
                    </div>
                </section>
            )}

            <section className="mt-[72px] bg-mist">
                <div className="page flex flex-wrap gap-x-[72px] gap-y-12 pb-16 pt-[60px]">
                    <Steps title="How buying works" steps={buying} />
                    <Steps title="How selling works" steps={selling} />
                </div>
            </section>
        </main>
    );
};

export default Home;
