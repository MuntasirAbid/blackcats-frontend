import React, { useContext, useState } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from '../../../Contexts/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { api } from '../../../api/client';
import { clearCart } from '../../../utilities/cart';

const ModalCart = ({ cart, setCartModal }) => {
 const { user } = useContext(AuthContext)
 const navigate = useNavigate()
 const [submitting, setSubmitting] = useState(false)

 // One order per product, each one paid for from "My Orders".
 const handleSubmit = async (e) => {
  e.preventDefault()
  const form = e.target;
  const phone = form.phone.value;
  const location = form.place.value;
  setSubmitting(true)

  try {
   for (const item of cart.items) {
    await api('/bookings', { method: 'POST', body: { productId: item._id, quantity: item.quantity, phone, location } })
   }
   clearCart()
   toast.success('Orders placed! Please pay for them from your orders')
   navigate('/dashboard/my-orders')
  } catch (error) {
   toast.error(error.message)
   setSubmitting(false)
  }
 }

 const handleCancel = () => {
  setCartModal(null)
 }

 return (
  <>
   {cart && (
    <div >
     <div className="modal modal-open">
      <div className="modal-box relative">
       <button type="button" aria-label="Close" onClick={handleCancel} className="btn btn-sm btn-circle absolute right-2 top-2">✕</button>
       <h3 className="text-lg font-bold">Order your products</h3>
       <form onSubmit={handleSubmit}>

        <div className='flex gap-10'>

         <div className="form-control w-full max-w-xs">
          <label className="label">
           <span className="text-base">Price</span>
          </label>
          <input
           type="text"
           name="totalProductPrices"
           placeholder="Type here"
           disabled
           value={`$${cart.total}`}
           className="input input-bordered w-full"
          />
         </div>

        </div>
        <div className='flex gap-10'>
         <div className="form-control w-full ">
          <label className="label">
           <span className="text-base">Name</span>
          </label>
          <input type="text" placeholder="Type here" disabled defaultValue={user?.name} className="input input-bordered w-full " />

         </div>
         <div className="form-control w-full ">
          <label className="label">
           <span className="text-base">Email</span>
          </label>
          <input type="text" placeholder="Type here" disabled defaultValue={user?.email} className="input input-bordered w-full " />

         </div>

        </div>
        <div className="flex gap-10">
         <div className="form-control w-full ">
          <label className="label">
           <span className="text-base">Phone Number</span>
          </label>
          <input type="number" name='phone' placeholder="Type here" className="input input-bordered w-full" required />

         </div>
         <div className="form-control w-full ">
          <label className="label">
           <span className="text-base">Meeting Place</span>
          </label>
          <input type="text" name='place' placeholder="Type here" className="input input-bordered w-full" required />

         </div>
        </div>
        <div className='flex gap-5 justify-end'>
         <div className='flex justify-end my-2'>
          <button type="submit" disabled={submitting} className='btn bg-green-500 text-black hover:bg-green-400 border-none capitalize'>Buy</button>
         </div>
         <div className='flex justify-end my-2'>
          <button type="button" onClick={handleCancel} className='btn bg-green-500 text-black hover:bg-red-500 border-none capitalize'>Cancel</button>
         </div>
        </div>
       </form>
      </div>
     </div>
    </div>
   )}
  </>
 );
}


export default ModalCart;