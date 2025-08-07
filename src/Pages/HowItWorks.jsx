import React from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';

const HowItWorks = () => {
    return (
        <>
        <div className='my-8'>
        <h2 className='text-5xl text-center text-secondary underline'>How It Works</h2>
        <div>
            
        <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
  <div className="grid gap-6 row-gap-10 lg:grid-cols-2">
    <div className="lg:py-6 lg:pr-16">
      <div className="flex">
        <div className="flex flex-col items-center mr-4">
          <div>
            <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-green-300">
              <svg
                className="w-4 text-gray-600"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <line
                  fill="none"
                  strokeMiterlimit="10"
                  x1="12"
                  y1="2"
                  x2="12"
                  y2="22"
                />
                <polyline
                  fill="none"
                  strokeMiterlimit="10"
                  points="19,15 12,22 5,15"
                />
              </svg>
            </div>
          </div>
          <div className="w-px h-full bg-gray-300" />
        </div>
        <div className="pt-1 pb-8">
          <p className="mb-2 text-lg text-primary font-bold">Step 1 : Browse Companies</p>
          <p className="text-gray-700">
          Explore the list of various companies on our platform and open the profile of your preferred one.
          </p>
        </div>
      </div>
      <div className="flex">
        <div className="flex flex-col items-center mr-4">
          <div>
            <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-amber-400">
              <svg
                className="w-4 text-gray-600"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <line
                  fill="none"
                  strokeMiterlimit="10"
                  x1="12"
                  y1="2"
                  x2="12"
                  y2="22"
                />
                <polyline
                  fill="none"
                  strokeMiterlimit="10"
                  points="19,15 12,22 5,15"
                />
              </svg>
            </div>
          </div>
          <div className="w-px h-full bg-gray-300" />
        </div>
        <div className="pt-1 pb-8">
          <p className="mb-2 text-lg text-primary font-bold">Step 2 : Explore Job Listings</p>
          <p className="text-gray-700">
          Visit each company's detail page to view their current job listings — you can choose based on job type, salary, and more.
          </p>
        </div>
      </div>
      <div className="flex">
        <div className="flex flex-col items-center mr-4">
          <div>
            <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-blue-300">
              <svg
                className="w-4 text-gray-600"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <line
                  fill="none"
                  strokeMiterlimit="10"
                  x1="12"
                  y1="2"
                  x2="12"
                  y2="22"
                />
                <polyline
                  fill="none"
                  strokeMiterlimit="10"
                  points="19,15 12,22 5,15"
                />
              </svg>
            </div>
          </div>
          <div className="w-px h-full bg-gray-300" />
        </div>
        <div className="pt-1 pb-8">
          <p className="mb-2 text-lg text-primary font-bold">Step 3 : View Job Details</p>
          <p className="text-gray-700">
          Click the “Details” button next to each job to learn more about it, including job type, schedule, salary, and more.
          </p>
        </div>
      </div>
      <div className="flex">
        <div className="flex flex-col items-center mr-4">
          <div>
            <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-red-300">
              <svg
                className="w-4 text-gray-600"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <line
                  fill="none"
                  strokeMiterlimit="10"
                  x1="12"
                  y1="2"
                  x2="12"
                  y2="22"
                />
                <polyline
                  fill="none"
                  strokeMiterlimit="10"
                  points="19,15 12,22 5,15"
                />
              </svg>
            </div>
          </div>
          <div className="w-px h-full bg-gray-300" />
        </div>
        <div className="pt-1 pb-8">
          <p className="mb-2 text-lg text-primary font-bold">Step 4 : Apply Easily</p>
          <p className="text-gray-700">
          If you’re interested, click the “Apply” button — you’ll be taken directly to the company’s website to complete your application.
          </p>
        </div>
      </div>
      <div className="flex">
        <div className="flex flex-col items-center mr-4">
          <div>
            <div className="flex items-center justify-center w-10 h-10 border rounded-full bg-yellow-300">
              <svg
                className="w-6 text-gray-600"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <polyline
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit="10"
                  points="6,12 10,16 18,8"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="pt-1">
          <p className="mb-2 text-lg text-primary font-bold">Success</p>
          <p className="text-gray-700" />
        </div>
      </div>
    </div>
    <div className="relative">
      <motion.img
       initial={{x: 300, opacity: 0}} 
       animate={{ x: 0, opacity: 1 }}
      transition={{
        duration: 0.5,              
        ease: "easeInOut",
      }}
        className="inset-0 object-cover object-bottom rounded shadow-lg h-96 lg:absolute lg:h-full"
        src="https://img.freepik.com/free-vector/coworkers-planning-making-objective_1262-19766.jpg?ga=GA1.1.350945533.1746408520&semt=ais_hybrid&w=740"
        alt=""
      />
    </div>
  </div>
</div>
        </div>
        
    </div>
    <div className='text-center my-20 '>
    <p className='text-lg font-medium text-gray-600 text-center'>Browse hundreds of current job openings across top industries </p>
    
    <div className="px-4 py-5 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-10">

<div className="grid grid-cols-1 gap-8 row-gap-8 md:grid-cols-2 lg:grid-cols-4">

<div className="pt-20 pb-10 pr-20 pl-5 text-center rounded-xl bg-white shadow">
    <div 
    
    
    
    className='flex justify-center mb-3'>
    <img src='https://img.icons8.com/?size=80&id=108652&format=png' alt="" className='mr-15 w-15 h-15 text-center flex justify-center' />
    </div>
  <h6 className="text-4xl font-bold lg:text-5xl xl:text-7xl"><CountUp end={599} duration={10} />+</h6>
  <p className="text-lg font-bold tracking-widest text-gray-500 uppercase text-shadow lg:text-base">
  Job Opportunities
  </p>
</div>
<div className="pt-20 pb-10 pr-20 pl-5 text-center rounded-xl bg-white shadow">
    <div className='flex justify-center mb-3'>
    <img src='https://img.icons8.com/?size=80&id=108652&format=png' alt="" className='mr-15 w-15 h-15 text-center flex justify-center'  />
    </div>
  <h6 className="text-4xl font-bold lg:text-5xl xl:text-7xl"><CountUp end={476} duration={10} />+</h6>
  <p className="text-lg font-bold tracking-widest text-gray-500 uppercase text-shadow lg:text-base">
  Candidate Pipeline
  </p>
</div>
<div className="pt-20 pb-10 pr-20 pl-5 text-center rounded-xl bg-white shadow">
    <div className='flex justify-center mb-3'>
    <img src='https://img.icons8.com/?size=80&id=108652&format=png' alt="" className='mr-15 w-15 h-15 text-center flex justify-center'  />
    </div>
  <h6 className="text-4xl font-bold lg:text-5xl xl:text-7xl"><CountUp end={1900} duration={10} />+</h6>
  <p className="text-lg font-bold tracking-widest text-gray-500 uppercase text-shadow lg:text-base">
  Employer Connections
  </p>
</div>
<div className="pt-20 pb-10 pr-20 pl-5 text-center rounded-xl bg-white shadow">
    <div className='flex justify-center mb-3'>
    <img src='https://img.icons8.com/?size=80&id=108652&format=png' alt="" className='mr-15 w-15 h-15 text-center flex justify-center'  />
    </div>
  <h6 className="text-4xl font-bold lg:text-5xl xl:text-7xl"><CountUp end={300} duration={10} />+</h6>
  <p className="text-lg font-bold tracking-widest text-gray-500 uppercase text-shadow lg:text-base">
  Standard Roles
  </p>
</div>



</div>
</div>
    
    </div> 
        </>
    );
};

export default HowItWorks;