import React, { useEffect, useState } from 'react'
import logo from '../../../assets/but.webp'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminUpdateCategory = () => {
  const [imageUrl, setImageUrl] = useState(logo)
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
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
    const response = await axios.get("http://localhost:3000/api/get-category/"+params.id)
    const category = response.data.category
    setCategory(category.category)
    setTitle(category.title)
    setImageUrl(category.imageUrl)
  }

  useEffect(()=>{
    getCategoryData()
  },[])

  // handle form 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true)
    setIsDisable(true)

    if(!title || !category || !file){
      toast.error("Please fill all fields!")
      console.log("all field")
      setIsLoading(false)
      setIsDisable(false)
      return
    }

  try {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("category", category);
    formData.append("imageUrl", file); // ✅ fixed

    const response = await axios.put(
      "http://localhost:3000/api/update-category/"+params.id,
      formData,
      { withCredentials: true }
    );

    setTitle("")
    setCategory("")
    setImageUrl(logo)

    navigate("/admin/category-list");
    setIsLoading(false)
    setIsDisable(false)
    toast.success("Category Update Successfully!")
    console.log('working')
  } catch (error) {
    toast.error("Failed To Update Category!")
    console.error(error);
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

          {/* <div>
            <label className="mt-2 block text-sm font-medium text-gray-700">Category</label>
            <select className='border w-[30%] rounded-lg p-1 mt-2' name="category" onChange={(e)=>{setCategory(e.target.value)}} value={category} id="category">
              <option value="">Select Category</option>
              {getCategory.map((data)=>(
                <option key={data._id} value={data._id}>
                {data.category}
                </option>))}
            </select>
          </div> */}

            <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Category</label>
            <input
              type="text"
              placeholder="Enter category name"
              value={category}
              onChange={(e)=>{setCategory(e.target.value)}}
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
            Update Category
          </button>
          <ToastContainer/>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AdminUpdateCategory
