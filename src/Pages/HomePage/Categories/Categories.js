import React, { useEffect, useState } from 'react';
import Category from './Category';
import { api } from '../../../api/client';
import BigLoading from '../../../Components/Loading/BigLoading';


const Categories = () => {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api('/categories')
            .then(({ data }) => setCategories(data))
            .catch(error => console.error(error))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return <BigLoading></BigLoading>
    }

    return (
        <div>
            <h2 className='text-green-500 text-xl md:text-4xl lg:text-4xl  font-semibold text-center my-8 md:my-12 lg:my16'>Choose your category</h2>
            <div className='grid grid-cols-1  lg:grid-cols-3 gap-10'>
                {

                    categories.map(category => <Category key={category._id} category={category}></Category>)

                }
            </div>
        </div>
    );
};

export default Categories;