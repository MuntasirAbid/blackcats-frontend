import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Two eyes that follow the pointer.
const Eye = ({ look, flip }) => (
    <svg viewBox="0 0 260 180" className="h-auto" style={{ width: 'clamp(120px, 20vw, 260px)', transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden="true">
        <g className="lid">
            <path d="M10 108C48 40 104 14 150 18c50 5 84 40 100 88-34 40-78 58-124 56C76 160 38 140 10 108z" fill="#17996B" />
            <path d="M44 104C72 58 112 38 150 40c38 3 62 28 76 62-28 28-62 40-98 38-36-1-64-14-84-36z" fill="#4FD39A" />
            <g style={{ transform: look, transition: 'transform .12s ease-out' }}>
                <path d="M138 28c20 34 20 92 0 126-20-34-20-92 0-126z" fill="#04120D" />
                <circle cx="156" cy="66" r="9" fill="#FFFFFF" />
            </g>
        </g>
    </svg>
);

const NotFound = () => {
    const [pointer, setPointer] = useState({ x: 0, y: 0 });

    const handleMove = (event) => {
        setPointer({
            x: (event.clientX / window.innerWidth - 0.5) * 2,
            y: (event.clientY / window.innerHeight - 0.5) * 2,
        });
    };

    const look = `translate(${pointer.x * 14}px, ${pointer.y * 10}px)`;
    const lookRight = `translate(${-pointer.x * 14}px, ${pointer.y * 10}px)`;

    return (
        <div className="bg-[#04120D] text-white" onMouseMove={handleMove}>
            <div className="box-border flex min-h-screen flex-col items-center justify-center gap-7 px-5 py-10 text-center">
                <div className="mb-9 flex" style={{ gap: 'clamp(28px, 6vw, 88px)' }}>
                    <Eye look={look} />
                    <Eye look={lookRight} flip />
                </div>
                <h1 className="m-0 text-[clamp(32px,3.6vw,48px)] leading-[1.1]">We can’t see that page either</h1>
                <p className="m-0 max-w-[28em] text-xl text-[#DCE8E0]">Error 404. The link may be old, or the listing may have sold.</p>
                <Link to="/" className="mt-2 rounded-lg bg-white px-7 py-[15px] font-semibold text-ink no-underline hover:text-ink">Back to the homepage</Link>
            </div>
        </div>
    );
};

export default NotFound;
