import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import axios from 'axios'

const Navbar = () => {
  const navigate = useNavigate()

  const handleLogout = async()=>{
    const response = await axios.get("http://localhost:3000/api/user/logout")
    Cookies.remove("token")
    Cookies.remove("userName")
    Cookies.remove("imageUrl")
    console.log(response)
    navigate('/login')
  }
  return (
    <div className='bg-slate-900 px-4 text-gray-200 flex items-center justify-between h-20'>
      <h2 className='font-bold text-3xl '>Blogger</h2>
      <div className='flex gap-4'>
        <ul className='flex gap-8 items-center'>
            <li className=''><Link to={'/'}>Home</Link></li>
            <li className=''><Link to={'/about'}>About</Link></li>
            <li className=''><Link to={'/blog'}>Blog</Link></li>
            <li className=''><Link to={'/category'}>Category</Link></li>
        </ul>
      <div> 
        <button type='button' onClick={handleLogout} className='p-2 border-red-600 border mx-4 hover:bg-red-400 px-4 rounded-lg font-semibold'>Logout</button>
        <button onClick={()=>{navigate("/admin/signup")}} className='p-2 border-blue-600 border hover:bg-blue-400 px-4 rounded-lg font-semibold'>Become a Writter</button>
      </div>
      </div>
    </div>
  )
}

export default Navbar
