import React from 'react';

import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar/navbar';
import Footer from '../Components/Footer/Footer';


const HomeLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
            
        </div>
    );
};

export default HomeLayout;