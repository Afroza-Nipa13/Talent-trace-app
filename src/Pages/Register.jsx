import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {


const { setUser,createUser,updateUser} =use(AuthContext)
const [success, setSuccess]=useState(false)
const [errorMsg, setErrorMsg] =useState('')
const navigate = useNavigate()
const handleRegister= e =>{
    e.preventDefault()
    setSuccess(false)
    setErrorMsg('')
     const form = e.target;
    const name= form.name.value;
    const photo= form.photo.value;
    const email= form.email.value;
    const password= form.password.value;
    // console.log({name, photo, email, password})
    const passPattern =/^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if(passPattern.test(password)== false){
        setErrorMsg("You password must be more than 6 characters, lowercase letter, uppercase letter")
        return;
    }
    createUser(email, password).then(result=>{
        console.log(result);
        const user =result.user;
        updateUser({
            displayName: name,
            photoURL:photo
        }).then(()=>{
            setSuccess(true)
            setUser({...user, displayName: name,
                photoURL:photo})
            navigate('/')
        }).catch((error) => {
            console.log(error)
            setUser(user)
          });
        
       
    }).catch(error=>{
        console.log(error)
        setErrorMsg(error.message)
    })

}

    return (
        <>
            <div className="card bg-base-100 w-full mx-auto my-10 max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
      <h1 className="text-3xl font-bold">Register Your Account</h1>
        <form onSubmit={handleRegister} className="form">
          <label className="label">Name</label>
          <input name='name' type="text" className="input" placeholder="Your name" required/>
          <label className="label">Photo</label>
          <input name='photo' type="text" className="input" placeholder="Your photo URL" required/>
          <label className="label">Email</label>
          <input name='email' type="email" className="input" placeholder="Email" required/>
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password"required   />
          <button type='submit' className="btn btn-secondary w-full my-4">Register</button>
          <p>Already have an account ? <Link to='/login' className='text-blue-600 underline'>Login</Link></p>
        </form>
        { errorMsg && <p className='text-red-600'>{errorMsg}</p>}
        { success && <p className='text-green-600'>User created successfully..</p>}
      </div>
    </div>
        </>
    );
};

export default Register;