import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { api } from '../../../../api/client';
import { uploadImage } from '../../../../api/images';
import { ImageIcon } from '../../../../Components/Icons';
import { PageHead } from '../../../../Components/Dashboard';

const section = 'box-border flex flex-col gap-5 rounded-[14px] border border-line bg-white p-[26px]';
const group = 'flex min-w-0 flex-col gap-1.5';

const AddProduct = () => {
    const navigate = useNavigate()
    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: () => api('/categories').then(res => res.data)
    })
    const [loading, setLoading] = useState(false)
    const [preview, setPreview] = useState('')

    const handlePhoto = (event) => {
        const file = event.target.files[0];
        setPreview(file ? URL.createObjectURL(file) : '');
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        const form = e.target;
        const { elements } = form;
        const originalPrice = Number(elements.originalPrice.value);
        const resalePrice = Number(elements.resalePrice.value);

        if (resalePrice > originalPrice) {
            toast.error('Your price cannot be higher than the original price');
            return;
        }

        setLoading(true)
        try {
            const img = await uploadImage(elements.photo.files[0])
            await api('/products', {
                method: 'POST',
                body: {
                    name: elements.product.value,
                    description: elements.des.value,
                    category: elements.genre.value,
                    condition: elements.condition.value,
                    originalPrice,
                    resalePrice,
                    yearOfPurchase: Number(elements.yearOfPurchase.value),
                    yearOfUse: Number(elements.yearOfUse.value),
                    quantity: Number(elements.quantity.value),
                    sellerPhone: elements.phone.value,
                    location: elements.place.value,
                    img,
                },
            })
            toast.success("Listed! Press Advertise in My products to show it on the home page")
            navigate('/dashboard/myproduct')
        } catch (error) {
            toast.error(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <PageHead title="Add a product" subtitle="Buyers see this as soon as you list it" />
            <form onSubmit={handleSubmit} className="flex flex-wrap items-start gap-5">
                <div className="flex min-w-0 flex-[2_1_460px] flex-col gap-5">
                    <section className={section}>
                        <h2 className="text-xl">What are you selling?</h2>
                        <div className={group}>
                            <label htmlFor="product" className="font-medium">Product name</label>
                            <input id="product" name="product" type="text" required className="field" />
                        </div>
                        <div className={group}>
                            <label htmlFor="des" className="font-medium">Description</label>
                            <textarea id="des" name="des" rows="5" required minLength={10} className="field resize-y !py-3" />
                            <span className="text-[15px] text-muted">Mention any marks, missing parts or repairs</span>
                        </div>
                        <div className="flex flex-wrap gap-5">
                            <div className={`${group} flex-[1_1_220px]`}>
                                <label htmlFor="genre" className="font-medium">Category</label>
                                <select id="genre" name="genre" required className="field">
                                    {categories.map((category) => <option value={category.name} key={category._id}>{category.name}</option>)}
                                </select>
                            </div>
                            <div className={`${group} flex-[1_1_160px]`}>
                                <label htmlFor="condition" className="font-medium">Condition</label>
                                <select id="condition" name="condition" required className="field">
                                    <option value="New">New</option>
                                    <option value="Excellent">Used, excellent</option>
                                    <option value="Good">Used, good</option>
                                    <option value="Fair">Used, fair</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-5">
                            <div className={`${group} flex-[1_1_160px]`}>
                                <label htmlFor="yearOfPurchase" className="font-medium">Year you bought it</label>
                                <input id="yearOfPurchase" name="yearOfPurchase" type="number" min="1900" max={new Date().getFullYear()} required className="field" />
                            </div>
                            <div className={`${group} flex-[1_1_160px]`}>
                                <label htmlFor="yearOfUse" className="font-medium">Years used</label>
                                <input id="yearOfUse" name="yearOfUse" type="number" min="0" required className="field" />
                            </div>
                        </div>
                    </section>

                    <section className={section}>
                        <h2 className="text-xl">Price and stock</h2>
                        <div className="flex flex-wrap gap-5">
                            <div className={`${group} flex-[1_1_150px]`}>
                                <label htmlFor="originalPrice" className="font-medium">Original price ($)</label>
                                <input id="originalPrice" name="originalPrice" type="number" min="1" step="any" required className="field" />
                            </div>
                            <div className={`${group} flex-[1_1_150px]`}>
                                <label htmlFor="resalePrice" className="font-medium">Your price ($)</label>
                                <input id="resalePrice" name="resalePrice" type="number" min="1" step="any" required className="field" />
                            </div>
                            <div className={`${group} flex-[1_1_110px]`}>
                                <label htmlFor="quantity" className="font-medium">Quantity</label>
                                <input id="quantity" name="quantity" type="number" min="1" required className="field" />
                            </div>
                        </div>
                    </section>

                    <section className={section}>
                        <h2 className="text-xl">How buyers reach you</h2>
                        <div className="flex flex-wrap gap-5">
                            <div className={`${group} flex-[1_1_200px]`}>
                                <label htmlFor="phone" className="font-medium">Phone number</label>
                                <input id="phone" name="phone" type="tel" required minLength={5} className="field" />
                            </div>
                            <div className={`${group} flex-[1_1_200px]`}>
                                <label htmlFor="place" className="font-medium">Location</label>
                                <input id="place" name="place" type="text" required placeholder="City, state" className="field" />
                            </div>
                        </div>
                    </section>

                    <div>
                        <button type="submit" disabled={loading} className="btn btn-primary">{loading ? 'Listing…' : 'List product'}</button>
                    </div>
                </div>

                <label
                    htmlFor="photo"
                    className="ph box-border flex min-h-[320px] min-w-0 flex-[1_1_260px] cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[14px] border border-dashed border-edge bg-mist p-6 text-center text-muted"
                >
                    {preview ? (
                        <img src={preview} alt="Your upload" className="max-h-[300px] w-full rounded-lg object-contain" />
                    ) : (
                        <>
                            <span className="text-brand"><ImageIcon /></span>
                            <span className="font-semibold text-ink">Add a photo</span>
                            <span className="text-[15px]">Daylight and a plain background work best</span>
                        </>
                    )}
                    <input id="photo" name="photo" type="file" accept="image/*" required onChange={handlePhoto} className="w-full text-[15px]" />
                </label>
            </form>
        </>
    );
};

export default AddProduct;
