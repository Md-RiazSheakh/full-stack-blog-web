import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminSignUp = () => {
  const [userName, setUserName] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDisable, setIsDisable] = useState(false)

  const navigate = useNavigate()

  const submitHandler = async(e)=>{
    e.preventDefault()
    console.log(fullName,userName,email,password,phone)
    setIsLoading(true)
    setIsDisable(true)

    if (!userName || !fullName || !email || !password || !phone) {
      toast.error("Please fill all fields!")
      setIsLoading(false)
      setIsDisable(false)
      return
    }

    try{
      const response = await axios.post('http://localhost:3000/api/admin/register',{
        "fullName":fullName,
        "userName":userName,
        "email":email,
        "password":password,
        "phone":phone
      })
      console.log('successfully signup:',response)
      toast.success('successfully signup')
      setUserName("")
      setFullName("")
      setEmail("")
      setPassword("")
      setPhone("")
      setIsLoading(false)
      setIsDisable(false)
      navigate('/admin/login')
    }catch(error){
      console.error("Error:",error)
      toast.error("Failed to signup")
      setIsLoading(false)
      setIsDisable(false)
      }
  }

  return (
    <div className='md:flex justify-around px-6 py-12 md:px-24 items-center w-[100vw] h-[100vh] bg-gradient-to-l from-white via-red-200 to-white'>
      <div className='md:w-[50%]'>
        <h1 className='text-red-500 font-bold text-3xl md:text-5xl leading-normal'>Welcome to our <br /> blogger writter.</h1>
        <p className='py-4 font-semibold'>Start your new journey with blogger writter.</p>
        <button className='bg-red-500 font-bold px-2 rounded-lg shadow-lg my-6 md:mt-16 py-2'>write your own blog</button>
      </div>
      <div className='md:w-[50%]'>
        <form onSubmit={submitHandler} className='w-full md:p-6 '>
          <input placeholder='FullName' onChange={(e)=>{setFullName(e.target.value)}} className='bg-red-50 p-2 text-sm my-3 shadow-lg rounded-lg h-10 focus:outline-blue-500 w-full' type="text" />
          <input placeholder='UserName' onChange={(e)=>{setUserName(e.target.value)}} className='bg-red-50 p-2 text-sm my-3 shadow-lg rounded-lg h-10 focus:outline-blue-500 w-full' type="text" />
          <input placeholder='Email' onChange={(e)=>{setEmail(e.target.value)}} className='bg-red-50 p-2 text-sm my-3 shadow-lg rounded-lg h-10 focus:outline-blue-500 w-full' type="email" />
          <input placeholder='Password' onChange={(e)=>{setPassword(e.target.value)}} className='bg-red-50 p-2 text-sm my-3 shadow-lg rounded-lg h-10 focus:outline-blue-500 w-full' type="password" />
          <input placeholder='Phone' onChange={(e)=>{setPhone(e.target.value)}} className='bg-red-50 p-2 text-sm my-3 shadow-lg rounded-lg h-10 focus:outline-blue-500 w-full' type="text" />
          <button disabled={isDisable} type='submit' className='bg-red-500 font-bold text-white w-full my-3 rounded-lg shadow-lg py-2'>{isLoading && <Loader/>} SIGN UP</button>
        <p className='text-center py-2 font-semibold'>Already have an account? <span><Link className='text-blue-700' to={'/admin/login'}>Login</Link></span></p>
        </form>
        <ToastContainer/>
      </div>
    </div>
  )
}

export default AdminSignUp
