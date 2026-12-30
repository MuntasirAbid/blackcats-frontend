import React from 'react';
import { Link } from 'react-router-dom';

const column = 'flex flex-[1_1_130px] flex-col';
const heading = 'mb-2 font-semibold text-white';
const item = 'py-[7px] text-[#DCE8E0] no-underline hover:text-white';

const Footer = () => (
  <div className="bg-[#0B241C] text-[#DCE8E0]">
    <footer className="page pb-7 pt-[52px]">
      <div className="flex flex-wrap gap-x-12 gap-y-9 max-sm:gap-x-6 max-sm:gap-y-7">
        <div className="flex-[2_1_300px]">
          <Link to="/" className="font-serif text-[28px] font-normal text-white no-underline hover:text-white">Black Cats</Link>
          <p className="mb-0 mt-3 max-w-[24em] text-[#A3B9AE]">
            A marketplace for trading goods across the country. Sell your own things and buy for less.
          </p>
        </div>
        <div className={column}>
          <span className={heading}>Buying</span>
          <Link className={item} to="/listings">All listings</Link>
          <Link className={item} to="/dashboard/my-orders">My orders</Link>
          <Link className={item} to="/cart">Cart</Link>
        </div>
        <div className={column}>
          <span className={heading}>Selling</span>
          <Link className={item} to="/dashboard/addproduct">Sell an item</Link>
          <Link className={item} to="/dashboard/myproduct">My products</Link>
          <Link className={item} to="/dashboard/mybuyer">My buyers</Link>
        </div>
        <div className={column}>
          <span className={heading}>Help</span>
          <Link className={item} to="/faq">FAQ</Link>
          <Link className={item} to="/contactUs">Contact us</Link>
        </div>
      </div>
      <p className="mb-0 mt-9 border-t border-[#27473B] pt-5 text-sm text-[#A3B9AE]">© 2026 Black Cats. All rights reserved.</p>
    </footer>
  </div>
);

export default Footer;
