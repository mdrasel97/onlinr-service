import React, { useEffect, useState } from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Marquee from "react-fast-marquee";
import axios from "axios";
import { FaSpinner } from "react-icons/fa"; // Added for loading state

const HomeSlider = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This effect handles data fetching from the API.
    // The data itself (banners) is what drives the rendering,
    // which is a core concept of DRY.
    const fetchBanners = async () => {
      try {
        const res = await axios.get(
          "https://work-two-one.vercel.app/homeSlider"
        );
        setBanners(res.data);
      } catch (error) {
        console.error("Failed to fetch banners:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBanners();
  }, []);

  // --- COLOR MAPPING ---
  const PRIMARY_TEXT = "text-gray-100";
  const PRIMARY_BG_DARK = "bg-gray-950";
  const ACCENT_INDIGO = "text-white";
  const ACCENT_PINK_BG = "bg-black";
  const CARD_BG = "bg-gray-800"; // Used for the Marquee container
  const BORDER_GRAY = "border-gray-700";

  if (loading) {
    return (
      // Loading State BG: Use the primary dark background (gray-950) and light text
      <div
        className={`min-h-full flex items-center justify-center p-5 ${PRIMARY_BG_DARK}`}
      >
        {/* Spinner: Primary Accent Indigo */}
        <FaSpinner className={`animate-spin ${ACCENT_INDIGO} text-5xl mr-3`} />
        {/* Loading Text: Primary Text */}
        <p className={`text-xl ${PRIMARY_TEXT}`}>Loading home slider...</p>
      </div>
    );
  }

  return (
    // Main Container BG: bg-gray-950
    <div className={`max-w-7xl mx-auto ${PRIMARY_BG_DARK}`}>
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        showArrows
        interval={5900}
        transitionTime={990}
      >
        {banners.map((banner, idx) => (
          <div key={idx} className="relative  ">
            <img
              className="h-90  object-cover "
              src={banner.src}
              alt={banner.alt}
            />
            {/* Keeping the overlay transparent, but ensures it respects the rounded-xl */}
            <div className="absolute inset-0 to-transparent "></div>
          </div>
        ))}
      </Carousel>
      {/* Marquee Container BG: Card Background (bg-gray-800), subtle border/shadow for definition */}
      <div
        className={`flex items-center w-fit ${CARD_BG} border shadow-sm mt-1 mx-auto max-w-7xl  overflow-hidden`}
      >
        {/* Notice box: Secondary Accent Pink (bg-pink-500) and Dark Text (text-gray-900) */}
        <p
          className={`text-xl ${ACCENT_PINK_BG} w-fit text-gray-100 px-3 py-2 noto font-extrabold flex-shrink-0`}
        >
          নোটিশ
        </p>
        <Marquee
          // Marquee BG: Primary Dark Background (gray-950)
          className={`bg-red-500 flex-grow`}
        >
          {/* Marquee Text: Primary Accent Indigo */}
          <h1 className={`noto text-xl py-2 ${ACCENT_INDIGO} px-5`}>
            সারা বাংলাদেশে কম্পিউটার এবং টেকনিক্যাল ট্রেনিং সেন্টার এর অনুমোদন
            দেওয়া হচ্ছে। সকল শাখা পরিচালকদের যোগাযোগ করার জন্য অনুরোধ করা হল।
          </h1>
        </Marquee>
      </div>
    </div>
  );
};

export default HomeSlider;
