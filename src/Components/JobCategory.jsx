import React, { Suspense } from 'react';
import Companies from '../Pages/Companies';
import Loading from '../Pages/Loading';
import { Link } from 'react-router';
import { motion } from 'framer-motion';




const JobCategory = () => {

  return (
    <div className='my-8'>
            <h2 className='text-5xl text-secondary text-center underline '>Our Available Categories</h2>
            <div className='mt-10'>
              <Suspense fallback={<Loading></Loading>}>
              <Companies></Companies>
                </Suspense> 
           
            </div>
            
            <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
      <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
        <div>
          <h2 className="inline-block px-3 py-px mb-4 text-5xl underline text-secondary font-semibold tracking-wider  uppercase rounded-full bg-teal-accent-400">
          Find Your Dream Career
          </h2>
        </div>
        
        <p className="text-base text-gray-700 md:text-lg">
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque rem aperiam, eaque ipsa quae.
        </p>
      </div>
      <div className="grid max-w-screen-lg gap-8 lg:grid-cols-2 sm:mx-auto">
        <div className="grid grid-cols-2 gap-5">
          <motion.img
                 initial={{y: -300, opacity: 0}} 
                 animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 1,              
                  ease: "easeInOut",}}
            className="object-cover w-full h-56 col-span-2 rounded shadow-lg"
            src="https://media.istockphoto.com/id/2180757503/photo/colleagues-gather-for-a-standing-meeting-near-a-glass-office-window.jpg?s=612x612&w=0&k=20&c=cv9Qwltu6jqvrE5-1G89xzvLu4aujAx6qcptXrbLqLE="
            alt=""
          />
          <motion.img
                 initial={{x: 300, opacity: 0}} 
                 animate={{ x: 0, opacity: 1 }}
                transition={{
                  duration: 1,              
                  ease: "easeInOut",}}
            className="object-cover w-full h-48 rounded shadow-lg"
            src="https://media.istockphoto.com/id/1187179171/photo/futuristic-office.webp?a=1&b=1&s=612x612&w=0&k=20&c=JomPgHrPNRt7TLkA9rQt1DiwQ3j8yq8F3SttK4KWVBE="
            alt=""
          />
          <motion.img
                 initial={{x: -300, opacity: 0}} 
                 animate={{ x: 0, opacity: 1 }}
                transition={{
                  duration: 1,              
                  ease: "easeInOut",}}
            className="object-cover w-full h-48 rounded shadow-lg"
            src="https://images.unsplash.com/photo-1658788284980-a1c4dc00a091?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGFyayUyMGJsdWUlMjBzbWlsaW5nJTIwb2ZmaWNlJTIwcGhvdG98ZW58MHx8MHx8fDA%3D"
            alt=""
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="pb-4 mb-4 border-b">
            <h6 className="mb-2 font-semibold leading-5">
              Sit error voluptatem accusantium
            </h6>
            <p className="text-sm text-gray-900">
            Our job placement platform connects talented professionals with top employers, offering a seamless way to discover opportunities, apply for roles, and advance your career. With thousands of listings across industries, expert resume tools, and personalized recommendations, we help job seekers and recruiters achieve their goals faster. Start your journey today!
            </p>
          </div>
          

          <motion.button
  className="btn btn-primary rounded-full"
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
><Link to='/'>
Explore
</Link>
 
</motion.button>
          </div>
        </div>
      </div>
    </div>
            
  )
};

export default JobCategory;