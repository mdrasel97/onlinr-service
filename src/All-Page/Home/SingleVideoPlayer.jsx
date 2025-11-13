import React from "react";

export default function InlineAudioPlayer() {
  return (
    // Outer BG: bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950
    <div className={` flex justify-center items-center   text-gray-100`}>

      {/* Card container: Complex Layered Design using Frosted Glass */}
      {/* bg-gray-800 bg-opacity-80 backdrop-blur-sm, border-indigo-500 */}
      <div className="flex flex-col lg:flex-row bg-gray-100 bg-opacity-80 backdrop-blur-sm p-6 md:p-10  overflow-hidden max-w-7xl w-full mx-auto  border-2 border-gray-200 shadow-2xl">

        {/* --- Left Column: Audio Panel / Media Data Display --- */}
        <div className="lg:w-1/2 flex-shrink-0 relative h-72 md:h-96 flex items-center justify-center rounded-xl overflow-hidden shadow-xl border-4 border-pink-500 mb-8 lg:mb-0 lg:mr-8">
          <div className="absolute inset-0 bg-gray-950/50 z-10 pointer-events-none flex items-center justify-center">
            {/* Title Overlay: text-indigo-400 */}
            
          </div>
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/9XcGxqtI7GM"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full object-cover"
          ></iframe>
        </div>

        {/* --- Right Column: Data Log / Rules & Guidelines Section --- */}
        <div className="lg:w-1/2 flex-grow flex flex-col">

          {/* Header: Secondary Accent Pink, strong visual divider */}
          <h2 className="text-3xl md:text-4xl font-black text-pink-400 mb-6 pb-3 border-b-4 border-indigo-500/70 uppercase tracking-wide">
            {/* Rule Header in Bengali */}
            ট্রেনিং সেন্টার 
          </h2>

          <p className="text-white text-lg mb-6 leading-relaxed border-l-4 border-pink-500 pl-4 font-mono">
            {/* Highlight text: text-indigo-400 */}
            
            <span className="text-gray-800"> শিক্ষার্থীদের জন্য নিয়মাবলী ও নির্দেশনা</span>
          </p>

          {/* Scrolling Data Log Box - Complex Border/Scroll Look */}
          <div className="flex-grow p-5 bg-gray-200 rounded-lg border border-gray-200 shadow-inner overflow-y-auto max-h-[500px] lg:max-h-full space-y-4 custom-scrollbar">
            
            {/* Custom Scrollbar CSS (Requires external CSS setup or Tailwind JIT for arbitrary values, but classes are used below) */}
            
            <ul className="list-none space-y-4 text-gray-200 text-base md:text-lg">
              <li className="p-3 border-l-4 border-pink-500 bg-indigo-700 rounded-r-md">
                {/* Bold text: text-pink-400 */}
                <strong className="text-pink-400 block mb-1">
                  উপস্থিতি ও সময়ানুবর্তিতা:
                </strong>{" "}
                <span className="text-gray-100">
                    <span className="text-white mr-1">&#x25B8;</span>
                    প্রতিদিন সময়মতো ক্লাসে যোগদান করা...
                </span>
              </li>
              <li className="p-3 border-l-4 border-indigo-400 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">পরিচ্ছন্নতা ও পোশাক:</strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    পরিচ্ছন্ন ও মার্জিত পোশাক পরিধান করা...
                </span>
              </li>
              <li className="p-3 border-l-4 border-pink-500 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">
                  শিক্ষার পরিবেশ বজায় রাখা:
                </strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    ক্লাসে মনোযোগী থাকা...
                </span>
              </li>
              <li className="p-3 border-l-4 border-indigo-400 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">
                  সহপাঠীদের প্রতি সম্মান:
                </strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    সবার সাথে বিনয়ী ও সহযোগিতামূলক আচরণ করা...
                </span>
              </li>
              <li className="p-3 border-l-4 border-pink-500 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">
                  সম্পদ ও যন্ত্রপাতি ব্যবহার:
                </strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    প্রতিষ্ঠানের সকল সম্পদ ও যন্ত্রপাতির সঠিক ব্যবহার করা...
                </span>
              </li>
              <li className="p-3 border-l-4 border-indigo-400 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">নিষিদ্ধ কার্যকলাপ:</strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    ধূমপান, মাদকদ্রব্য সেবন এবং রাজনৈতিক কর্মকাণ্ড থেকে বিরত থাকা...
                </span>
              </li>
              <li className="p-3 border-l-4 border-pink-500 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">নিরাপত্তা ও শৃঙ্খলা:</strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    নিরাপত্তা বিষয়ক সকল নির্দেশনা মেনে চলা...
                </span>
              </li>
              <li className="p-3 border-l-4 border-indigo-400 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">পরীক্ষা ও মূল্যায়ন:</strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    নির্ধারিত সময়ে সকল পরীক্ষা ও অ্যাসাইনমেন্ট জমা দেওয়া...
                </span>
              </li>
              <li className="p-3 border-l-4 border-pink-500 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">
                  উপস্থিতি ও সার্টিফিকেট:
                </strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    সফলভাবে কোর্স সম্পন্ন করার জন্য ন্যূনতম উপস্থিতি বাধ্যতামূলক...
                </span>
              </li>
              <li className="p-3 border-l-4 border-indigo-400 bg-indigo-700 rounded-r-md">
                <strong className="text-pink-400 block mb-1">নৈতিকতা ও চরিত্র গঠন:</strong>{" "}
                <span className="text-white">
                    <span className="text-indigo-400 mr-1">&#x25B8;</span>
                    সততা, শৃঙ্খলা ও দায়িত্বশীলতার সাথে নিজেকে গড়ে তোলা...
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}