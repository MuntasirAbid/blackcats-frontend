import React from 'react';
import { useLoaderData } from 'react-router-dom';
import Book from './Book';

const Books = () => {
    const books = useLoaderData()
    return (

        <div className='grid place-content-center'>
            {books.length ?
                <div className='grid grid-cols-1  lg:grid-cols-4 md:grid-cols-3 gap-16  pt-5 '>

                    {
                        books.map(book => <Book book={book} key={book._id}></Book>)
                    }


                </div> :
                <p className='font-bold text-3xl mt-16'>No items in this Category!</p>

            }
        </div>

    );
};

export default Books;