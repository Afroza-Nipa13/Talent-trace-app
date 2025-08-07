import React from 'react';
import bannerImg from '../assets/banner1.png'


import { motion } from 'framer-motion';



const Banner = () => {
   
    return (
        <div className='flex flex-col lg:flex-row justify-center lg:space-y-5 bg-base-200 md:h-[500px]'
       
       >
            <div className='my-5 pt-30 flex flex-col justify-center text-center space-y-5'>
            <motion.div
            whileHover={{
                scale: [1, 1.05, 1, 1.05, 1],
                rotate: [0, 2, -2, 2, 0],
                // borderRadius: ["0%", "5%", "10%", "5%", "0%"],
            }}
            transition={{
                duration: 2,
                ease: "easeInOut",
                times: [0, 0.2, 0.5, 0.8, 1],
                repeat: Infinity,
                repeatDelay: 1,
            }}
            
         className='bg-white shadow-2xl pt-3  pl-3'><h2 className='lg:text-7xl text-5xl custom-shadow text-secondary font-bold mb-5'>TalentTrace <br></br> </h2></motion.div>
            <h3 className='text-primary font-bold underline'>FIND THE JOB THAT FITS YOUR LIFE !</h3>
            <p className='text-xl text-center'>Discover endless job opportunities tailored to<br/> your skills. Connect with top companies and let your talent leave a lasting trace.</p>
            </div>
           <img src={bannerImg}/>
   
    

       


            
           
            
        </div>
    );
};

export default Banner;