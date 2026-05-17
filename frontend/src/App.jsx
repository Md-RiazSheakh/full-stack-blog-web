import React from 'react' 
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import RootLayout from './pages/admin/general/RootLayout'
import AdminHome from './pages/admin/AdminLayout/AdminHome'
import AddBlog from './pages/admin/AdminLayout/AddBlog'
import AdminCategoryList from './pages/admin/AdminLayout/AdminCategoryList'
import AdminBlogList from './pages/admin/AdminLayout/AdminBlogList'
import AdminCommnet from './pages/admin/AdminLayout/AdminCommnet'
import AddCategory from './pages/admin/AdminLayout/AddCategory'
import AdminSignUp from './pages/admin/auth/AdminSignUp'
import AdminLogin from './pages/admin/auth/AdminLogin'
import { adminCheck } from './pages/middleware/checkAdmin'
import AdminUpdateBlog from './pages/admin/AdminLayout/AdminUpdateBlog'
import AdminUpdateCategory from './pages/admin/AdminLayout/AdminUpdateCategory'
import UserRootLayout from './pages/user/general/UserRootLayout'
import Home from './pages/user/UserLayout/Home'
import Blog from './pages/user/UserLayout/Blog'
import BlogDetail from './pages/user/UserLayout/BlogDetail'
import Category from './pages/user/UserLayout/Category'
import About from './pages/user/UserLayout/About'
import Signup from './pages/user/auth/Signup'
import Login from './pages/user/auth/Login'
import { userCheck } from './pages/user/middleware/usermiddleware'
import Contact from './pages/user/UserLayout/Contact'
import AdminContact from './pages/admin/AdminLayout/AdminContact'

const App = () => {
  const router = createBrowserRouter([
    {path:'/admin/signup',element:<AdminSignUp/>},
    {path:'/admin/login',element:<AdminLogin/>},
    {path:"/admin",element:<RootLayout/>,loader:adminCheck,children:[
      {path:'/admin',element:<AdminHome/>},
      {path:'/admin/category-add',element:<AddCategory/>},
      {path:'/admin/blog-add',element:<AddBlog/>},
      {path:'/admin/category-list',element:<AdminCategoryList/>},
      {path:'/admin/category-update/:id',element:<AdminUpdateCategory/>},
      {path:'/admin/blog-list',element:<AdminBlogList/>},
      {path:'/admin/blog-update/:id',element:<AdminUpdateBlog/>},
      {path:'/admin/comments',element:<AdminCommnet/>},
      {path:'/admin/contact',element:<AdminContact/>},
    ]},
    {path:'/signup',element:<Signup/>},
    {path:'/login',element:<Login/>},
    {path:'/',element:<UserRootLayout/>,loader:userCheck,children:[
      {path:"/",element:<Home/>},
      {path:"/about",element:<About/>},
      {path:"/blog",element:<Blog/>},
      {path:"/blog/:id",element:<BlogDetail/>},
      {path:"/category",element:<Category/>},
      {path:"/contact",element:<Contact/>},
    ]}
  ])
  return (
    <RouterProvider router={router}></RouterProvider>
  )
}

export default App
