import React from "react";
import aboutBanner from '../../../assets/about.PNG'
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate()
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* 🔥 Hero Section */}
      <div>
        <img className="h-[50vh] w-full" src={aboutBanner} alt="" />
      </div>
      {/* <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          About Me
        </h1>
        <p className="text-lg text-gray-200 max-w-2xl mx-auto">
          I'm Md Riyaz — sharing knowledge, ideas, and creativity through modern blogging.
        </p>
      </div> */}

      {/* 👨‍💻 About Content */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        {/* 🖼️ Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1758520144429-74037f3e6492?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="about"
            className="rounded-2xl shadow-xl"
          />
        </div>

        {/* 📝 Text */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Who I Am
          </h2>
          <p className="text-gray-600 mb-4">
            I am a passionate web developer and blogger who loves creating modern websites
            and sharing useful knowledge. My goal is to help people learn new skills and stay updated.
          </p>
          <p className="text-gray-600 mb-6">
            Through this platform, I share blogs about development, design, and productivity
            to help others grow in their journey.
          </p>

          <button onClick={()=>{navigate("/contact")}} className="bg-purple-600 text-white px-6 py-3 rounded-full hover:bg-purple-700 transition">
            Contact Me
          </button>
        </div>
      </div>

      {/* ⚡ Skills / Features */}
      <div className="bg-white py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          What I Do
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Web Development",
              desc: "Building modern and responsive websites using latest technologies.",
            },
            {
              title: "Blog Writing",
              desc: "Sharing knowledge, tutorials, and trending topics.",
            },
            {
              title: "UI Design",
              desc: "Creating clean and attractive user interfaces.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl shadow-md hover:shadow-xl transition bg-gray-50"
            >
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 📊 Stats Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="grid md:grid-cols-3 text-center gap-8 max-w-6xl mx-auto px-6">
          {[
            { number: "50+", label: "Blogs Written" },
            { number: "10K+", label: "Readers" },
            { number: "5+", label: "Projects" },
          ].map((stat, i) => (
            <div key={i}>
              <h2 className="text-3xl font-bold">{stat.number}</h2>
              <p className="text-gray-200">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* sponsership */}
      <div>
        <h2 className="text-3xl font-bold text-center my-10">Sponsership</h2>
        <div className="flex justify-evenly">
            <img className="w-20 h-20" src="https://static.vecteezy.com/system/resources/thumbnails/014/414/670/small/disney-logo-on-transparent-background-free-vector.jpg" alt="no" />
            <img className="w-20 h-20" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuOed_JiZ2sNab7Ty_pIz2J2UBsfl34sRJVg&s" alt="no" />
            <img className="w-20 h-20" src="https://www.logo.wine/a/logo/Coca-Cola/Coca-Cola-Logo.wine.svg" alt="no" />
            <img className="w-20 h-20" src="https://cdn.worldvectorlogo.com/logos/puma-logo.svg" alt="no" />
            <img className="w-20 h-20" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3039uEgnjhGl5XXEppO5MQlSoJcrtIGs9-g&s" alt="no" />
        </div>
      </div>

      {/* 🚀 CTA Section */}
      <div className="text-center py-16 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Let’s Work Together
        </h2>
        <p className="text-gray-600 mb-6">
          Want to collaborate or learn more? Let’s connect!
        </p>

        <button onClick={()=>{navigate("/contact")}} className="bg-purple-600 text-white px-8 py-3 rounded-full hover:bg-purple-700 transition">
          Get In Touch
        </button>
      </div>
    </div>
  );
};

export default About;