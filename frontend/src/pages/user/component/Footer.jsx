import React from 'react'
import { FaInstagram, FaTwitter } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { CiFacebook } from "react-icons/ci";
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div>
    <div className='bg-slate-900 px-4 text-gray-200 flex items-center justify-between h-52'>

    <div>
      <div className='max-md:my-2'>
        <Link to={'/'} className='font-bold text-2xl'>Blogger</Link>
        <p className='my-1'>Trusted by crores of Indians</p>
      </div>
      <div>
        <p>Contact:+91 9865302703</p>
      </div>
    </div>
      <div>
        <div>
          <h2 className='font-semibold text-2xl max-md:text-xl'>Md Riyaz</h2>
          <p className='text-lg max-md:text-sm'>heavenrounds2@gmail.com</p>
      </div>
      <div>
        <p>@Suppport.Blogger.com</p>
      </div>
      </div>
    
    {/* socail link */}
    <div>
      <div>
        <h2 className='text-2xl'>Socail links</h2>
        <div className='flex gap-4 my-3'>
            <Link target='_blank' to={'http://www.instagram.com'}><FaInstagram className='text-2xl'/></Link>
            <Link target='_blank' to={'http://www.twitter.com'}><BsTwitterX className='text-2xl'/></Link>
            <Link target='_blank' to={'http://www.facebook.com'}><CiFacebook className='text-2xl'/></Link>
            <Link target='_blank' to={'http://www.twitter.com'}><FaTwitter className='text-2xl'/></Link>
        </div>
      </div>
        <div className='flex gap-3 max-md:my-2'>
          <button className='border px-4 py-1 rounded-lg hover:bg-blue-700 bg-blue-800 my-2'>Play Store</button>
          <button className='border px-4 py-1 rounded-lg hover:bg-red-700 bg-red-800 my-2'>App Store</button>
        </div>
    </div>
    </div>
    <div className='bg-gray-800 p-2 text-white text-center'>
      &copy; Blogger 2026 copy right - All right reseved
    </div>
    </div>
  )
}

export default Footer
