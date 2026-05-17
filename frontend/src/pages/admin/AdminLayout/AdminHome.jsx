import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AdminHome = () => {
  const [countCategory, setCountCategory] = useState('')
  const [countBlog, setCountBlog] = useState('')
  const [countComment, setCountComment] = useState('')
  const [getCategoryLatest, setGetCategoryLatest] = useState([])
  const [getBlogLatest, setGetBlogLatest] = useState([])

  const navigate = useNavigate()

  // count category
  async function fetchCategoryCount() {
    const response = await axios.get('http://localhost:3000/api/get-category-count')
    setCountCategory(response.data.count)
  }

  // count blog
  async function fetchBlogCount() {
    const response = await axios.get("http://localhost:3000/api/get-blog-count")
    setCountBlog(response.data.count)
  }

  // count comment
  async function fetchCommentCount() {
    const response = await axios.get("http://localhost:3000/api/comment-count")
    setCountComment(response.data.count)
  }

  // get latest categories
  async function getLatestCategory() {
    const response = await axios.get("http://localhost:3000/api/get-category-latest")
    setGetCategoryLatest(response.data.latest)
  }

  // get latest blog
  async function getLatestBlog() {
    const response = await axios.get("http://localhost:3000/api/get-blog-latest")
    setGetBlogLatest(response.data.latest)
  }

  useEffect(()=>{
    fetchCategoryCount()
    fetchBlogCount()
    fetchCommentCount()
    getLatestCategory()
    getLatestBlog()
  },[])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Category upload</h3>
          <p className="mt-3 text-3xl font-bold text-indigo-600">{countCategory}</p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Blog Post</h3>
          <p className="mt-3 text-3xl font-bold text-indigo-600">{countBlog}</p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-700">Comments</h3>
          <p className="mt-3 text-3xl font-bold text-indigo-600">{countComment}</p>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800">Upload Categories</h2>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {getCategoryLatest.map((data)=><div key={data._id} className="h-60 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center">
            <img onClick={()=>{navigate("/admin/category-list")}} className='h-full cursor-pointer w-full rounded-lg' src={data.imageUrl} alt="" />
          </div>)}
        </div>
      </div>
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800">Upload Blogs</h2>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {getBlogLatest.map((data)=><div key={data._id} className="h-60 rounded-lg border border-dashed border-gray-300 bg-gray-50 flex items-center justify-center">
            <img onClick={()=>{navigate("/admin/blog-list")}} className='h-full cursor-pointer w-full rounded-lg' src={data.imageUrl} alt="" />
          </div>)}
        </div>
      </div>
    </div>
  )
}

export default AdminHome
