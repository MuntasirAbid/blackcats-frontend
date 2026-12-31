import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/design/logo.png';

// The split screen used by log in and sign up: a photo on one side, the form on the other.
const AuthLayout = ({ picture, position, title, titleSpace = 'mb-8', children, footer }) => (
    <div className="flex min-h-screen flex-wrap content-stretch max-[1020px]:content-start">
        <div className="relative min-h-[280px] flex-[1_1_520px] overflow-hidden bg-[#04120D] max-[1020px]:min-h-[240px] max-sm:min-h-[180px]">
            <div
                className="pic absolute inset-0 bg-cover"
                style={{ backgroundImage: `url(${picture})`, backgroundPosition: position }}
                role="img"
                aria-label=""
            />
        </div>
        <main className="box-border flex min-w-0 flex-[1_1_480px] flex-col px-[clamp(20px,6vw,96px)] pb-14 pt-10 max-sm:pt-6">
            <Link to="/" className="flex items-center gap-3 font-serif text-2xl font-normal text-ink no-underline">
                <img src={logo} alt="" className="h-12 w-12 rounded-full" />
                Black Cats
            </Link>
            <div className="flex max-w-[460px] flex-1 flex-col justify-center pt-10 max-[1020px]:mx-auto max-[1020px]:w-full max-[1020px]:!pt-7">
                <h1 className={`${titleSpace} text-[34px] leading-[1.1]`}>{title}</h1>
                {children}
                <p className="mb-0 mt-7">{footer}</p>
            </div>
        </main>
    </div>
);

export default AuthLayout;
