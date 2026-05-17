import React from 'react'
import AdminNavbar from '../component/AdminNavbar'
import { Outlet } from 'react-router-dom'

const RootLayout = () => {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <AdminNavbar />
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default RootLayout
