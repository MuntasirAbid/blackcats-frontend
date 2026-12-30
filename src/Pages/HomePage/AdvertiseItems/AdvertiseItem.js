import React from 'react';
import { Link } from 'react-router-dom';

const AdvertiseItem = ({ advertiseItem }) => {
    const { _id, name, img, resalePrice, location, createdAt, sellerName, quantity } = advertiseItem

    return (
        <Link to={`/product/${_id}`}>
            <div className="card  bg-base-100 drop-shadow-md max-w-[260px] max-h-[513px] transition ease-in-out delay-0 hover:-translate-y-1 hover:scale-110 duration-300 ...">
                <figure className="">
                    <img src={img} alt={name} className=" w-[258px] h-[230px] " />
                </figure>
                <div className="card-body items-center text-center">
                    <div>
                        <h2 className="card-title font-bold ">{`${name.slice(0, 19)}...`}</h2>
                        <small className='text-base text-gray-500'>{sellerName}</small>
                    </div>
                    <p><span className='font-semibold'>Posted on:</span> {new Date(createdAt).toLocaleDateString()}</p>
                    <p><span className='font-semibold'>Available:</span> {quantity} items</p>
                    <p><span className='font-semibold'>Location:</span> {location}</p>
                    <p className='font-bold text-gray-600'>{`$${resalePrice}`}</p>
                </div>
            </div>
        </Link>
    );
};

export default AdvertiseItem;
