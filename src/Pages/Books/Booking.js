import React, { useContext, useState } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from '../../Contexts/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/client';


const Booking = ({ book, setModalBook }) => {
    const { user } = useContext(AuthContext)

    const navigate = useNavigate()

    const { name, resalePrice, quantity: inStock } = book

    const [quantity, setQuantity] = useState('');
    const [totalPrice, setTotalPrice] = useState(resalePrice);
    const [quantityError, setQuantityError] = useState()
    const [formValid, setFormValid] = useState(true)
    const [submitting, setSubmitting] = useState(false)

    const handleQuantityChange = (event) => {
        const newQuantity = event.target.value;
        setQuantity(newQuantity);

        if (newQuantity <= 0) {
            setQuantityError("Quantity cannot be less then 1")
            setFormValid(false)
        } else if (newQuantity > inStock) {
            setQuantityError(`Only ${inStock} in stock`)
            setFormValid(false)
        } else {
            setTotalPrice(Math.round(newQuantity * resalePrice * 100) / 100);
            setQuantityError('');
            setFormValid(true);
        }
    };

    // Only what the buyer chose is sent. The server works out the price itself.
    const handleSubmit = (e) => {
        e.preventDefault()

        const form = e.target;
        setSubmitting(true)

        api('/bookings', {
            method: 'POST',
            body: {
                productId: book._id,
                quantity: Number(form.quantity.value),
                phone: form.phone.value,
                location: form.place.value,
            },
        })
            .then(() => {
                setModalBook(null)
                toast.success("Booking Successful! Please go to your order to pay for the product")
                navigate("/dashboard/my-orders")
            })
            .catch(error => toast.error(error.message))
            .finally(() => setSubmitting(false))
    }

    const handleCancel = () => {
        setModalBook(null)
    }
    return (
        <>
            {book && (
                <div >
                    <div className="modal modal-open">
                        <div className="modal-box relative">
                            {/* <label htmlFor="book" className="btn btn-sm btn-circle absolute right-2 top-2">✕</label> */}
                            <h3 className="text-lg font-bold">Order "{name}" Now !</h3>
                            <form onSubmit={handleSubmit}>
                                <div className='flex gap-10'>
                                    <div className="form-control w-full max-w-xs">
                                        <label className="label">
                                            <span className="text-base">Product Name</span>
                                        </label>
                                        <input type="text" placeholder="Type here" disabled defaultValue={book.name} className="input input-bordered w-full " />

                                    </div>

                                    <div className="form-control w-full max-w-xs">
                                        <label className="label">
                                            <span className="text-base">Price</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Type here"
                                            disabled
                                            value={totalPrice}
                                            className="input input-bordered w-full"
                                        />
                                    </div>

                                    <div className="form-control w-full max-w-xs">
                                        <label className="label">
                                            <span className="text-base">Quantity</span>
                                        </label>
                                        <input
                                            type="number"
                                            name="quantity"
                                            min="1"
                                            max={inStock}
                                            placeholder="Type here"
                                            className="input input-bordered w-full"
                                            value={quantity}
                                            required
                                            onChange={handleQuantityChange}
                                        />
                                        {quantityError && (
                                            <p className="text-red-500">{quantityError}</p>
                                        )}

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
                                        <button type="submit" disabled={!formValid || submitting} className='btn bg-green-500 text-black hover:bg-green-600 border-none capitalize'>Buy</button>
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
};

export default Booking;