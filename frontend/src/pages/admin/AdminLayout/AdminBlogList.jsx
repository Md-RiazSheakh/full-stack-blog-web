import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminBlogList = () => {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()

  async function fetchBlogData() {
    const response = await axios.get("http://localhost:3000/api/get-blog/",{withCredentials:true})
    console.log(response.data.blog)
    setData(response.data.blog)
    setIsLoading(false)
  }
  
  useEffect(()=>{
    fetchBlogData()
  },[])

  const deleteBlog = async(id)=>{
    const isConfirm = confirm("Realy you are delete this blog")
      setIsLoading(true)
    if (isConfirm) {
      const response = await axios.delete("http://localhost:3000/api/delete-blog/"+id,{withCredentials:true})
      console.log(response)
      fetchBlogData()
      toast.success("Delete Blog Successfully!")
    }else{
      setIsLoading(false)
      toast.error("Not Delete Blog!")
      return null;
    }
  }

  const Loader = () => {
  return (
    <div className="flex items-center min-h-screen justify-center">
      <div className="w-16 h-16 border-4 border-gray-300 border-t-red-500 rounded-full animate-spin"></div>
    </div>
  )
}

  const editBlog = async (id) => {
    navigate("/admin/blog-update/"+id)  
  }
  
  function date(ios) {
    const time = new Date(ios)
    return time.toLocaleDateString("en-IN",{
      day:"2-digit",
      month:"2-digit",
      year:"2-digit"
    })
  }

  return (
    <div className="max-h-screen bg-gray-50 overflow-y-hidden p-4 sm:p-6 md:p-8">
      {isLoading && <Loader/>}
      <div className="mx-auto w-full max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">Blog List</h1>

        <div className="overflow-x-auto rounded-lg border border-gray-300 bg-white shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-300 bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">S.No</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Title</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Description</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Category</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((blog,index) => (
                <tr key={blog._id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-700">{index+1}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">{blog.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{blog.description.slice(0,30)+"..."}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{blog.category.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{date(blog.createdAt)}</td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex gap-2">
                      <button onClick={()=>{editBlog(blog._id)}} className="rounded border border-gray-400 bg-white px-3 py-1 text-sm font-medium text-gray-700 hover:bg-blue-500 hover:text-white">
                        Edit
                      </button>
                      <button onClick={()=>{deleteBlog(blog._id)}} className="rounded border border-gray-400 bg-white px-3 py-1 text-sm font-medium text-gray-700 hover:bg-red-500 hover:text-white">
                        Delete
                      </button>
                      <ToastContainer/>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminBlogList
