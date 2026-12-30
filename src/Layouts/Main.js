import React from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../Pages/Shared/Footer/Footer';

const Main = () => {
    return (
        <div className='bg-[rgb(23,23,23)]'>

            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Main;