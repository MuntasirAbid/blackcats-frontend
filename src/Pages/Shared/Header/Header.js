import React, { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { AuthContext } from '../../../Contexts/AuthProvider';
import { api } from '../../../api/client';
import { getCart } from '../../../utilities/cart';
import { CartIcon, SearchIcon, UserIcon } from '../../../Components/Icons';
import logo from '../../../assets/design/logo.png';

export const dashboardHome = { Buyer: '/dashboard/my-orders', Seller: '/dashboard/myproduct', Admin: '/dashboard/all-seller' };

// The short names shown in the category bar. The full names are used everywhere else.
const shortNames = {
  'Kids Collection': 'Kids',
  "Men's Collection": 'Men',
  "Women's Collection": 'Women',
  'Office Products': 'Office',
  'Outdoor Accessories': 'Outdoors',
  'Pet Supplies': 'Pets',
  'Cell Phones & Accessories': 'Phones',
};

const Header = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api('/categories').then((res) => res.data),
    staleTime: 5 * 60 * 1000,
  });

  // Keep the cart badge in step when items are added or removed on any page.
  useEffect(() => {
    const refresh = () => setCartCount(getCart().length);
    refresh();
    window.addEventListener('cart-updated', refresh);
    return () => window.removeEventListener('cart-updated', refresh);
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (search.trim()) params.set('search', search.trim());
    navigate(`/listings?${params}`);
  };

  const sellTo = user?.role === 'Seller' ? '/dashboard/addproduct' : '/register';
  const showSell = !user || user.role === 'Seller';
  const link = 'flex items-center gap-2 whitespace-nowrap py-3 text-ink no-underline hover:text-brand';

  return (
    <header>
      <div className="hd page flex flex-wrap items-center gap-x-7 gap-y-3 pb-3 pt-4">
        <Link to="/" className="hl flex items-center gap-2.5 whitespace-nowrap font-serif text-2xl font-normal text-ink no-underline">
          <img src={logo} alt="" className="h-[46px] w-[46px] rounded-full" />
          Black Cats
        </Link>

        <form role="search" onSubmit={handleSearch} className="hs flex h-12 min-w-0 flex-[1_1_420px] overflow-hidden rounded-[10px] border border-edge bg-white">
          <select
            aria-label="Category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="hc min-w-0 flex-[0_1_158px] border-0 border-r border-rule bg-white px-3 text-[15px]"
          >
            <option value="">All categories</option>
            {categories.map((item) => <option key={item._id} value={item.name}>{item.name}</option>)}
          </select>
          <input
            type="search"
            aria-label="Search listings"
            placeholder="Search for anything"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="min-w-0 flex-1 border-0 bg-transparent px-4"
          />
          <button type="submit" aria-label="Search" className="grid w-14 flex-none place-items-center border-0 bg-brand text-white">
            <SearchIcon />
          </button>
        </form>

        <nav aria-label="Account" className="ha flex items-center gap-6">
          {user ? (
            <>
              <Link to={dashboardHome[user.role]} className={link}>
                <UserIcon /><span className="ht">{user.name}</span>
              </Link>
              <button type="button" onClick={logOut} className="cursor-pointer whitespace-nowrap border-0 bg-transparent py-3 text-ink" style={{ font: 'inherit' }}>
                Log out
              </button>
            </>
          ) : (
            <Link to="/login" className={link}><UserIcon /><span className="ht">Log in</span></Link>
          )}
          <Link to="/cart" className={link}>
            <CartIcon /><span className="ht">Cart</span>
            <span aria-label={`${cartCount} listings`} className="box-border h-[22px] min-w-[22px] rounded-full bg-ink px-1.5 text-center text-[13px] font-semibold leading-[22px] text-white">
              {cartCount}
            </span>
          </Link>
          {showSell && (
            <Link to={sellTo} className="btn btn-primary !min-h-[48px] !rounded-[10px] !px-5 !py-[11px] whitespace-nowrap text-white hover:text-white">
              Sell<span className="ht">&nbsp;an item</span>
            </Link>
          )}
        </nav>
      </div>

      <div className="border-y border-line">
        <nav aria-label="Categories" className="page flex gap-[26px] overflow-x-auto text-[15px]">
          {categories.map((item) => (
            <NavLink
              key={item._id}
              to={`/listings?category=${encodeURIComponent(item.name)}`}
              className="whitespace-nowrap py-3 text-ink no-underline hover:text-brand"
            >
              {shortNames[item.name] || item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
