import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';

const Register = () => {

    const [nameError,setNameError]=useState("");

    const navigate=useNavigate();

    const {createUser,setUser, updateUser}=use(AuthContext);

    const handleRegister=(e)=>{
       e.preventDefault();
       const form=e.target;
       const name=form.name.value;

       if(name.length<5) 
       {
        setNameError("Name should be more than 5 character!");
        return;
       }
       else
       {
        setNameError("");
       }

       const photo=form.photo.value;
       const email=form.email.value;
       const password=form.password.value;
       
       createUser(email,password)
       .then((res)=>{
        const user=res.user;
        updateUser({displayName:name, photoURL:photo}).then(()=>{
             setUser({...user, displayName:name, photoURL:photo});
             navigate("/");
        })
        .catch((error)=>{
           alert(error);
           setUser(user);
        })
       })
       .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorMessage);
        })

    }

    return (
        <div className='flex justify-center items-center min-h-screen w-11/12 mx-auto'>
           <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h1 className='font-semibold text-2xl text-center'>Register your account</h1>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input name='name' type="text" className="input" placeholder="Name" required />

                        { nameError && <p className='font-semibold text-red-400'>{nameError}</p>}

                        <label className="label">Photo URL</label>
                        <input name='photo' type="text" className="input" placeholder="Photo url" required />

                        <label className="label">Email</label>
                        <input name='email' type="email" className="input" placeholder="Email" required />

                        <label className="label">Password</label>
                        <input name='password' type="password" className="input" placeholder="Password" required />

                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        <p className='font-medium text-center pt-5'>Already Have An Account ? <Link className='text-secondary' to="/auth/login">Login</Link></p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Register;