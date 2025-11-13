// Testimonials.jsx - REVISED FOR AUTO-ADVANCING 3-ITEM SLIDER WITH ANIMATION
import React, { useState, useEffect } from "react";
import { FaStar, FaStarHalfAlt, FaQuoteRight } from "react-icons/fa";

// NOTE: Testimonials data array and renderStars logic remain as you provided.
const testimonials = [
  {
    stars: 5,
    text: "আমি খুবই খুশি এই কোর্সটি নিয়ে, এখানে শেখানো প্রতিটি বিষয় খুবই সহজে বোঝানো হয়েছে। Bangladesh Youth Technical Institute.-এর টিমের প্রতি অনেক ধন্যবাদ।",
    name: "মোঃ রাকিব",
    role: "Graphic Designer",
    image: "https://i.ibb.co.com/NvXCNQ0/IMG-20250918-WA0286.jpg",
  },
  {
    stars: 5,
    text: "আমি এই কোর্সটি থেকে অনেক কিছু শিখেছি যা আমার ক্যারিয়ারে অনেক সাহায্য করেছে। Bangladesh Youth Technical Institute.-এর টিমকে ধন্যবাদ।",
    name: "মোহাম্মদ রাকিব",
    role: "Web Developer",
    image:
      "https://i.ibb.co.com/4Zt1VJx1/file-000000005ebc61fdb95e58145ea079dc.png",
  },
  {
    stars: 5,
    text: "কোর্সটি খুবই উপকারী এবং সহজবোধ্য। Bangladesh Youth Technical Institute.-এর টিমের সাথে কাজ করে আমি অনেক কিছু শিখেছি।",
    name: "মোঃ আব্দুল্লাহ আল মামুন",
    role: "Software Engineer",
    image:
      "https://i.ibb.co.com/4ZgTKGpJ/Whats-App-Image-2025-09-17-at-11-02-26-PM.jpg",
  },
  {
    stars: 4.5,
    text: "কোর্সটি আমার জন্য খুবই সহায়ক হয়েছে এবং আমি অনেক কিছু শিখেছি। Bangladesh Youth Technical Institute.-এর টিমকে ধন্যবাদ।",
    name: "মোঃ সাইফুল ইসলাম",
    role: "UI/UX Designer",
    image:
      "https://i.ibb.co.com/CpBbqRRt/36cc962a-8817-45f9-9712-b28b09d31763.jpg",
  },
  {
    stars: 5,
    text: "আমি এই কারিগরি ইনস্টিটিউটে এসে সত্যিই অনেক কিছু শিখেছি। শিক্ষকেরা খুব ধৈর্যশীল এবং সব বিষয় বিস্তারিতভাবে বোঝান। এখানে শেখা স্কিলগুলো আমার ক্যারিয়ারে অসাধারণভাবে কাজে লেগেছে।",
    name: "সায়েম হাসান",
    role: "Student",
    image:
      "https://i.ibb.co.com/Dfxkz7Cc/cb4b0703-4eb4-44c1-b80a-1cc5651a4102.jpg",
  },
  {
    stars: 5,
    text: "প্রথমে আমি নতুন প্রযুক্তি শিখতে নার্ভাস ছিলাম, কিন্তু এই কারিগরি ইনস্টিটিউটের বন্ধুত্বপূর্ণ পরিবেশ আমাকে আত্মবিশ্বাসী করে তুলেছে। কোর্সগুলো প্র্যাকটিক্যাল এবং বাস্তব জীবনের সঙ্গে সামঞ্জস্যপূর্ণ।",
    name: "ফারজানা বেগম",
    role: "Student",
    image:
      "https://i.ibb.co.com/1t35hFXB/11167596-d766-4e5e-972c-519093628275.jpg",
  },
  {
    stars: 5,
    text: "কারিগরি ইনস্টিটিউটের ল্যাব এবং সরঞ্জাম উন্নতমানের। শিক্ষকেরা সবসময় সাহায্য করেন এবং শেখার প্রতি উৎসাহিত করেন। কোর্স শেষে আমি নতুন দক্ষতা অর্জন করেছি।",
    name: "রফিক হাসান",
    role: "Student",
    image:
      "https://i.ibb.co.com/fVmWSN2Q/3b476c40-1ea1-486e-9651-7908d2815215.jpg",
  },
];

// Helper to render star rating (unchanged)
const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
        const starColor = 'text-yellow-400';
        if (i < fullStars) {
            stars.push(<FaStar key={i} className={starColor} />);
        } else if (i === fullStars && hasHalfStar) {
            stars.push(<FaStarHalfAlt key={i} className={starColor} />);
        } else {
            stars.push(<FaStar key={i} className="text-gray-300" />);
        }
    }
    return <div className="flex space-x-0.5">{stars}</div>;
};

// --- REVISED TestimonialCard Component ---
const TestimonialCard = ({ testimonial, isActive }) => {
  // Use the turquoise color seen in the active card
  const ACTIVE_BG_COLOR = "bg-teal-400";
  const INACTIVE_TEXT_COLOR = "text-gray-400";
  const ACTIVE_TEXT_COLOR = "text-white";

  return (
    // Card Container: Added opacity transition for smooth visual change
    <div className={`flex flex-col items-center text-center px-4 w-full transition-opacity duration-700`}>
      {/* Client Profile Block */}
      <div className="flex flex-col items-center mb-8">
        {/* Image - Styled for a small, centered, rounded image */}
        <img
          alt={`Portrait of ${testimonial.name}`}
          // Only the active card gets the red border around the image
          className={`rounded-full object-cover mb-3 transition-all duration-500 ${isActive ? '' : 'border-4 border-transparent'}`}
          height={90}
          width={80}
          src={testimonial.image}
        />
        {/* Name and Role */}
        <p className="text-gray-900 text-lg font-bold">
          {testimonial.name}
        </p>
        <p className="text-gray-600 text-sm">
          {testimonial.role}
        </p>
      </div>

      {/* Testimonial Text Block */}
      <div
        // Apply the active/inactive style with smooth transition
        className={`w-full max-w-sm rounded-lg p-6 shadow-md transition-all duration-500 min-h-[140px] flex items-center justify-center
            ${isActive 
                ? `${ACTIVE_BG_COLOR} ${ACTIVE_TEXT_COLOR} font-medium shadow-xl` 
                : `bg-gray-50 ${INACTIVE_TEXT_COLOR} opacity-70`
            }`}
      >
        <p className="text-base leading-relaxed">
          {testimonial.text}
        </p>
      </div>
    </div>
  );
};


// --- REVISED Testimonials Component with Auto-Advance Logic ---
export default function Testimonials() {
    // State to track the index of the CENTERED (active) testimonial
    const [centerIndex, setCenterIndex] = useState(1); // Start with the second item (index 1) active

    // Total number of testimonials
    const totalTestimonials = testimonials.length;

    // Function to calculate the index for a given offset from the centerIndex
    const getIndex = (offset) => {
        // Use modulo for seamless looping through the array
        const index = centerIndex + offset;
        return (index % totalTestimonials + totalTestimonials) % totalTestimonials;
    };
    
    // The three visible testimonials
    const visibleTestimonials = [
        testimonials[getIndex(-1)], // Left/Previous item
        testimonials[getIndex(0)],  // Center/Active item
        testimonials[getIndex(1)],  // Right/Next item
    ];
    
    // 1. Function to move to the next slide
    const nextSlide = () => {
        setCenterIndex((currentIdx) => (currentIdx + 1) % totalTestimonials);
    };

    // 2. useEffect for the auto-advance timer
    useEffect(() => {
        const interval = setInterval(nextSlide, 5000); // Change testimonial every 5 seconds (5000ms)

        // Cleanup function
        return () => clearInterval(interval);
    }, [totalTestimonials]); // Dependency ensures effect is updated if data changes

    // The total number of dots should match the total number of testimonials
    const dotCount = totalTestimonials;

    return (
        <section className="bg-white py-16 text-gray-900 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* --- Title Block (Unchanged) --- */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-2">
                        <div className="w-10 h-0.5 bg-gray-400 mr-2"></div>
                        TESTIMONIAL
                        <div className="w-10 h-0.5 bg-gray-400 ml-2"></div>
                    </div>
                    <h2 className="text-4xl font-extrabold text-gray-900">
                        Our Students Say!
                    </h2>
                </div>
                
                {/* --- Testimonials Slider Container --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 transition-transform duration-700 ease-in-out">
                    
                    {/* Render the three dynamically calculated testimonials */}
                    {visibleTestimonials.map((t, idx) => (
                        <TestimonialCard 
                            key={getIndex(idx - 1)} // Use the actual looping index as key
                            testimonial={t} 
                            // The center item (idx 1) is the active one
                            isActive={idx === 1} 
                        />
                    ))}
                </div>

                {/* --- Slider Dots (Now functional) --- */}
                <div className="flex justify-center mt-12 space-x-3">
                    {Array.from({ length: dotCount }).map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCenterIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                index === centerIndex
                                    // Active Dot: Blue-500 border, filled white
                                    ? "bg-white border-2 border-blue-500"
                                    // Inactive Dots: Gray border, filled blue-500
                                    : "bg-blue-500 border border-gray-400"
                            }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}