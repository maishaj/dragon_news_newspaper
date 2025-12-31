import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userImg from "../assets/user.png";
import { AuthContext } from '../provider/AuthProvider';


const Navbar = () => {

    const {user,logout}=use(AuthContext);

    const handleLogout=()=>{
       logout().then(() => {
        alert("You logged out successfully!");
        }).catch((error) => {
        alert(error);
        });
        }

    return (
        <div className='flex justify-between items-center mt-5 w-11/12 mx-auto'>
            <div className=''></div>
            <div className='nav flex gap-5 text-accent'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/career">Career</NavLink>
            </div>
            <div className='login-btn px-10 flex gap-0.5'>
                <img className='w-12 rounded-full bg-white' src={`${user? user.photoURL:userImg}`} alt="" />
                {
                    user?(
                        <button onClick={handleLogout} to="/auth/login" className='btn btn-primary'>Logout</button>
                    ):(
                        <Link to="/auth/login" className='btn btn-primary'>Login</Link>
                    )
                }
            </div>
        </div>
    );
};

export default Navbar;