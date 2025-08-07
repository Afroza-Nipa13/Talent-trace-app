import React from 'react';
import errorImg from '../assets/error.jpg'
import Navbar from '../Components/Navbar';
import { NavLink } from 'react-router';

const Error = () => {
    return (
        <div>
        <Navbar></Navbar>
        <div className="relative flex flex-col-reverse px-4 py-16 mx-auto lg:block lg:flex-col lg:py-32 xl:py-48 md:px-8 sm:max-w-xl md:max-w-full">
            
            <div className="z-10 flex justify-center h-full -mx-4 overflow-hidden lg:pt-24 lg:pb-16 lg:pr-8 xl:pr-0 lg:w-1/2 lg:absolute lg:justify-end lg:bottom-0 lg:left-0 lg:items-center">
              <img
                src={errorImg}
                className="object-cover object-right w-full h-auto lg:w-auto lg:h-full"
                alt=""
              />
            </div>
            <div className="relative flex justify-end max-w-xl mx-auto xl:pr-32 lg:max-w-screen-xl">
              <div className="mb-16 lg:pr-5 lg:max-w-lg lg:mb-0">
                <div className="max-w-xl mb-6">
                  
                  <h2 className="max-w-lg mb-6 font-sans text-6xl font-bold tracking-tight text-gray-900 sm:text-4xl sm:leading-none">
                   Opps !!!
                    <br className="hidden md:block" />
                    Page{' '}
                    <span className="inline-block text-deep-purple-accent-400">
                    Not Found...
                    </span>
                  </h2>
                  <p className="text-base text-gray-700 md:text-lg">
                  The page you’re looking for might have been removed, had its name changed, or is temporarily unavailable.
                  </p>
                </div>
                
                  <div className="flex flex-col md:flex-row">
                    
                  </div>
                  <div className="flex items-center mt-4">
                    <NavLink to='/'
                      type="submit"
                      className="btn btn-wide bg-primary text-white  hover:bg-pink-700 hover:text-white cursor-pointer transition duration-200 rounded-full shadow-md bg-deep-purple-accent-400 hover:bg-deep-purple-accent-700 focus:shadow-outline focus:outline-none"
                    >
                     Back to Home</NavLink>
                    
                    
                   
                  </div>
                
              </div>
            </div>
          </div>
        
            </div>  
            
    );
};

export default Error;