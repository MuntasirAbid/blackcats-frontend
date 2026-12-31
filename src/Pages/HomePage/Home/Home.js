import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCategories } from '../../../api/useCategories';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../api/client';
import { categoryImage } from '../../../Components/categoryImages';
import ProductCard from '../../../Components/ProductCard';
import hero from '../../../assets/design/hero.jpg';
import hero2 from '../../../assets/design/login.jpg';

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

const Steps = ({ id, title, steps }) => (
    <div className="rv min-w-0 flex-[1_1_380px]">
        <h2 id={id} className="mb-7 text-2xl leading-tight">{title}</h2>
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

const slides = [
    {
        title: 'Buy and sell with people across the country',
        text: 'Find what you need for less, or list something you no longer use.',
        primary: { to: '/listings', label: 'Browse listings' },
        secondary: { to: '/register', label: 'Sell an item' },
    },
    {
        title: 'Give your things a new home',
        text: 'Add a photo and a price, and buyers can order it from you.',
        primary: { to: '/register', label: 'Sell an item' },
        secondary: { href: '#selling', label: 'How selling works' },
    },
];

const arrow = (flip) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}><path d="M6 3l5 5-5 5" /></svg>
);
const controlButton = 'grid h-11 w-11 cursor-pointer place-items-center border-0 bg-transparent p-0 text-white';

// Two slides that change by themselves. They pause on hover, with the pause button,
// and for people who ask for reduced motion.
const Hero = () => {
    const [slide, setSlide] = useState(0);
    const [paused, setPaused] = useState(false);
    const held = useRef(false);
    const stopped = useRef(false);
    const timer = useRef();

    const start = useCallback(() => {
        clearInterval(timer.current);
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        timer.current = setInterval(() => {
            if (!held.current && !stopped.current && !reduced.matches) setSlide((current) => 1 - current);
        }, 6500);
    }, []);

    useEffect(() => {
        start();
        return () => clearInterval(timer.current);
    }, [start]);

    const show = (index) => () => { setSlide(index); start(); };

    return (
        <section
            className="hero relative overflow-hidden text-white"
            aria-roledescription="carousel"
            aria-label="Welcome to Black Cats"
            onMouseEnter={() => { held.current = true; }}
            onMouseLeave={() => { held.current = false; }}
            style={{ '--hero': `url(${hero})`, '--hero2': `url(${hero2})` }}
        >
            <div className={`bg s1 absolute inset-0 ${slide === 0 ? 'zm' : ''}`} style={{ opacity: slide === 0 ? 1 : 0 }} />
            <div className={`bg s2 absolute inset-0 ${slide === 1 ? 'zm' : ''}`} style={{ opacity: slide === 1 ? 1 : 0 }} />
            <div className="page relative grid">
                {slides.map((item, index) => {
                    const active = slide === index;
                    const Heading = index === 0 ? 'h1' : 'h2';
                    return (
                        <div
                            key={item.title}
                            className="hi tx box-border flex flex-col items-start justify-center gap-[18px] py-12"
                            style={{ gridArea: '1 / 1', opacity: active ? 1 : 0, visibility: active ? 'visible' : 'hidden', transform: active ? 'none' : `translateX(${index === 0 ? -28 : 28}px)` }}
                        >
                            <Heading className="m-0 max-w-[11em] text-[clamp(36px,3.9vw,54px)] font-semibold leading-[1.08] tracking-[-0.03em] [text-wrap:balance]">{item.title}</Heading>
                            <p className="m-0 max-w-[24em] text-[19px] text-[#DCE8E0] [text-wrap:balance]">{item.text}</p>
                            <div className="mt-2 flex flex-wrap gap-3">
                                <Link to={item.primary.to} className="btn btn-light">{item.primary.label}</Link>
                                {item.secondary.to
                                    ? <Link to={item.secondary.to} className="btn border border-white bg-transparent !text-white">{item.secondary.label}</Link>
                                    : <a href={item.secondary.href} className="btn border border-white bg-transparent !text-white">{item.secondary.label}</a>}
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="hn absolute bottom-[18px] flex items-center gap-0.5" style={{ right: 'max(20px, calc(50% - 620px))' }}>
                <button type="button" aria-label="Previous slide" onClick={show(1 - slide)} className={controlButton}>{arrow(true)}</button>
                {slides.map((item, index) => (
                    <button key={item.title} type="button" aria-label={`Slide ${index + 1}`} aria-current={slide === index} onClick={show(index)} className={controlButton}>
                        <span className="dt block h-2 rounded bg-white" style={{ width: slide === index ? 24 : 8, opacity: slide === index ? 1 : 0.6 }} />
                    </button>
                ))}
                <button type="button" aria-label="Next slide" onClick={show(1 - slide)} className={controlButton}>{arrow(false)}</button>
                <button type="button" aria-label={paused ? 'Play slides' : 'Pause slides'} onClick={() => { stopped.current = !paused; setPaused(!paused); }} className={controlButton}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paused ? 'M5 3l8 5-8 5z' : 'M5.5 3.5v9M10.5 3.5v9'} /></svg>
                </button>
            </div>
        </section>
    );
};

const Home = () => {
    const { data: categories = [] } = useCategories();
    const { data: featured = [] } = useQuery({
        queryKey: ['featured'],
        queryFn: () => api('/products', { params: { advertised: true, size: 8 } }).then((res) => res.data),
    });

    return (
        <main>
            <Hero />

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
                <div className="pg rv" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '26px 20px' }}>
                    {categories.map((category) => (
                        <Link key={category._id} to={`/listings?category=${encodeURIComponent(category.name)}`} className="card flex flex-col gap-2.5 text-ink no-underline hover:text-ink">
                            <span className="block overflow-hidden rounded-[10px]">
                                <img src={categoryImage(category)} alt="" className="block aspect-[2/1] w-full object-cover" />
                            </span>
                            <span className="nm font-medium leading-snug">{category.name}</span>
                        </Link>
                    ))}
                    <Link to="/listings" className="card flex flex-col gap-2.5 text-ink no-underline hover:text-ink">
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
                    <Steps id="selling" title="How selling works" steps={selling} />
                </div>
            </section>
        </main>
    );
};

export default Home;
