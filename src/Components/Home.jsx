import React from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import Banner from './Banner';
import JobCategory from './JobCategory';
import HowItWorks from '../Pages/HowItWorks';
import { Outlet } from 'react-router';

const Home = () => {
    return (
        <div>
            <header >
            
            <Banner></Banner>
            <HowItWorks></HowItWorks>
            <JobCategory></JobCategory>
            
            </header>
            <main className='w-11/12 mx-auto'>
           <Outlet></Outlet>
            </main>
            <footer>
               
            </footer>
            
        </div>
    );
};

export default Home;