import React from 'react';
import Categories from '../Categories/Categories';
import AboutUs from '../AboutUs/AboutUs';
import AdvertiseItems from '../AdvertiseItems/AdvertiseItems';
import Slider from '../Carousel/Carousel';
import Header from '../../Shared/Header/Header';

const Home = () => {
    return (
        <div>
            <div className=''>
                {/* carousel */}
                <Header></Header>
                <Slider></Slider>
            </div>
            <div className='mx-14  space-y-4'>
                <Categories></Categories>
                <AdvertiseItems></AdvertiseItems>
                <AboutUs></AboutUs>
            </div>
        </div>
    );
};

export default Home;
