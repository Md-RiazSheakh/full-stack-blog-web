import React, { useEffect, useState } from "react";
import categoryBanner from '../../../assets/category.PNG'
import axios from "axios";
import { useNavigate } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "React Best Practices",
    category: "Development",
    image: "https://source.unsplash.com/400x300/?react",
  },
  {
    id: 2,
    title: "UI Trends 2026",
    category: "Design",
    image: "https://source.unsplash.com/400x300/?ui",
  },
  {
    id: 3,
    title: "Healthy Daily Routine",
    category: "Lifestyle",
    image: "https://source.unsplash.com/400x300/?fitness",
  },
  {
    id: 4,
    title: "Node.js Tips",
    category: "Development",
    image: "https://source.unsplash.com/400x300/?nodejs",
  },
];

const Category = () => {
    const [categoryData, setCategoryData] = useState([])
    const [selectedCategory, setSelectedCategory] = useState("All")

    const navigate = useNavigate()

    async function getCategoryData() {
    const response = await axios.get("http://localhost:3000/api/get-category")
    setCategoryData(response.data.category)
    console.log(response.data.category)
  }

  useEffect(()=>{
    getCategoryData()
  },[])

  const filterCategory =
    selectedCategory === "All"?categoryData:
    categoryData.filter((cat)=>cat.category === selectedCategory)
    console.log(filterCategory)


  return (
    <div className="bg-gray-50 min-h-screen">

      {/* 🔥 Header */}
      <div>
        <img className="h-[50vh] w-full" src={categoryBanner} alt="" />
      </div>
      {/* <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-3">Explore Categories</h1>
        <p className="text-gray-200">
          Discover blogs by category and explore topics you love.
        </p>
      </div> */}

      {/* 📂 Category Tabs */}
      <div className="flex justify-center gap-4 py-8 flex-wrap">
          <button
            onClick={()=>{setSelectedCategory("All")}}
            className={`px-6 py-2 rounded-full ${selectedCategory === "All" 
              ? "bg-purple-600 text-white" 
              : "bg-white hover:bg-purple-600 hover:text-white"} font-medium transition 
            `}
          >
            All
          </button>
        {categoryData.map((cat, i) => (
          <button
            key={i}
            onClick={()=>{setSelectedCategory(cat.category)}}
            className={`px-6 py-2 rounded-full ${selectedCategory === cat.category 
              ? "bg-purple-600 text-white" 
              : "bg-white hover:bg-purple-600 hover:text-white"} font-medium transition 
            `}
          >
            {cat.category}
          </button>
        ))}
      </div>

      {/* 🧩 Category Cards */}
      <div className="grid md:grid-cols-3 gap-6 px-6 mb-10">
        {filterCategory.map((cat, i) => (
          <div
            key={cat._id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition"
          >
            <h2 className="text-xl font-bold mb-2">{cat.title}</h2>
            <p className="text-gray-500 text-sm mb-4">
              Explore articles related to {cat.category}.
            </p>
            <button
            onClick={()=>{navigate("/blog")}}
              className="text-purple-600 font-semibold hover:underline"
            >
              View Blogs →
            </button>
          </div>
        ))}
      </div>

      {/* 📰 Blog List */}
      {/* <div className="grid md:grid-cols-3 gap-8 px-6 pb-12">
        {[0,1,2,3,4].map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
          >
            <img
              src={blog.image}
              alt=""
              className="w-full h-48 object-cover"
            />

            <div className="p-5">
              <span className="text-sm text-purple-600 font-semibold">
                {blog.category}
              </span>

              <h2 className="text-lg font-bold mt-2">
                {blog.title}
              </h2>
            </div>
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default Category;