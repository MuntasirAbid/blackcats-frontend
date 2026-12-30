import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../../Contexts/AuthProvider';
import AdminNav from '../Admin/AdminNav/AdminNav';
import BuyerNav from '../Buyer/BuyerNav/BuyerNav';
import SellerNav from '../Seller/SellerNav/SellerNav';

const Sidebar = () => {
    const { user } = useContext(AuthContext)
    return (
        <div className='lg:bg-white md:bg-gray-300 bg-gray-300 rounded-sm'>
            {/* Branding & Profile Info */}
            <div className=''>
                <h2 className='text-3xl cursor-pointer font-semibold text-center text-green-800 '>
                    <Link to='/'>BlackCats</Link>
                </h2>
                <div className='flex flex-col items-center mt-6 -mx-2'>
                    <Link to='/dashboard'>
                        <img
                            className='object-cover w-24 h-24 mx-2 my-6 rounded-full'
                            src={user?.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&size=200&background=78290f&color=fff`}
                            alt='avatar'
                            referrerPolicy='no-referrer'
                        />
                    </Link>
                    <Link to='/dashboard'>
                        <h4 className='mx-2 mt-2 text-green-600 font-semibold text-xl'>
                            {user?.name}
                        </h4>
                    </Link>
                    <Link to='/dashboard'>
                        <p className='mx-2 mt-1 text-sm font-medium text-green-600'>
                            {user?.email}
                        </p>
                    </Link>
                </div>
            </div>

            {/* Nav Items */}
            <div className='flex flex-col justify-between flex-1 mt-6'>
                <nav>
                    {user?.role === 'Seller' && <SellerNav></SellerNav>}
                    {user?.role === 'Admin' && <AdminNav></AdminNav>}
                    {user?.role === 'Buyer' && <BuyerNav></BuyerNav>}
                </nav>
            </div>
        </div>
    );
};

export default Sidebar;