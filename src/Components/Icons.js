// Small inline icons shared by the header, cards and dashboards.
const base = { width: 20, height: 20, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };

export const SearchIcon = () => (
    <svg {...base} strokeWidth={2}><circle cx="8.5" cy="8.5" r="6" /><path d="M13 13l5 5" /></svg>
);
export const UserIcon = () => (
    <svg {...base}><circle cx="10" cy="6.5" r="3.5" /><path d="M3 17.5c.8-3.5 3.6-5.3 7-5.3s6.2 1.8 7 5.3" /></svg>
);
export const CartIcon = () => (
    <svg {...base}><path d="M1.5 2.5h2.5l2.2 10h9.3l2-7H4.8" /><circle cx="7.5" cy="16.5" r="1.2" /><circle cx="14" cy="16.5" r="1.2" /></svg>
);
export const OrdersIcon = () => (
    <svg {...base}><rect x="3" y="3.5" width="14" height="13" rx="2" /><path d="M6.5 8h7M6.5 11.5h4" /></svg>
);
export const PlusIcon = () => (
    <svg {...base}><circle cx="10" cy="10" r="7.5" /><path d="M10 6.5v7M6.5 10h7" /></svg>
);
export const BoxIcon = () => (
    <svg {...base}><path d="M3 6.5L10 3l7 3.5v7L10 17l-7-3.5z" /><path d="M3 6.5l7 3.5 7-3.5M10 10v7" /></svg>
);
export const PeopleIcon = () => (
    <svg {...base}><circle cx="7.5" cy="6.5" r="3" /><path d="M1.5 16.5c.6-3 2.9-4.5 6-4.5s5.4 1.5 6 4.5M13 4.2a3 3 0 0 1 0 5.6M15.5 12.4c1.6.6 2.5 2 3 4.1" /></svg>
);
export const FlagIcon = () => (
    <svg {...base}><path d="M4.5 17V3.5M4.5 4.2c3-1.6 5.2 1.4 9 0v6.5c-3.8 1.4-6-1.6-9 0" /></svg>
);
export const ChevronIcon = () => (
    <svg {...base}><path d="M5 8l5 5 5-5" /></svg>
);
export const ClockIcon = () => (
    <svg {...base} width="16" height="16"><circle cx="10" cy="10" r="7.5" /><path d="M10 6v4.5l3 1.5" /></svg>
);
export const CheckIcon = () => (
    <svg {...base} width="16" height="16"><circle cx="10" cy="10" r="7.5" /><path d="M6.7 10.3l2.3 2.3 4.4-4.7" /></svg>
);
export const ImageIcon = () => (
    <svg {...base} width="32" height="32"><rect x="2.5" y="3.5" width="15" height="13" rx="2" /><circle cx="7" cy="8" r="1.4" /><path d="M3 15l4.5-4 3 2.5 3-3.5 3.5 4" /></svg>
);

export const VerifiedBadge = () => (
    <span role="img" aria-label="Verified seller" title="Verified seller" className="flex">
        <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true" className="flex-none">
            <circle cx="9" cy="9" r="8" fill="#0A6B4B" />
            <path d="M5.5 9.3l2.4 2.4 4.6-5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </span>
);
