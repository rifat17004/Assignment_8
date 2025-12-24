import React from 'react';
import Navbar from '../Component/Navbar/Navbar';
 
import Footer from '../Component/Footer/Footer';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div className='max-w-6xl mx-auto' >
            <Navbar/>
            <Outlet/>
            <Footer/>
        </div>
    );
};

export default Root;