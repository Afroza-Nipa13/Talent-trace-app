import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import logo from '../assets/Talent Trace logo.png'




const Navbar = () => {
  const { user,SignOutUser }= use(AuthContext);
  
  const links = 
  <>
  <li><NavLink to='/'>Home</NavLink></li>
  <li><NavLink to='/job-categories'>Our Categories</NavLink></li>
  
  {
    user && <>
    
    <li><NavLink to='/my-profile'>My-Profile</NavLink></li>
    
    </>
  }
  
  </>
 

  const handleSignOut =()=>{
    SignOutUser().then(()=>{
      alert('User sign out successfully')
    }).catch(error=>{
      console.log(error)
    });
    
  }
    return (
        <div className="navbar overflow-visible bg-white opacity-85 shadow-sm fixed top-0 left-0 z-50">
  <div className="navbar-start relative">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow">
         {links}
         {user ? <li className='ml-2' onClick={handleSignOut}
         >LogOut</li>
        : <>
        <Link to='/login' className="ml-2 ">Login</Link>
        <Link to='/register' className="ml-2 ">Register</Link>
        </>}
         
      </ul>
    </div>
   <Link><img src={logo} alt="" className='w-40'/> </Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      
      {links}
      </ul>
  </div>
  <div className="navbar-end gap-2">
   { user?
   <>
  <NavLink to='/my-profile' className='flex justify-center gap-2 '>
   <img src={user.photoURL} className='w-10 rounded-full border border-amber-400'  data-reference='no-reference' alt="" />
   <span className='text-xl text-red-600 underline btn bg-amber-100'>{user.displayName}</span>
   </NavLink>
   <a onClick={handleSignOut}  className="btn btn-primary hidden md:block pt-2">LogOut</a>
      
  </> 
   
   : 
   <>  
   <Link to='/login' className="btn btn-primary">Login</Link>
    <Link to='/register' className="btn btn-secondary">Register</Link> </>}
  </div>
</div>
    );
};

export default Navbar;