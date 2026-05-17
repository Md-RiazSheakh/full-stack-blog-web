import React, { useState } from 'react'
import logo from '../../../assets/but.webp'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddCategory = () => {
  const [imageUrl, setImageUrl] = useState(logo)
  const [file, setFile] = useState(null)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isDisable, setIsDisable] = useState(false)

  const navigate = useNavigate()
  
  const fileHandler = (e)=>{
    setFile(e.target.files[0])
    setImageUrl(URL.createObjectURL(e.target.files[0]))
  }
  
  const submitHandler = async(e)=>{
    e.preventDefault()
    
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
      const formData = new FormData()
      formData.append("title", title)
      formData.append("category", category)
      formData.append("imageUrl", file)
      
      const response = await axios.post(`http://localhost:3000/api/create-category/`, formData,{withCredentials:true})
      console.log("Success:", response.data)
      setTitle('')
      setCategory('')
      setFile(null)
      setImageUrl(logo)
      navigate("/admin/category-list")
      setIsLoading(false)
      toast.success("Category Added Successfully!")
    } catch (error) {
      toast.error("Failed To Add Category!")
      setIsLoading(false)
      setIsDisable(false)
    }
  }

  const Loader = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-gray-300 border-t-red-500 rounded-full animate-spin"></div>
    </div>
  )
}

return (
    <div className="min-h-screen">
      <div className="mx-auto w-full mt-12 max-w-3xl rounded-2xl border border-gray-300 bg-white p-6 shadow-sm">
        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              placeholder="Category title"
              onChange={(e)=>{setTitle(e.target.value)}}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">Category</label>
            <input
              type="text"
              placeholder="Enter category name"
              onChange={(e)=>{setCategory(e.target.value)}}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-gray-700">Image Upload</label>
            <input type="file" onChange={(e)=>{fileHandler(e)}} className='hidden' id='fileId'/>
            <div className="flex h-48 items-center justify-center rounded-2xl border-2 border-dashed border-gray-400 bg-gray-50 text-center">
              <div >
                <img onClick={()=>{document.getElementById("fileId").click()}} className='h-44 rounded-lg w-[100vw]' src={imageUrl} alt="" />
              </div>
            </div>
          </div>

          <button type='submit' disabled={isDisable} className="w-full my-4 rounded-xl flex justify-center items-center gap-4 bg-blue-600 px-4 py-3 text-base font-semibold text-white transition hover:bg-blue-700">
          {isLoading && <Loader/>}
            Add Blog
          </button>
          <ToastContainer/>
        </form>
      </div>
    </div>
  )
}

export default AddCategory
