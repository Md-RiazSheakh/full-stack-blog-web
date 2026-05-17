import React, { useEffect, useState } from 'react'
import banner from '../../../assets/banner.PNG'
import but from '../../../assets/but.webp'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'

const Home = () => {
  const [blogData, setBlogData] = useState([])
  const [categoryData, setCategoryData] = useState([])
  const [subscribe, setSubscribe] = useState("")

  const navigate = useNavigate()

  async function getBlogData() {
    const response = await axios.get("http://localhost:3000/api/get-blog")
    setBlogData(response.data.blog)
  }

  async function getCategoryData() {
    const response = await axios.get("http://localhost:3000/api/get-category")
    setCategoryData(response.data.category)
  }

  useEffect(()=>{
    getBlogData()
    getCategoryData()
  },[])

  const handleFormSubmit = (e)=>{
    const save = localStorage.setItem("subscribe",subscribe)
    if(save){
      toast.success("email saved!")
    }
  }

  return (
    <div className='bg-gray-50'>
        {/* banner home page */}
      <div>
        <img className='w-full' src={banner} alt="" />
      </div>

        {/* blogs */}
        <div className='p-6 pt-0'>
        <h2 className='text-2xl text-center font-bold my-6 mt-9'>Featured Blog</h2>
        <div className='flex overflow-scroll justify-center w-full pb-3 gap-4'>
        {blogData.slice(-4).map((data)=><div key={data._id} onClick={()=>{navigate("/blog")}} className='border-2 cursor-pointer bg-white overflow-hidden max-h-[50vh] max-w-64 rounded-xl'>
            <div className='h-52 w-64'>
            <img className='w-full rounded-t-lg h-full' src={data.imageUrl} alt="" />
            </div>
            <div className='p-4 pt-6'>
              <p className='text-lg font-bold'>{data.title}</p>
            </div>
        </div>)}
        </div>
      </div>

      {/* categories   */}
      <div className='p-6 pt-0'>
        <h2 className='text-2xl font-bold my-6 text-center'>Categories</h2>
        <div className='flex py-2 overflow-scroll justify-center w-full gap-4'>
        {categoryData.slice(-4).map((data)=><div key={data._id} onClick={()=>{navigate('/category')}} className='border-2 cursor-pointer w-[13vw] bg-gray-200 hover:shadow-md rounded-xl'>
            <div className='p-4'>
            <p className='text-lg font-semibold text-center'>{data.category}</p>
            </div>
        </div>)}
        </div>
      </div>


          {/* trending */}
          <div className='bg-gray-100 flex justify-center items-center flex-col h-72'>
            <h2 className='text-3xl font-bold my-6 text-center'>Tranding Now</h2>
            <div className='flex py-2 overflow-scroll justify-evenly w-full gap-4'>
        {blogData.slice(-3).map((data)=><div key={data._id} className='border-2 w-72 cursor-pointer bg-white hover:shadow-md rounded-xl'>
            <div className='p-4'>
            <p className='text-lg font-semibold'>{data.title}</p>
            </div>
        </div>)}
        </div>
          </div>

      {/* baaner second */}
      <div className="relative mx-6 my-12 rounded-3xl overflow-hidden">

        {/* 🖼️ Background Image */}
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* 🌑 Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* ✨ Content */}
        <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center px-8 py-16 text-white">

          {/* 📝 Text */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Collaborate With Me
            </h1>

            <p className="mb-4 text-gray-200">
              Partner with Md Riyaz to promote your brand through engaging blogs 
              and modern digital content.
            </p>

            <p className="mb-6 text-sm text-gray-300">
              Reach thousands of readers and grow your business with creative 
              storytelling and targeted audience engagement.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
                Get In Touch
              </button>

              <button className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-purple-600 transition">
                View Media Kit
              </button>
            </div>
          </div>

          {/* 🖼️ Optional Right Image (can remove if you want clean look) */}
          <div className="hidden md:block">
            <img
              src="https://media.istockphoto.com/id/1136998992/photo/the-monthly-management-meeting-has-begun.jpg?s=1024x1024&w=is&k=20&c=wPWQJVNH7uPdZzBVRcNoKkJMvClTblkGK5P85Lch1u8="
              alt="sponsor"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>

          {/* 👨‍💻 About Content */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        {/* 🖼️ Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1758520144429-74037f3e6492?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="about"
            className="rounded-2xl shadow-xl"
          />
        </div>

        {/* 📝 Text */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            About Me
          </h2>
          <p className="text-gray-600 mb-4">
           I'm Md Riyaz, a passionate developer sharing modern web knowledge, blogs, and creative ideas.
          </p>
          
          <Link to={"/about"}><button className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition">
            Read More
          </button></Link>
        </div>
      </div>

          {/* emailing */}
          <div className='bg-zinc-600 text-white flex flex-col justify-center items-center p-12'>
            <h2 className='text-2xl font-bold'>Subscribe to Newsletter</h2>
            <p className='my-4'>Get latest blogs directly in your inbox</p>
            <form onSubmit={handleFormSubmit} className='flex gap-3 mt-2'>
              <input onChange={(e)=>{setSubscribe(e.target.value)}} className='bg-transparent border rounded-lg px-4 p-2 text-white outline-none' type="text" placeholder='Enter your email' />
              <button type='submit' className='bg-white py-2 px-6 text-purple-700 rounded-md'>Subscribe</button>
            </form>
            <ToastContainer/>
          </div>

    </div>
  )
}

export default Home
