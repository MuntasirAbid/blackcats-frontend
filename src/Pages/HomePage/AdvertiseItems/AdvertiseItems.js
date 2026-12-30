
import React, { useEffect, useRef, useState } from 'react';
import AdvertiseItem from './AdvertiseItem';

import BigLoading from '../../../Components/Loading/BigLoading';
import { api } from '../../../api/client';

const AdvertiseItems = () => {

    const [advertiseItems, setAdvertiseItems] = useState([])
    const [count, setCount] = useState(0);
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(8);
    const [search, setSearch] = useState('')
    const searchRef = useRef();
    const [loading, setLoading] = useState(true)

    // const collectionRef = useRef(null);

    useEffect(() => {
        // The API counts pages from 1, this component from 0.
        api('/products', { params: { advertised: true, search, page: page + 1, size } })
            .then(data => {
                setCount(data.count)
                setAdvertiseItems(data.data);
            })
            .catch(error => console.error(error))
            .finally(() => setLoading(false))
    }, [page, size, search])

    const handleSearch = () => {
        setPage(0);
        setSearch(searchRef.current.value);
    }

    const pages = Math.ceil(count / size);

    if (loading) {
        return <BigLoading></BigLoading>
    }

    if (advertiseItems) {

        return (
            <div>
                <h2 className='  text-green-500 text-4xl font-semibold text-center py-16'>Our Collections</h2>
                <div className='grid place-items-center mb-20'>

                    <input aria-label="Search products" className='input input-bordered input-sm' onChange={handleSearch} ref={searchRef} type="text" placeholder='Search here' />
                </div>

                <div className='grid place-items-center  grid-cols-1  lg:grid-cols-4 md:grid-cols-3 gap-16'>
                    {
                        advertiseItems.map(advertiseItem => <AdvertiseItem key={advertiseItem._id} advertiseItem={advertiseItem}></AdvertiseItem>)
                    }
                </div>


                <div className="mx-auto mt-16 text-center">

                    {
                        [...Array(pages).keys()].map(number => <button
                            key={number}
                            className={page === number ? 'mx-3 p-2 rounded-md bg-green-500 text-black' : 'text-white hover:bg-slate-500 mx-3 p-2 rounded-md'}
                            onClick={() => setPage(number)}
                        > {number + 1}
                        </button>)
                    }
                    <select aria-label="Items per page" className='join-item btn ml-5' value={size} onChange={event => { setPage(0); setSize(Number(event.target.value)) }}>
                        <option value="5">5</option>
                        <option value="8">8</option>
                        <option value="15">15</option>
                        <option value="20">20</option>
                    </select>
                </div>

            </div>
        );
    }
};

export default AdvertiseItems;