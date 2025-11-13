import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router-dom";

// --- Custom Data Matching the Screenshot ---
const eventsData = [
  {
    id: 1,
    title: "South Asia School of Business Organized Freshers' Reception 2025",
    image: "https://i.ibb.co.com/k2vDCynT/blueprint-success.png",
  },
  {
    id: 2,
    title: "Freshers' Reception 2025",
    image: "https://i.ibb.co.com/Tx40sv5C/contratulations-2025.png", // Placeholder for second event image
  },
  {
    id: 3,
    title: "3rd International Business Olympiad Bangladesh-2025",
    image: "https://i.ibb.co.com/mC0k65N7/freshers-reception-2025-home.png",
  },
  {
    id: 4,
    title:
      'Seminar on "The Blueprint for Success: Mastering Operations & Supply Chain Management"',
    image: "https://i.ibb.co.com/TDC2nHqp/Reception-2025-3.png",
  },
];
const noticeData = [
  {
    id: 1,
    title: "FALL 2025 Midterm Exam Routine",
    image: "https://i.ibb.co.com/5C0TFHB/fall-2025-exam-notice.jpg",
  },
  {
    id: 2,
    title:
      "Registration Open for the 3rd Convocation – University of South Asia!",
    image: "https://i.ibb.co.com/Y7PCdHFm/news-convacation03.jpg",
  },
  {
    id: 3,
    title: 'Holiday on account of "Eid-e-Miladunnabi"',
    image: "https://i.ibb.co.com/23wfGYT1/notice4040.jpg",
  },
  {
    id: 4,
    title: "Final Makeup Examination SUMMER 2025",
    image: "https://i.ibb.co.com/sLDz56Q/notice-aug-001.png",
  },
];

// --- Reusable Component for a Single Event/Notice Item ---
const NewsItem = ({ title, image }) => (
  <div className="flex items-start space-x-3 pb-3">
    {/* Image Container: Fixed size to match screenshot style */}
    <div className="w-[80px] h-[80px] flex-shrink-0 overflow-hidden rounded-md">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.05]"
      />
    </div>

    {/* Content */}
    <div className="flex flex-col justify-between h-[80px]">
      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 leading-tight">
        {title}
      </p>
      {/* Red "More" Link */}
      <a
        Link
        to="/https://southasiauni.ac.bd/events"
        className="text-[#9a0007] font-semibold text-sm hover:underline transition-colors duration-200"
      >
        More
      </a>
    </div>
  </div>
);

export default function LatestNews() {
  const commonButtonClasses =
    "w-full text-white bg-[#9a0007] hover:bg-[#800000] transition-colors duration-300 rounded-lg py-3 font-semibold text-lg";

  return (
    <section className="bg-gray-00 dark:bg-gray-900 py-12 px-4 md:px-6 max-w-7xl mx-auto">
      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* ------------------------------------- */}
          {/* Left Column - EVENTS */}
          {/* ------------------------------------- */}
          <Card className="p-6 bg-gray-50 ">
            <h2 className="text-2xl font-extrabold text-[#9a0007] mb-6 border-b-2 border-[#9a0007]/30 pb-3 uppercase tracking-wider">
              EVENTS
            </h2>
            <CardContent className="p-0 space-y-4">
              {eventsData.map((news) => (
                <NewsItem key={news.id} title={news.title} image={news.image} />
              ))}
              {/* Red View More Button */}
              <div className="pt-4 text-center">
                <div className={commonButtonClasses} variant="default">
                  View More
                </div>
              </div>
            </CardContent>
          </Card>

          {/* ------------------------------------- */}
          {/* Right Column - NOTICES */}
          {/* ------------------------------------- */}
          <Card className="p-6 bg-gray-50">
            <h2 className="text-2xl font-extrabold text-[#9a0007] mb-6 border-b-2 border-[#9a0007]/30 pb-3 uppercase tracking-wider">
              NOTICES
            </h2>
            <CardContent className="p-0 space-y-4">
              {noticeData.map((news) => (
                <NewsItem
                  key={news.id + "-right"}
                  title={news.title}
                  image={news.image}
                />
              ))}
              {/* Red View More Button */}
              <div className="pt-4 text-center">
                <div className={commonButtonClasses} variant="default">
                  View More
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
