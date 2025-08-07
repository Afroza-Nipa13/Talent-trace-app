import React, { use, useRef, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';


const Login = () => {
const { logInUser,resetPassword,googleSignIn}= use(AuthContext)
const location = useLocation()
const navigate =useNavigate()
const [errorMsg, setErrorMsg]= useState('')
const emailRef =useRef()

  const handleLogIn =(e)=>{
    e.preventDefault();
    setErrorMsg('');
    const form = e.target;
    const email = form.email.value;
    const password =form.password.value;
    // console.log({email,password})
    logInUser(email, password).then(result =>{
        navigate(`${location.state? location.state : "/"}`)
        console.log(result)
    }).catch(error=> {
        console.log(error);
        setErrorMsg(error.message)
        
    })
  } 
  
  

  const handleGoogleLogin=()=>{
    googleSignIn().then(result=>{
        console.log(result)
        navigate(`${location.state? location.state : "/"}`)
    }).catch(error=>{
        setErrorMsg(error.message)
    })
  }


  const handleForgetPassword=()=>{
    // console.log(emailRef.current.value)
    const email = emailRef.current.value;
    resetPassword(email).then(()=>{
        alert('We have sent a new password to your email..')
    }).catch(error=>{
        const errorMessage = error.message;
        setErrorMsg(errorMessage)
    })
  }
    return (
        <>
          
    
    <div className="card bg-base-100 w-full mx-auto mt-30 mb-5 max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
      <h1 className="text-3xl font-bold">Login now!</h1>
        <form onSubmit={handleLogIn} className="form">
          <label className="label">Email</label>
          <input name='email' type="email" className="input" ref={emailRef} placeholder="Email" required/>
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password"required />
          <div onClick={handleForgetPassword}><a className="link link-hover">Forgot password?</a></div>
          <button type='submit' className="btn btn-primary w-full my-4">Login</button>
          <button onClick={handleGoogleLogin}  className="btn btn-outline btn-secondary w-full mb-4"><FcGoogle />  Login With Google</button>
          
          <p>New to our website ? Please <Link to='/register' className='text-red-600 underline'>Register</Link></p>
        </form>
        {
            errorMsg && <p className='text-red-600'>{errorMsg}</p>
        }
      </div>
    </div>
 
        </>
    );
};

export default Login;