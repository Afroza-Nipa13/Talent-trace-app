import Button from 'daisyui/components/button';
import React, { useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { useParams } from 'react-router';

// {
//     "id": "11",
//     "name": "FoodieTech",
//     "logo": "data:image/png;base64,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",
//     "location": "Miami, FL",
//     "website": "https://www.foodietech.com",
//     "industry": "Food Delivery Technology",
//     "jobs": [
//       {
//         "id": "job-014",
//         "title": "Mobile App Developer",
//         "bannerImage": "https://example.com/banners/mobile-developer.png",
//         "location": "Miami, FL",
//         "salary": "$85,000 - $105,000",
//         "jobType": "Full-time",
//         "description": "Develop and maintain our food delivery mobile app.",
//         "requirements": [
//           "Experience with React Native or Flutter",
//           "Strong knowledge of mobile UX/UI",
//           "APIs and mobile data handling",
//           "Version control using Git"
//         ]
//       }
//     ]
const JobDetails = () => {
const {id} = useParams()
const data = useLoaderData()
const [categoryJob, setCategoryJobs]= useState({})
// console.log(id,data)
useEffect(()=>{
    const filteredJob =data.find(job=>job.id == id)
    console.log(filteredJob)
     setCategoryJobs(filteredJob)
},[id,data])
return (
    <div className='w-11/12 mx-auto my-10'>
      <div className="card bg-base-100 w-full shadow-sm">
        <figure className="px-10 pt-10">
          <img
            src={categoryJob?.logo}
            alt={categoryJob?.name}
            className="w-35 h-35 object-fit"
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{categoryJob?.name}</h2>
          <p><strong>Location:</strong> {categoryJob?.location}</p>
          <p><strong>Industry:</strong> {categoryJob?.industry}</p>
          <p><a className="text-blue-500" href={categoryJob?.website} target="_blank" rel="noreferrer">{categoryJob?.website}</a></p>
          <hr className="my-4 w-full text-base-300" />
          <h3 className="text-xl font-semibold mb-4">Available Jobs</h3>
          <div className='grid grid-cols-1 gap-5 w-full'>
            {
              categoryJob.jobs?.map(job => (
                <div key={job.id} className='card bg-gray-100 p-5 rounded shadow-md text-left'>
                  <h4 className="text-lg font-bold">{job.title}</h4>
                  
                  <p><strong>Salary:</strong> {job.salary}</p>
                  <p><strong>Type:</strong> {job.jobType}</p>
                  
                  

                  <button className="btn btn-secondary" onClick={()=>document.getElementById('my_modal_4').showModal()}>View Details</button>
                  {/* You can open the modal using document.getElementById('ID').showModal() method */}

<dialog id="my_modal_4" className="modal">
  <div className="modal-box w-11/12 max-w-5xl">
                  
                 <div className='flex flex-col md:flex-row justify-between gap-4'>
                 <div>
                  <img src={job.bannerImage} alt={job.title} />
                  </div>
                  <div>
                  <h4 className="text-lg font-bold">{job.title}</h4>
                  <p><strong>Location:</strong> {job.location}</p>
                  <p><strong>Salary:</strong> {job.salary}</p>
                  <p><strong>Type:</strong> {job.jobType}</p>
                  <p className="mt-2">{job.description}</p>
                  <ul className="list-disc ml-5 mt-2">
                    {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
                  </ul>
                  </div>
                 </div>
                  
    <div className="modal-action">
      <form method="dialog" className='flex justify-between gap-2'>
        {/* if there is a button, it will close the modal */}
        <button className="btn">Close</button>
        <Link to={categoryJob?.website} target='_blank' className='btn btn-secondary'>Apply Now</Link>
      </form>
    </div>
  </div>
</dialog>
                </div>
                
              ))
            }
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default JobDetails;