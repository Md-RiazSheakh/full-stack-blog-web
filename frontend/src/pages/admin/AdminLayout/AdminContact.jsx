import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminContact = () => {
    const [contact, setContact] = useState([])

    async function getContactData() {
        const response = await axios.get("http://localhost:3000/api/contact/")
        console.log(response.data.contact)
        setContact(response.data.contact)
    }

    useEffect(()=>{
        getContactData()
    },[])

    function date(ios) {
        const date = new Date(ios)
        return date.toLocaleDateString("en-IN",{
            day:"2-digit",
            month:"2-digit",
            year:"2-digit"
        })
    }

    const deleteContact = async(id)=>{
        const isConfirm = confirm("Realy you are delete this contact")
    if (isConfirm) {
      const response = await axios.delete("http://localhost:3000/api/contact-delete/"+id,{withCredentials:true})
      console.log(response)
      toast.success("Delete Contact Successfully!")
      getContactData()
    }else{
      setIsLoading(false)
      toast.error("Not Delete Contact!")
      return null;
    }        
    }

  return (
     <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      <div className="mx-auto w-full max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">Contact List</h1>

        <div className="overflow-x-auto rounded-lg border border-gray-300 bg-white shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-300 bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">S.No</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Message</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Phone</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {contact.map((data,index) => (
                <tr key={data._id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-700">{index+1}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{data.name}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">{data.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{data.message}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{data.phone}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{date(data.createdAt)}</td>
                  <td><button onClick={()=>{deleteContact(data._id)}} className="rounded my-3 border border-gray-400 bg-white px-3 py-1 text-sm font-medium text-gray-700 hover:bg-red-500 hover:text-white">
                    Delete
                    </button>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
          <ToastContainer/>
        </div>
      </div>
    </div>
  )
}

export default AdminContact
