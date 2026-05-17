import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import axios from 'axios'

const menuItems = [
  { name: 'Dashboard', to: '/admin' },
  { name: 'Category-List', to: '/admin/category-list' },
  { name: 'Blog-List', to: '/admin/blog-list' },
  { name: 'Category-Add', to: '/admin/category-add' },
  { name: 'Blog-Add', to: '/admin/blog-add' },
  { name: 'Comments', to: '/admin/comments' },
  { name: 'Contact', to: '/admin/contact' }
]

const AdminNavbar = () => {
  const navigate = useNavigate()

  const handleLogout = async()=>{
    const response = await axios.get("http://localhost:3000/api/admin/logout",{withCredentials:true})
    console.log(response)
    navigate("/admin/login")
  }
  return (
    <aside className="w-full md:w-64 min-h-screen bg-slate-900 border-r border-gray-300 shadow-sm">
      <div className="px-5 py-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-white tracking-wide">Blogger</h1>
      </div>

      <nav className="px-4 py-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.to}
                end={item.to === "/admin"}
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-3 text-md font-medium transition ${
                    isActive
                    ? 'bg-blue-100 text-blue-900'
                    : 'text-gray-200 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
          <button onClick={()=>{handleLogout()}} className='bg-red-500 w-[80%] rounded-lg text-white font-bold mt-6 mx-5 py-2'>Logout</button>
    </aside>
  )
}

export default AdminNavbar
