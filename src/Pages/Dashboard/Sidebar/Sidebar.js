import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AuthContext } from '../../../Contexts/AuthProvider';
import { BoxIcon, FlagIcon, OrdersIcon, PeopleIcon, PlusIcon } from '../../../Components/Icons';
import { initials } from '../../../Components/Dashboard';
import logo from '../../../assets/design/logo.png';

const links = {
    Buyer: [['/dashboard/my-orders', 'My orders', OrdersIcon]],
    Seller: [
        ['/dashboard/addproduct', 'Add a product', PlusIcon],
        ['/dashboard/myproduct', 'My products', BoxIcon],
        ['/dashboard/mybuyer', 'My buyers', PeopleIcon],
    ],
    Admin: [
        ['/dashboard/all-seller', 'All sellers', PeopleIcon],
        ['/dashboard/all-buyer', 'All buyers', PeopleIcon],
        ['/dashboard/reported-items', 'Reported items', FlagIcon],
    ],
};

// The dashboard menu. Each role sees its own pages.
const Sidebar = () => {
    const { user, logOut } = useContext(AuthContext);

    return (
        <div className="dn box-border flex flex-col gap-[26px] px-4 py-6">
            <Link to="/" className="flex items-center gap-2.5 px-2 font-serif text-[23px] font-normal text-ink no-underline hover:text-ink">
                <img src={logo} alt="" className="h-[42px] w-[42px] rounded-full" />
                Black Cats
            </Link>
            <nav aria-label="Dashboard" className="flex flex-wrap gap-1">
                {(links[user?.role] || []).map(([to, label, Icon]) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => `box-border flex min-h-[46px] flex-[1_1_200px] items-center gap-3 rounded-lg px-3 py-[11px] no-underline ${isActive ? 'bg-brand-tint font-semibold text-brand-dark' : 'font-normal text-ink hover:text-ink'}`}
                    >
                        <span className="flex-none"><Icon /></span>{label}
                    </NavLink>
                ))}
            </nav>
            <Link to="/" className="bk px-3 py-2.5 text-[15px] underline-offset-4">Back to the store</Link>
            <div className="us flex items-start gap-2.5 border-t border-line px-1 pb-0 pt-5 text-[13.5px] leading-[1.45]">
                <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-[#0B241C] font-semibold text-white">{initials(user?.name)}</span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                    <span className="text-[15px] font-semibold">{user?.name}</span><br />
                    <span className="ml text-muted">{user?.email}<br /></span>
                    <button type="button" onClick={logOut} className="inline-block cursor-pointer border-0 bg-transparent py-2.5 text-brand underline underline-offset-4" style={{ font: 'inherit', fontSize: 'inherit' }}>Log out</button>
                </span>
            </div>
        </div>
    );
};

export default Sidebar;
