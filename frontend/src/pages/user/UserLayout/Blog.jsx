import React, { useEffect, useState } from 'react'
import banner from '../../../assets/blog banner.PNG'
import but from '../../../assets/but.webp'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Blog = () => {
  const [blogData, setBlogData] = useState([])
  const [categoryData, setCategoryData] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("All")

  const navigate = useNavigate()

  async function getBlogData() {
    const response = await axios.get("http://localhost:3000/api/get-blog")
    setBlogData(response.data.blog)
    console.log(response.data.blog)
  }
  
  async function getCategoryData() {
    const response = await axios.get("http://localhost:3000/api/get-category")
    setCategoryData(response.data.category)
    console.log(response.data.blog)
  }

  useEffect(()=>{
    getBlogData()
    getCategoryData()
  },[])

  const filteredBlogs =
  selectedCategory === "All"
    ? blogData
    : blogData.filter(
        (blog) =>
          blog.category?.category === selectedCategory // ✅ FIX
      )
  
  return (
    <div className='bg-gray-50'>
      <div>
        <img className='w-full' src={banner} alt="" />
      </div>
      
          <div className='p-6 pt-0'>
        <div className="flex justify-center gap-4 pt-8 flex-wrap">
          <button
  onClick={() => setSelectedCategory("All")}
  className={`px-5 py-2 shadow rounded-full 
    ${selectedCategory === "All" ? "bg-purple-600 text-white" : "bg-white"}`}
>
  All
</button>
        {categoryData.map((cat, i) => (
        <button
          key={i}
          onClick={() => setSelectedCategory(cat.category)} // ✅ FIX
          className={`px-5 py-2 shadow rounded-full transition 
            ${selectedCategory === cat.category 
              ? "bg-purple-600 text-white" 
              : "bg-white hover:bg-purple-600 hover:text-white"}`}
        >
          {cat.category}
        </button>
      ))}
      </div>
      
        <h2 className='text-2xl font-bold my-6'>Blogs</h2>
        <div className='flex overflow-scroll justify-center w-full flex-wrap pb-3 gap-4'>
          {filteredBlogs.map((data)=><div key={data._id} className='border-2 cursor-pointer bg-white overflow-hidden max-h-[50vh] max-w-64 rounded-xl'>
              <div className='h-52 w-64'>
              <img className='w-full rounded-t-lg h-full' src={data.imageUrl} alt="" />
              </div>
              <div className='p-4 pt-6 min-h-44'>
                <p className='text-blue-600 text-sm'>{data.category.category}</p>
              <p className='text-lg my-3 font-semibold'>{data.description.slice(0,30)+"..."}</p>
              <button onClick={()=>{navigate("/blog/"+data._id)}} className='border p-1 px-5 rounded-lg border-blue-500 hover:bg-blue-200 text-sm text-blue-500'>View</button>
              </div>
          </div>)}
          </div>
      </div>
    </div>
  )
}

export default Blog
