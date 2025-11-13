// ExpertInstructors.jsx - New component to match the "Expert Instructors" image
import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa'; // Social media icons

export default function ExpertInstructors() {
  // Dummy data for instructors to match the layout
  const instructors = [
    {
      id: 1,
      name: "Instructor Name",
      designation: "Designation",
      image: "https://i.imgur.com/b48xTzR.png", // Replace with actual image URLs
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
    {
      id: 2,
      name: "Instructor Name",
      designation: "Designation",
      image: "https://i.imgur.com/yC0g2fR.png", // Replace with actual image URLs
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
    {
      id: 3,
      name: "Instructor Name",
      designation: "Designation",
      image: "https://i.imgur.com/wz3yW8z.png", // Replace with actual image URLs
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
    {
      id: 4,
      name: "Instructor Name",
      designation: "Designation",
      image: "https://i.imgur.com/G4l9e3F.png", // Replace with actual image URLs
      facebook: "#",
      twitter: "#",
      instagram: "#",
    },
  ];

  return (
    <div className=" bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header: Matches the 'Instructors' separator and 'Expert Instructors' title */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-2">
            <div className="w-10 h-0.5 bg-gray-400 mr-2"></div>
            INSTRUCTORS
            <div className="w-10 h-0.5 bg-gray-400 ml-2"></div>
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900">
            Expert Instructors
          </h2>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructors.map((instructor) => (
            <div 
              key={instructor.id} 
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
            >
              <div className="relative w-full aspect-square bg-gray-100"> {/* aspect-square for 1:1 ratio */}
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="w-full h-full object-cover"
                />
                {/* Social Media Overlay */}
                <div className="absolute inset-x-0 bottom-0 flex justify-center space-x-2 p-4 bg-white/90">
                  <a 
                    href={instructor.facebook} 
                    className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition"
                    aria-label="Facebook"
                  >
                    <FaFacebookF />
                  </a>
                  <a 
                    href={instructor.twitter} 
                    className="p-2 rounded-full bg-blue-400 text-white hover:bg-blue-500 transition"
                    aria-label="Twitter"
                  >
                    <FaTwitter />
                  </a>
                  <a 
                    href={instructor.instagram} 
                    className="p-2 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition"
                    aria-label="Instagram"
                  >
                    <FaInstagram />
                  </a>
                </div>
              </div>
              
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-1">
                  {instructor.name}
                </h3>
                <p className="text-gray-500 text-sm">
                  {instructor.designation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}