import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo from '../../../assets/but.webp'

const Signup = () => {
    const [fullName, setFullName] = useState("")
    const [userName, setUserName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [phone, setPhone] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [file, setFile] = useState(null)
    const [imageUrl, setimageUrl] = useState(logo)

    const navigate = useNavigate()

    const fileHandler = (e)=>{
      setFile(e.target.files[0])
      setimageUrl(URL.createObjectURL(e.target.files[0]))
    }

    const Loader = () => {
    return (
        <div className="flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gray-300 border-t-red-500 rounded-full animate-spin"></div>
        </div>
    )
    }

    const handleSubmit = async(e)=>{
        e.preventDefault()
        setIsLoading(true)
        if (!userName || !fullName || !email || !password || !phone || !file) {
            toast.error("Please fill all fields!")
            setIsLoading(false)
            return
        }
        try{
          const formData = new FormData()
          formData.append("fullName",fullName)
          formData.append("userName",userName)
          formData.append("email",email)
          formData.append("password",password)
          formData.append("phone",phone)
          formData.append("imageUrl",file)
          const response = await axios.post('http://localhost:3000/api/user/register',formData)
          console.log('successfully signup:',response)
          toast.success('successfully signup')
          setUserName("")
          setFullName("")
          setEmail("")
          setPassword("")
          setPhone("")
          setIsLoading(false)
        navigate('/login')
    }catch(error){
        toast.error("Failed to signup")
        setIsLoading(false)
    }
}

return (
    <div className="relative min-h-screen flex items-center justify-center">

      {/* 🖼️ Background Image */}
      <img
        src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* 🌑 Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* ✨ Signup Card */}
      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl text-white">

        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h2>

        {/* 🧾 Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* image */}
          <div>
            <label className="text-sm">Image</label>
            <input
              type="file"
              onChange={(e)=>{fileHandler(e)}}
              placeholder="Enter your name"
              id="files"
              className="w-full mt-1 hidden px-4 py-2 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-purple-400"
            />
            <img onClick={()=>{document.getElementById("files").click()}} className="h-40 w-full mx-auto border-2 border-black rounded-lg" src={imageUrl} alt="" />
          </div>

          {/* FullName */}
          <div>
            <label className="text-sm">Full Name</label>
            <input
              type="text"
              onChange={(e)=>{setFullName(e.target.value)}}
              placeholder="Enter your name"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* UserName */}
            <div>
            <label className="text-sm">User Name</label>
            <input
              type="text"
              onChange={(e)=>{setUserName(e.target.value)}}
              placeholder="Enter your name"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>
          

          {/* Email */}
          <div>
            <label className="text-sm">Email</label>
            <input
              type="email"
              onChange={(e)=>{setEmail(e.target.value)}}
              placeholder="Enter your email"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm">Password</label>
            <input
              type="password"
              onChange={(e)=>{setPassword(e.target.value)}}
              placeholder="Enter password"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm">Phone</label>
            <input
              type="text"
              onChange={(e)=>{setPhone(e.target.value)}}
              placeholder="Enter phone number"
              className="w-full mt-1 px-4 py-2 rounded-lg bg-white/20 outline-none focus:ring-2 focus:ring-purple-400"
            />
          </div>

          {/* Button */}
          <button type="submit" className="w-full bg-purple-600 flex items-center justify-center gap-2 py-2 rounded-lg font-semibold hover:bg-purple-700 transition">
            {isLoading && <Loader/>}Sign Up
          </button>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-200">
            Already have an account?{" "}
            <span className="text-purple-300 cursor-pointer hover:underline">
              <Link to={'/login'}>Login</Link>
            </span>
          </p>
        </form>
            <ToastContainer/>
      </div>
    </div>
  );
};

export default Signup;