import React, { use, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { useNavigate } from 'react-router';

const MyProfile = () => {
    

    const {user, setUser,updateUser} =use(AuthContext)
const [success, setSuccess]=useState(false)
const [errorMsg, setErrorMsg] =useState('')
const navigate = useNavigate()
const handleUpdate= e =>{
    e.preventDefault()
    
    setSuccess(false)
    setErrorMsg('')
     const form = e.target;
    const name= form.name.value;
    const photo= form.photo.value;
   
    console.log({name, photo})
   
   
       
        updateUser({
            displayName: name,
            photoURL:photo
        }).then(()=>{
            setSuccess(true)
            setUser({...user, displayName: name,
                photoURL:photo})
             
            
        }).catch((error) => {
            console.log(error)
            setUser(user)
          });
        
       
    
}

if (!user) {
    return <div>Loading...</div>;
}
    console.log(user)
    return (
        <div className='w-11/12 flex justify-between  mx-auto my-10'>
            <div className='card shadow rounded-lg bg-amber-100 px-5 py-4 mx-auto my-5 max-w-sm'>
                <img src={user?.photoURL} alt={user?.displayName} />
                <div className='space-y-4'>
                <p className='text-xl'>Profile name: <span className='text-2xl font-bold text-secondary'> {user.displayName}</span></p>
                <p className='text-xl'>email address: <span className='text-2xl font-bold text-secondary'>{user.email} </span></p>
                </div>
                
           </div>
           <div className='card bg-base-100 w-full mx-auto my-10 max-w-sm shrink-0 shadow-2xl'> 

<div className='card-body'>
<h1 className="text-2xl font-bold">Want to update Your Information?</h1>
   <form  onSubmit={handleUpdate} className="form">
     <label className="label">Name</label>
     <input name='name' type="text" className="input" placeholder="Your name" required/>
     <label className="label">Photo</label>
     <input name='photo' type="text" className="input" placeholder="Your photo URL" required/>
     
     <button type='submit' className="btn btn-secondary w-full my-4">Update Profile</button>
     
   </form>
   { errorMsg && <p className='text-red-600'>{errorMsg}</p>}
   { success && <p className='text-green-600'>User created successfully..</p>}
</div>
 </div>
           
        </div>
    );
};

export default MyProfile;