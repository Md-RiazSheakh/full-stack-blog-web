import React, { useEffect, useState } from 'react'
import logo from '../../../assets/but.webp'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminUpdateBlog = () => {
  const [imageUrl, setImageUrl] = useState(logo)
  const [file, setFile] = useState(null)
  const [getCategory, setGetCategory] = useState([])
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDisable, setIsDisable] = useState(false)
  
  const navigate = useNavigate()
  const params = useParams()

  // create image file & show image
  const fileHandler = (e)=>{
    setFile(e.target.files[0])
    setImageUrl(URL.createObjectURL(e.target.files[0]))
  }
  
  // get category data
  async function getCategoryData() {
    const response = await axios.get("http://localhost:3000/api/get-category")
    setGetCategory(response.data.category)
  }

  // get blog data by Id
  async function getBlogDataById() {
    const response = await axios.get("http://localhost:3000/api/get-blog/"+params.id)
    const blog = response.data.blog
    setTitle(blog.title)
    setCategory(blog.category)
    setDescription(blog.description)
    setImageUrl(blog.imageUrl)
  }

  useEffect(()=>{
    getCategoryData()
    getBlogDataById()
  },[])

  // handle form 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true)
    setIsDisable(true)

    if (!title || !description || !category || !file) {
      toast.error("Please fill all fields!")
      setIsLoading(false)
      setIsLoading(false)
      setIsDisable(false)
      return
    }

  try {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("imageUrl", file); // ✅ fixed

    const response = await axios.put(
      "http://localhost:3000/api/update-blog/"+params.id,
      formData,
      { withCredentials: true }
    );

    setTitle("")
    setDescription("")
    setCategory("")
    setImageUrl(logo)

    toast.success("Blog Added Successfully!")
    navigate("/admin/blog-list");
    setIsLoading(false)
    setIsDisable(false)
  } catch (error) {
    toast.error("Failed To Add Blog!")
    setIsLoading(false)
  }
};

// loader create
const Loader = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-gray-300 border-t-red-500 rounded-full animate-spin"></div>
    </div>
  )
}

  return (
    <div className="max-h-screen">
      <div className="mx-auto w-full max-w-3xl rounded-2xl border border-gray-300 bg-white p-6 shadow-sm">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">Update Blog</h1>

        <div className="space-y-5">
          <form onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              placeholder="Blog title"
              value={title}
              onChange={(e)=>{setTitle(e.target.value)}}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mt-2 block text-sm font-medium text-gray-700">Category</label>
            <select className='border w-[30%] rounded-lg p-1 mt-2' name="category" onChange={(e)=>{setCategory(e.target.value)}} value={category} id="category">
              <option value="">Select Category</option>
              {getCategory.map((data)=>(
                <option key={data._id} value={data._id}>
                {data.category}
                </option>))}
            </select>
          </div>

          <div>
            <label className="my-2 block text-sm font-medium text-gray-700">Description</label>
            <textarea
              type="text"
              placeholder="Enter your description"
              onChange={(e)=>{setDescription(e.target.value)}}
              value={description}
              rows={9}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>


          <div>
            <label className="mb-3 block text-sm font-medium text-gray-700">Image Upload</label>
            <input type="file" onChange={(e)=>{fileHandler(e)}} className='hidden' id='fileId'/>
            <div className="flex h-48 items-center justify-center rounded-2xl border-2 border-dashed border-gray-400 bg-gray-50 text-center">
              <div>
                <img onClick={()=>{document.getElementById("fileId").click()}} className='h-44 rounded-lg w-[100vw]' src={imageUrl} alt="" />
              </div>
            </div>
          </div>

          <button type='submit' disabled={isDisable} className="w-full my-4 rounded-xl flex justify-center items-center gap-4 bg-blue-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-blue-700">
          {isLoading && <Loader/>}
            Update Blog
          </button>
        <ToastContainer/>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminUpdateBlog
