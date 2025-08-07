import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Outlet, useNavigation } from 'react-router';
import Loading from '../Pages/Loading';

const MainLayOuts = () => {
    const  {state} = useNavigation()
    return (<>
    
    <Navbar></Navbar>
    
    <div className='w-11/12 mx-auto h-auto'>
            
            <main className=''>
            { state=='loading'? <Loading></Loading>: <Outlet></Outlet>}    
            </main>
            <footer className=''>
                <Footer></Footer>
            </footer>
            
        </div>
    
    
    </>
       
    );
};

export default MainLayOuts;