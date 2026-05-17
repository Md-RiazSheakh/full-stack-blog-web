import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminLogin = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [hasError, setHasError] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [isDisable, setIsDisable] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async(e)=>{
        try{
        e.preventDefault()
        setIsLoading(true)
        setIsDisable(true)

        if (!email || !password) {
              toast.error("Please fill all fields!")
              setIsLoading(false)
              setIsDisable(false)
              return
            }

        const response = await axios.post('http://localhost:3000/api/admin/login',{
            "email":email,
            "password":password
        },{withCredentials:true})
        console.log("successfully login",response)
        setEmail("")
        setPassword("")
        navigate("/admin")
        toast.success("Admin login successfully")
        setIsLoading(false)
        }catch(error){
          console.error("Error:",error)
          setHasError(true)
          setError(error.message)
          toast.error("Admin Login Failed")
          setIsLoading(false)
          setIsDisable(false)
        }
    }
  return (
    <div className='md:flex justify-around py-32 px-6 md:px-24 items-center w-[100vw] h-[100vh] bg-gradient-to-l from-white via-red-200 to-white'>
      <div className='md:w-[50%]'>
        <h1 className='text-red-500 font-bold text-3xl md:text-5xl leading-normal'>Login to our <br /> blogger writter.</h1>
        <p className='py-4 font-semibold'>login and write new blog with blogger writter.</p>
        <button className='bg-red-500 font-bold px-2 rounded-lg shadow-lg my-6 md:mt-16 py-2'>write your own blog</button>
      </div>
      <div className='md:w-[50%]'>
        <form onSubmit={handleSubmit} className='w-full md:p-6 '>
          <input placeholder='Email' onChange={(e)=>{setEmail(e.target.value)}} className='bg-red-50 p-2 text-sm my-3 shadow-lg rounded-lg h-10 focus:outline-blue-500 w-full' type="email" />
          <input placeholder='Password' onChange={(e)=>{setPassword(e.target.value)}} className='bg-red-50 p-2 text-sm my-3 shadow-lg rounded-lg h-10 focus:outline-blue-500 w-full' type="password" />
        {hasError && <p className='text-center text-red-900'>Error: {error}</p>}
          <button disabled={isDisable} type='submit' className='bg-red-500 font-bold text-white w-full my-3 rounded-lg shadow-lg py-2'>
            {isLoading && <Loader/>}
             SIGN IN</button>
        <p className='text-center py-2 font-semibold'>Don't have an account? <span><Link to={'/admin/signup'} className='text-blue-700'>SignUp</Link></span></p>
        </form>
        <ToastContainer/>
      </div>
    </div>
  )
}

export default AdminLogin
