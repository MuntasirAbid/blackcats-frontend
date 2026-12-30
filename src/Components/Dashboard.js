import React from 'react';
import { Link } from 'react-router-dom';
import { money } from './ProductCard';
import { CheckIcon, ClockIcon } from './Icons';

export { money };

export const PageHead = ({ title, subtitle, action }) => (
    <div className="mb-8 flex flex-wrap items-end gap-x-6 gap-y-4">
        <div className="mr-auto">
            <h1 className="text-[30px] leading-tight">{title}</h1>
            {subtitle && <p className="mb-0 mt-1.5 text-muted">{subtitle}</p>}
        </div>
        {action && <Link to={action.to} className="btn btn-primary">{action.label}</Link>}
    </div>
);

export const Stats = ({ items }) => (
    <div className="st mb-6 flex flex-wrap gap-4">
        {items.map(([label, value]) => (
            <div key={label} className="box-border flex-[1_1_200px] rounded-[14px] border border-line bg-white px-[22px] py-[18px]">
                <span className="text-[15px] text-muted">{label}</span><br />
                <span className="text-[28px] font-semibold leading-[1.3] tracking-tight">{value}</span>
            </div>
        ))}
    </div>
);

export const Status = ({ paid, children }) => (
    <div className={`flex items-center gap-2 whitespace-nowrap font-medium ${paid ? 'text-brand-dark' : 'text-[#8A5300]'}`}>
        {paid ? <CheckIcon /> : <ClockIcon />}<span>{children}</span>
    </div>
);

export const ItemCell = ({ img, name, sub }) => (
    <div className="flex items-center gap-4">
        <img src={img} alt="" className="h-[60px] w-[60px] flex-none rounded-lg bg-mist object-contain" />
        <span><span className="font-semibold leading-snug">{name}</span>{sub && <><br /><span className="text-sm text-muted">{sub}</span></>}</span>
    </div>
);

export const TableButton = ({ children, tone = 'primary', ...props }) => {
    const tones = {
        primary: 'border-0 bg-brand text-white',
        outline: 'border border-edge bg-white text-ink',
        danger: 'border-0 bg-transparent px-2.5 text-[#9B2C1F]',
    };
    return (
        <button
            type="button"
            className={`box-border min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg px-[18px] py-2 text-[15px] font-semibold ${tones[tone]}`}
            style={{ font: 'inherit', fontSize: 15, fontWeight: 600 }}
            {...props}
        >
            {children}
        </button>
    );
};

export const EmptyState = ({ title, text, action }) => (
    <div className="box-border rounded-[14px] border border-line bg-white px-6 py-14 text-center">
        <h2 className="text-[22px]">{title}</h2>
        {text && <p className="mx-0 mb-0 mt-2 text-muted">{text}</p>}
        {action && <Link to={action.to} className="btn btn-primary mt-5">{action.label}</Link>}
    </div>
);

export const initials = (name = '') => name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
