import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { api } from '../../../../api/client';
import { uploadImage } from '../../../../api/images';
import PrimaryButton from '../../../../Components/button/ButtonPrimary';
import SmallSpinner from '../../../../Components/Loading/SmallLoading';

const AddProduct = () => {
    const navigate = useNavigate()
    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: () => api('/categories').then(res => res.data)
    })
    const [quantity, setQuantity] = useState('');
    const [yearOfPurchase, setYearOfPurchase] = useState('');
    const [quantityError, setQuantityError] = useState('');
    const [yearOfPurchaseError, setYearOfPurchaseError] = useState('');
    const [yearOfUse, setYearOfUse] = useState('');
    const [yearOfUseError, setYearOfUseError] = useState('');
    const [formValid, setFormValid] = useState(true);
    const [loading, setLoading] = useState(false)


    const handleQuantityChange = (event) => {
        const inputValue = event.target.value;
        setQuantity(inputValue);

        // Check if the input is a negative number
        if (inputValue <= 0) {
            setQuantityError('Quantity cannot be less then 1');
            setFormValid(false)
        } else {
            setQuantityError('');
            setFormValid(true)
        }
    };

    const handleYearOfPurchaseChange = (event) => {
        const inputValue = event.target.value;
        setYearOfPurchase(inputValue);

        // Check if the input is a negative number
        if (inputValue <= 0) {
            setYearOfPurchaseError('Year of purchase should be a positive number');
            setFormValid(false)
        } else {
            setYearOfPurchaseError('');
            setFormValid(true)
        }
    };

    const handleYearOfUseChange = (event) => {
        const inputValue = event.target.value;
        setYearOfUse(inputValue);

        // Check if the input is a negative number
        if (inputValue < 0) {
            setYearOfUseError('Year of use cannot be a negative number');
            setFormValid(false)
        } else {
            setYearOfUseError('');
            setFormValid(true)
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        const form = e.target;
        setLoading(true)

        try {
            const img = await uploadImage(form.photo.files[0])
            await api('/products', {
                method: 'POST',
                body: {
                    name: form.product.value,
                    description: form.des.value,
                    category: form.genre.value,
                    condition: form.condition.value,
                    originalPrice: Number(form.originalPrice.value),
                    resalePrice: Number(form.resalePrice.value),
                    yearOfPurchase: Number(form.yearOfPurchase.value),
                    yearOfUse: Number(form.yearOfUse.value),
                    quantity: Number(form.quantity.value),
                    sellerPhone: form.phone.value,
                    location: form.place.value,
                    img,
                },
            })
            toast.success("Added Successfully! Please press the Advertise button to show the product in our Collections")
            navigate('/dashboard/myproduct')
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <h2 className='text-4xl font-semibold my-10 text-center'>Add A Product</h2>
            <form onSubmit={handleSubmit} className='md:w-1/2 mx-auto my-10 px-5 md:p-10 rounded-3xl shadow-md'>
                <div className=''>
                    <div className="form-control w-full max-w-xs">
                        <label className="label">
                            <span className="text-base">Product Name</span>
                        </label>
                        <input type="text" name='product' placeholder="Type here" className="input input-bordered w-full " required />

                    </div>

                </div>
                <div className="flex gap-28">
                    <div className="form-control w-full max-w-xs ">
                        <label className="label">
                            <span className="text-base">Original Price</span>
                        </label>
                        <input type="number" name='originalPrice' placeholder="Type here" className="input input-bordered w-full" required />

                    </div>
                    <div className="form-control w-full max-w-xs ">
                        <label className="label">
                            <span className="text-base">Resale Price</span>
                        </label>
                        <input type="number" name='resalePrice' placeholder="Type here" className="input input-bordered w-full" required />

                    </div>
                </div>

                <div className="form-control w-full ">
                    <label className="label">
                        <span className="text-base">Description</span>
                    </label>
                    <textarea className="textarea textarea-bordered" name='des' required placeholder="Description"></textarea>

                </div>
                <div className="form-control w-full ">
                    <label className="label">
                        <span className="text-base">Product's Photo</span>
                    </label>
                    <input type="file" name="photo" className="file-input file-input-bordered w-full max-w-xs" required />
                </div>

                <div className='flex gap-28'>
                    <div>
                        <label className="label">
                            <span className="text-base">Category</span>
                        </label>
                        <select name='genre' className="select select-bordered w-full" required>
                            {
                                categories.map(c => <option value={c.name} key={c._id}>{c.name}</option>)

                            }
                        </select>
                    </div>
                    <div>
                        <label className="label">
                            <span className="text-base">Condition</span>
                        </label>
                        <select name='condition' className="select select-bordered w-full max-w-xs" required>
                            <option value='New'>New</option>
                            <option value='Excellent'>Used(Excellent)</option>
                            <option value='Good'>Used(Good)</option>
                            <option value='Fair'>Used(Fair)</option>
                        </select>
                    </div>
                </div>

                <div className="flex gap-10">
                    <div className="form-control w-full ">
                        <label className="label">
                            <span className="text-base">Phone Number</span>
                        </label>
                        <input type="tel" name='phone' placeholder="Type here" className="input input-bordered w-full" required />


                    </div>
                    <div className="form-control w-full ">
                        <label className="label">
                            <span className="text-base">location</span>
                        </label>
                        <input type="text" name='place' placeholder="Type here" className="input input-bordered w-full" required />

                    </div>
                </div>
                <div className="flex gap-10">
                    <div className="form-control w-full">
                        <label className="label">
                            <span className="text-base">Year of Purchase</span>
                        </label>
                        <input
                            type="number"
                            name="yearOfPurchase"
                            placeholder="Type here"
                            className="input input-bordered w-full"
                            value={yearOfPurchase}
                            onChange={handleYearOfPurchaseChange}
                            required
                        />
                        {yearOfPurchaseError && (
                            <p className="text-red-500">{yearOfPurchaseError}</p>
                        )}
                    </div>
                    <div className="form-control w-full">
                        <label className="label">
                            <span className="text-base">Year of Used</span>
                        </label>
                        <input
                            type="number"
                            name="yearOfUse"
                            placeholder="Type here"
                            className="input input-bordered w-full"
                            value={yearOfUse}
                            onChange={handleYearOfUseChange}
                            required
                        />
                        {yearOfUseError && <p className="text-red-500">{yearOfUseError}</p>}
                    </div>
                </div>


                <div className="form-control w-1/2 mx-auto">
                    <label className="label">
                        <span className="text-base">Please input the quantity</span>
                    </label>
                    <input
                        type="number"
                        name="quantity"
                        placeholder="Type here"
                        className="input input-bordered w-full"
                        value={quantity}
                        onChange={handleQuantityChange}
                        required
                    />
                    {quantityError && <p className="text-red-500">{quantityError}</p>}
                </div>


                <div >

                    <PrimaryButton
                        type='submit'
                        disabled={!formValid || loading}
                        classes='w-full mt-6 px-8 py-3 font-semibold rounded-md bg-gray-900 hover:bg-gray-700 hover:text-white text-gray-100 transition ease-in-out delay-0 hover:-translate-y-1 hover:scale-110 duration-200 ... '

                    >
                        {loading ? <SmallSpinner></SmallSpinner> : 'Add Product'}
                    </PrimaryButton>

                </div>
            </form>
        </div>
    );
};

export default AddProduct;