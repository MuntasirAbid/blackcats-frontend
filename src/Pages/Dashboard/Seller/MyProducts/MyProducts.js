import { useQuery } from '@tanstack/react-query';
import React from 'react';
import toast from 'react-hot-toast';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { api } from '../../../../api/client';
import NoElements from '../../NoElements/NoElements';

const MyProducts = () => {
    const { data: myProducts = [], refetch, isLoading } = useQuery({
        queryKey: ['myProducts'],
        queryFn: () => api('/products/mine').then(res => res.data)
    })

    // delete
    const handleDelete = (id) => {
        api(`/products/${id}`, { method: "DELETE" })
            .then(() => {
                toast.success("Product deleted")
                refetch()
            })
            .catch(error => toast.error(error.message))
    }
    // advertise
    const handleAdvertise = (id) => {
        api(`/products/${id}/advertise`, { method: "PATCH" })
            .then(() => {
                refetch()
                toast.success("Advertise Successfully !")
            })
            .catch(error => toast.error(error.message))
    }


    if (isLoading) {
        return <BigLoading></BigLoading>
    }
    if (myProducts.length < 1) {
        return <NoElements item="Products"></NoElements>
    }
    return (
        <div>


            <div className="overflow-x-auto w-full">
                <table className="table w-full">

                    <thead>
                        <tr>
                            <th>

                            </th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Advertise</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>

                        {
                            myProducts.map((myProduct, i) => <tr key={myProduct._id}>
                                <th>
                                    {i + 1}
                                </th>
                                <td>
                                    <div className="flex items-center space-x-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle w-12 h-12">
                                                <img src={myProduct.img} alt={myProduct.name} />
                                            </div>
                                        </div>
                                        <div>

                                            <div className="font-bold">{myProduct.name.slice(0, 55)}</div>
                                            <div className="text-sm opacity-50">{myProduct.category}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    {myProduct.resalePrice}
                                    <br />
                                    <span className="badge badge-ghost badge-sm">Original Price {myProduct.originalPrice}</span>
                                </td>
                                <td>{myProduct.quantity}
                                    <br />
                                    <span className='badge badge-sm'>{myProduct.status}</span>
                                </td>
                                <th>
                                    {
                                        myProduct.advertised &&
                                        <button className="btn btn-accent ">Done</button>
                                    }
                                    {
                                        !myProduct.advertised &&
                                        <button className="btn btn-accent " onClick={() => handleAdvertise(myProduct._id)}>Advertise</button>
                                    }
                                </th>
                                <th>
                                    <button className="btn btn-accent " onClick={() => handleDelete(myProduct._id)}>Delete</button>
                                </th>
                            </tr>)
                        }


                    </tbody>

                </table>
            </div>
        </div>
    );
};

export default MyProducts;