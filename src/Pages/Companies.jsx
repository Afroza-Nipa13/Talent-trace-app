import React, { use } from 'react';
import { NavLink } from 'react-router';
import { motion } from 'framer-motion';

const jobsPromise =fetch('/jobs.json').then(res=>res.json())
const Companies = () => {
const companies = use(jobsPromise)
// console.log(companies)
    return (
        <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-5'>
            
            
            {
                companies.map(company =><NavLink  
                    to={`/job-details/${company.id}`}
                    key={company.id}
                    className='p-5 rounded-lg bg-white shadow hover:bg-blue-100 cursor-pointer flex justify-center  place-items-center'>
                    <motion.div
                    src="your-image-url.jpg"
                    alt="Shaking Image"
                    className=""
                    whileHover={{
                       
                      scale:2,              
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 200,
                      damping: 10}}>
                        <div>
                        <img className='w-20' src={company.logo}/>
                        </div>

                    
                
                    

                </motion.div></NavLink>)
            }
           </div> 
       
    );
};

export default Companies;