import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [message, setMessage] = useState("")
    const [phone, setPhone] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()

    const Loader = () => {
        return (
            <div className="flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-gray-300 mr-2 border-t-red-500 rounded-full animate-spin"></div>
            </div>
        )
        }

    const handleSubmit = async(e)=>{
        e.preventDefault()
        setIsLoading(true)
        try{
            const response = await axios.post("http://localhost:3000/api/contact-post/",{
                name,email,phone,message
            })
            console.log(response.data.contact)
            setIsLoading(false)
            setName("")
            setEmail("")
            setMessage("")
            setPhone("")
            toast.success("contact post Successfully")
            navigate("/")
        }catch(error){
            toast.error("contact not post")
            setIsLoading(false)
        }
    }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-10">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg p-8">

        {/* Left Side */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have any questions, ideas, or collaboration requests? Feel free to contact me 👇
          </p>

          <div className="space-y-3">
            <p><span className="font-semibold">Email:</span> riyaz@example.com</p>
            {/* <p><span className="font-semibold">Phone:</span> +91 9876543210</p> */}
            <p><span className="font-semibold">Location:</span> India</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 mt-6">
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">Facebook</button>
            <button className="bg-sky-400 text-white px-4 py-2 rounded-lg">Twitter</button>
            <button className="bg-pink-500 text-white px-4 py-2 rounded-lg">Instagram</button>
          </div>
        </div>

        {/* Right Side Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            onChange={(e)=>{setName(e.target.value)}}
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="email"
            name="email"
            onChange={(e)=>{setEmail(e.target.value)}}
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <input
            type="phone"
            name="text"
            onChange={(e)=>{setPhone(e.target.value)}}
            placeholder="Your phone number"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <textarea
            name="message"
            rows="5"
            onChange={(e)=>{setMessage(e.target.value)}}
            placeholder="Your Message"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 flex justify-center items-center"
          >
            {isLoading && <Loader/>}
            Send Message
          </button>
        </form>
        <ToastContainer/>

      </div>
    </div>
  );
};

export default Contact;