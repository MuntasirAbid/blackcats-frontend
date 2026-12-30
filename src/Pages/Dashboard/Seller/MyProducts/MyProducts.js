import React from 'react';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { api } from '../../../../api/client';
import BigLoading from '../../../../Components/Loading/BigLoading';
import { EmptyState, ItemCell, PageHead, Stats, TableButton, money } from '../../../../Components/Dashboard';

const MyProducts = () => {
    const { data: products = [], refetch, isLoading, error } = useQuery({
        queryKey: ['myProducts'],
        queryFn: () => api('/products/mine').then(res => res.data)
    })

    const handleDelete = (product) => {
        if (!window.confirm(`Delete “${product.name}”? This can’t be undone.`)) return;
        api(`/products/${product._id}`, { method: "DELETE" })
            .then(() => {
                toast.success("Product deleted")
                refetch()
            })
            .catch(error => toast.error(error.message))
    }

    const handleAdvertise = (id) => {
        api(`/products/${id}/advertise`, { method: "PATCH" })
            .then(() => {
                refetch()
                toast.success("Now advertised on the home page")
            })
            .catch(error => toast.error(error.message))
    }

    if (isLoading) return <BigLoading></BigLoading>

    const inStock = products.reduce((total, product) => total + product.quantity, 0);
    const advertised = products.filter((product) => product.advertised).length;

    return (
        <>
            <PageHead title="My products" subtitle="Everything you have for sale" action={{ to: '/dashboard/addproduct', label: 'Add a product' }} />
            {error && <p role="alert" className="text-[#B3261E]">{error.message}</p>}
            {products.length === 0 ? (
                <EmptyState title="You have nothing listed yet" text="List your first item and buyers will see it straight away." action={{ to: '/dashboard/addproduct', label: 'Add a product' }} />
            ) : (
                <>
                    <Stats items={[['Listings', products.length], ['Items in stock', inStock], ['Advertised', advertised]]} />
                    <div className="overflow-x-auto">
                        <table className="t min-w-[760px]">
                            <thead>
                                <tr>
                                    <th scope="col">Product</th>
                                    <th scope="col">Price</th>
                                    <th scope="col">Stock</th>
                                    <th scope="col">Advertising</th>
                                    <th scope="col"><span className="sr-only">Actions</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => (
                                    <tr key={product._id}>
                                        <th scope="row"><ItemCell img={product.img} name={product.name} sub={product.category} /></th>
                                        <td data-l="Price"><span className="text-[17px] font-semibold">{money(product.resalePrice)}</span> <s className="text-muted">{money(product.originalPrice)}</s></td>
                                        <td data-l="Stock">{product.status === 'Sold' ? 'Sold out' : `${product.quantity} available`}</td>
                                        <td data-l="Advertising">
                                            {product.advertised ? 'Advertised' : (
                                                <TableButton tone="outline" onClick={() => handleAdvertise(product._id)}>Advertise</TableButton>
                                            )}
                                        </td>
                                        <td data-l=""><TableButton tone="danger" aria-label={`Delete ${product.name}`} onClick={() => handleDelete(product)}>Delete</TableButton></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </>
    );
};

export default MyProducts;
