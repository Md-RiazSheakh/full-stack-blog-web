import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Cookies from 'js-cookie'
import { FaRegHeart } from "react-icons/fa";
import { FaRegBookmark } from "react-icons/fa";

const BlogDetail = () => {
  const [blogByIdData, setBlogByIdData] = useState([])
  const [commentData, setCommentData] = useState([])
  const [commentText, setCommentText] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isliked, setIsliked] = useState(false)
  const [otherBlog, setOtherBlog] = useState([])

  const param = useParams()
  const navigate = useNavigate()

  async function getBlogData() {
    const response = await axios.get("http://localhost:3000/api/get-blog/"+param.id)
    setBlogByIdData(response.data.blog)
  }

  async function getCommentByIdData() {
    const response = await axios.get("http://localhost:3000/api/comment/"+param.id)
    setCommentData(response.data.comment.comments)
    // console.log(response.data.comment.comments)
  }

  const handleComment = async(e)=>{
    setIsLoading(true)
    try{
    const response = await axios.post("http://localhost:3000/api/comment-post/",{
      "commentText":commentText,
      "blogId":param.id
    },{withCredentials:true})
      console.log(response)
      toast.success("Comment Post")
      setIsLoading(false)
      setCommentText("")
    }catch(error){
      toast.error(error.message)
      setIsLoading(false)
    }
      
  }

  const otherBlogHandle = async()=>{
    const blog = await axios.get("http://localhost:3000/api/other-blog/"+param.id)
    console.log(blog.data.OtherBlog)
    setOtherBlog(blog.data.OtherBlog)
  }

  useEffect(()=>{
    getBlogData()
    getCommentByIdData()
    otherBlogHandle()
  },[])

  const Loader = () => {
    return (
      <div className="flex items-center justify-center">
      <div className="w-6 h-6 border-4 border-gray-300 border-t-red-500 rounded-full animate-spin"></div>
      </div>
    )
  }

  function dateConverter(ios) {
    const date = new Date(ios)
    return date.toLocaleTimeString("en-IN",{
      day:"2-digit",
      month:"2-digit",
      year:"2-digit"
    })
  }

  const handleLikeBlog = async(item)=>{
    console.log("ID:", item)
    if (!item) {
    console.log("Blog ID missing ❌")
    return
  }
    try{
    const response = await axios.post("http://localhost:3000/api/blog-like",{blog:item},
      {withCredentials:true})
    console.log(response)
    if (response.data.msg === "user like blog post") {
      toast.success("Liked ❤️")
      setIsliked(true)
    } else {
      toast.success("Unliked 💔")
      setIsliked(false)
    }
  }catch(error){
    toast.error("Login required")
    console.log(error)
  }
  }

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* 🔥 Hero Image */}
      <div className="relative border-b-2 h-[60vh]">
        <img
          src={blogByIdData.imageUrl}
          alt=""
          className="w-full h-full object-cover"
        />
        {/* <div className="absolute inset-0 bg-black/50"></div> */}

        <div className="absolute bottom-20 left-6 text-white max-w-3xl">
          <span className="bg-purple-600 px-4 py-1 rounded-full text-sm">
            {blogByIdData.category?.category}
          </span>

          <h1 className="text-3xl bg-black p-2 rounded-full px-4 pb-3 md:text-5xl font-bold mt-4">
            {blogByIdData.title}
          </h1>
        </div>
      </div>

      {/* 📝 Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 bg-white rounded-2xl shadow-lg -mt-16 relative z-10">

        {/* Author */}
        <div className="flex items-center gap-4 mb-6">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            className="w-12 h-12 rounded-full"
          />
          <div>
            <h3 className="font-semibold">Md Riyaz</h3>
            <p className="text-sm text-gray-500">Published on {dateConverter(blogByIdData.createdAt)}</p>
          </div>
        </div>

        {/* Blog Text */}
        <p className="text-gray-700 leading-7 mb-6">
          {blogByIdData.description}
        </p>

        {/* Tags */}
        <div className="flex gap-3 flex-wrap mt-6">
          {["Nature", "Travel", "Adventure"].map((tag, i) => (
            <span
              key={i}
              className="bg-gray-200 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* like */}
        <div className="pt-4 flex gap-6">
          <div onClick={()=>{handleLikeBlog(blogByIdData._id)}} className="">
          {isliked ? <img className="h-6 w-6 cursor-pointer" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXJQTR4nZBmQw8QruLj25_ySXHF3Sttghd8w&s" alt="No"/>:
          <FaRegHeart className={`text-2xl cursor-pointer`}/>}
          </div>
          <FaRegBookmark className="text-2xl" />
        </div>

          {/* comment write */}
      <div className="mt-8">
          <h2 className="text-2xl font-semibold mb-3">Comments</h2>
          <div className="flex items-center gap-1 mb-1">
          <img
            src={Cookies.get("imageUrl")}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <h3 className="font-semibold text-lg">{Cookies.get("userName")}</h3>
          </div>
          <ToastContainer/>
        </div>
          <form onSubmit={handleComment} className="flex gap-2 mt-3">
            <input onChange={(e)=>{setCommentText(e.target.value)}} className="p-2 px-3 w-full border-2 border-black rounded-lg" type="text" placeholder="Enter your comment" />
          <button type="submit" className="bg-gray-600 p-2 px-4 flex items-center gap-2 rounded-lg text-white font-semibold">{isLoading && <Loader/>}Comment</button>
          </form>

          {commentData.length === 0 ? <div className="flex gap-2 mt-4">
            <h1 className="text-lg font-bold">No Comments...</h1>
          </div>:
          commentData.map((data)=><div key={data._id} className="flex gap-2 my-4">
          <img
            src={data.userId.imageUrl}
            alt="No image"
            className="w-12 h-12 rounded-full"
            />
            <div className="flex flex-col justify-center">
          <div className="flex items-center">
            <h3 className="font-semibold text-sm">{data.userId.userName}</h3>
            <p className="text-xs ml-2 text-gray-500">{dateConverter(data.createdAt)}</p>
          </div>
          <div>
            <p className="text-sm">{data.commentText}</p>
          </div>
        </div>
          </div>)}

      </div>

      </div>

      

      {/* 🔥 Related Blogs */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8 text-center">
          Related Blogs
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {otherBlog.map((data,index) => (
            <div
              key={data._id}
              onClick={()=>{navigate('/blog')}}
              className="bg-white rounded-xl shadow hover:shadow-lg cursor-pointer overflow-hidden"
            >
              <img
                src={data.imageUrl}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold">
                  Related Blog {index+1}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;