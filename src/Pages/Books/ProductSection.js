import React, { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Contexts/AuthProvider';
import toast from 'react-hot-toast';
import { api } from '../../api/client';
import { addToCart } from '../../utilities/cart';

const ProductSection = ({ productDetails, setModalBook }) => {
 const { user } = useContext(AuthContext)
 const navigate = useNavigate()
 const locations = useLocation()

 const handleBuyNow = () => {
  if (user) {
   setModalBook(productDetails);
  } else {
   navigate('/login', { state: { from: locations } });
  }
 };

 const handleAddToCart = () => {
  addToCart(productDetails)
  toast.success('Product added to Cart');
 };

 const handleReport = () => {
  api(`/products/${productDetails._id}/report`, { method: 'POST' })
   .then(() => toast.success('Thanks, an admin will take a look at this product'))
   .catch(error => toast.error(error.message))
 }

 const { name, description, resalePrice, originalPrice, yearOfPurchase, yearOfUse, sellerEmail, sellerName, sellerPhone, sellerVerified, img, location, condition, quantity } = productDetails
 const isBuyer = user?.role === 'Buyer'


 return (
  <div className="card card-side bg-base-100 shadow-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2   ">
   <>

    <img src={img} alt={name} className='' />
   </>
   <div className="card-body">
    <h2 className="card-title font-bold text-5xl">{name}</h2>
    <h3 className='font-bold'>About this item:-</h3>
    <h5 className='text-xl m-0'>{description}</h5>

    <div className='grid grid-cols-2 gap-5 my-3'>

     <div>
      <p><span className='font-semibold'>Seller Name:</span> {sellerName} {sellerVerified && <span className='badge badge-sm badge-success'>Verified</span>}</p>
      <p><span className='font-semibold'>Location:</span> {location}</p>
      <p><span className='font-semibold'>Original Price :</span> <span className='text-yellow-500'>$</span>{originalPrice}</p>
      <p><span className='font-semibold'>Reselling Price: </span> <span className='text-yellow-500'>$</span>{resalePrice}</p>
     </div>

     <div>
      <p><span className='font-semibold'>Seller Email:</span> {sellerEmail}</p>
      <p><span className='font-semibold'>Contact:</span> {sellerPhone}</p>
      <p><span className='font-semibold'>Year of Purchase: </span>{yearOfPurchase}</p>
      <p><span className='font-semibold'>Year of Used:</span> {yearOfUse}</p>
      <p><span className='font-semibold'>Condition:</span> {condition} · {quantity} in stock</p>
     </div>

    </div>

    <div className="card-actions justify-end">
     {(!user || isBuyer) && <>
      <button type="button" className="btn bg-green-500  text-black hover:bg-green-600 border-none capitalize" onClick={handleBuyNow}>Proceed to checkout</button>
      <button type="button" className="btn bg-green-500 text-black hover:bg-green-600 border-none capitalize" onClick={handleAddToCart}>Add to Cart</button>
     </>}
     {user && <button type="button" className="btn btn-outline btn-error capitalize" onClick={handleReport}>Report</button>}
    </div>
   </div>
  </div>


 );
};

export default ProductSection;