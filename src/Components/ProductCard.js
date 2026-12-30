import React from 'react';
import { Link } from 'react-router-dom';
import { VerifiedBadge } from './Icons';

export const money = (amount) => `$${Number(amount).toLocaleString('en-US', { maximumFractionDigits: 2 })}`;

// One listing in a grid: photo, price, name, place and seller.
const ProductCard = ({ product }) => (
    <Link className="card" to={`/product/${product._id}`}>
        <span className="mb-3.5 block overflow-hidden rounded-[10px] bg-mist">
            <img
                src={product.img}
                alt={product.name}
                loading="lazy"
                className="block aspect-square w-full object-contain p-3 mix-blend-multiply"
            />
        </span>
        <span className="text-[19px] font-semibold leading-tight tracking-tight">{money(product.resalePrice)}</span>
        <span className="nm mt-1 line-clamp-2 leading-snug">{product.name}</span>
        <span className="mt-1.5 text-[15px] text-muted">{product.location}</span>
        <span className="flex items-center gap-1.5 text-[15px] text-muted">
            {product.sellerName}
            {product.sellerVerified && <VerifiedBadge />}
        </span>
    </Link>
);

export default ProductCard;
