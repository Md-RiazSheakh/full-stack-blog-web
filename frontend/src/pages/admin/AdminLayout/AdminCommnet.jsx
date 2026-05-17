import axios from 'axios'
import React, { useEffect, useState } from 'react'

const AdminCommnet = () => {
  const [comments, setComments] = useState([])
  useEffect(()=>{
    async function getComments() {
      const response = await axios.get("http://localhost:3000/api/comment/")
      console.log(response.data.comment)
      setComments(response.data.comment)
    }
    getComments()
  },[])

  function date(ios) {
    const getDate = new Date(ios)
    return getDate.toLocaleDateString("en-IN",{
      day:"2-digit",
      month:"2-digit",
      year:"2-digit"
    })
  }
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 md:p-8">
      <div className="mx-auto w-full max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">Comment List</h1>

        <div className="overflow-x-auto rounded-lg border border-gray-300 bg-white shadow-sm">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-300 bg-gray-50">
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">S.No</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Comment</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Blog</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Date</th>
              </tr>
            </thead>
            <tbody>
              {comments.map((comment,index) => (
                <tr key={comment?._id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-700">{index+1}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{comment?.commentText}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">{comment?.blogId?.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{date(comment?.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminCommnet
