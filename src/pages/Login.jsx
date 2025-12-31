import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const Login = () => {

    const [error,setError]=useState("");

    const {signIn}=use(AuthContext);

    const location=useLocation();
    const navigate=useNavigate();

    const handleLogin=(e)=>{
       e.preventDefault();
       const form=e.target;
       const email=form.email.value;
       const password=form.password.value;
       signIn(email,password).then((res)=>{
        const user=res.user;
        navigate(`${location.state?location.state:"/"}`)

       })
       .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        setError(errorCode);
       });
    }

    return (
        <div className='flex justify-center items-center min-h-screen'>
           <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h1 className='font-semibold text-2xl text-center'>Login your account</h1>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                    <label className="label">Email</label>
                    <input name='email' type="email" className="input" placeholder="Email" required />

                    <label className="label">Password</label>
                    <input name='password' type="password" className="input" placeholder="Password" required />

                    <div><a className="link link-hover">Forgot password?</a></div>
                    
                    {error && <p className='font-semibold text-red-400'>{error}</p>}

                    <button className="btn btn-neutral mt-4">Login</button>
                    <p className='font-medium text-center pt-5'>Dont’t Have An Account ? <Link className='text-secondary' to="/auth/register">Register</Link></p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Login;