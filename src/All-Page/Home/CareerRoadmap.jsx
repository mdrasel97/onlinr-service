import React, { useState } from "react";
// --- NEW REACT ICON IMPORTS ---
import {
  FaCode,
  FaDraftingCompass,
  FaPencilRuler,
  FaUserTie,
} from "react-icons/fa";
import {
  MdOutlineTimer,
  MdBusinessCenter,
  MdAutoStories,
  MdCheckCircle,
  MdSchool,
  MdArrowForward,
} from "react-icons/md";
import { Link } from "react-router-dom";

// --- COMPLEX NESTED DATA STRUCTURE (Icons Updated) ---
const roadmapData = [
  {
    id: "software",
    name: "Software & IT Engineering",
    icon: <FaCode />,
    outcomes: [
      "Full-Stack Developer",
      "Software Architect",
      "Database Administrator",
      "DevOps Engineer",
    ],
    phases: [
      {
        title: "Phase 1: Foundation (6 Months)",
        duration: "300 Hours",
        courses: [
          "Introduction to Programming (Python)",
          "Web Fundamentals (HTML/CSS)",
          "Data Structures Basics",
          "Operating Systems & Networking",
        ],
        // Primary Accent: Indigo
        accent: "text-indigo-400",
        bg_accent: "bg-indigo-600",
      },
      {
        title: "Phase 2: Core Development (6 Months)",
        duration: "350 Hours",
        courses: [
          "Advanced JavaScript (React/Vue)",
          "Backend Development (Node.js/Django)",
          "Relational Databases (SQL)",
          "Version Control (Git)",
        ],
        // Secondary Accent: Pink
        accent: "text-pink-400",
        bg_accent: "bg-pink-500",
      },
      {
        title: "Phase 3: Specialization & Projects (6 Months)",
        duration: "400 Hours",
        courses: [
          "Cloud Services (AWS/Azure)",
          "Mobile App Development (React Native)",
          "Final Capstone Project",
          "Professional Portfolio Building",
        ],
        // Primary Accent: Indigo
        accent: "text-indigo-400",
        bg_accent: "bg-indigo-600",
      },
    ],
  },
  {
    id: "civil",
    name: "Civil & Construction Technology",
    icon: <FaDraftingCompass />,
    outcomes: [
      "Site Supervisor",
      "Structural Draftsman",
      "Quantity Surveyor",
      "Project Planner",
    ],
    phases: [
      {
        title: "Phase 1: Engineering Fundamentals (6 Months)",
        duration: "320 Hours",
        courses: [
          "Engineering Physics & Maths",
          "Basic Surveying & Drafting (AutoCAD)",
          "Materials Science",
          "Construction Safety Standards",
        ],
        // Secondary Accent: Pink
        accent: "text-pink-400",
        bg_accent: "bg-pink-500",
      },
      {
        title: "Phase 2: Design & Analysis (6 Months)",
        duration: "380 Hours",
        courses: [
          "Soil Mechanics & Foundation Design",
          "Structural Analysis Basics",
          "Hydrology & Water Management",
          "Advanced CAD & BIM Modeling",
        ],
        // Primary Accent: Indigo
        accent: "text-indigo-400",
        bg_accent: "bg-indigo-600",
      },
      {
        title: "Phase 3: Management & Internship (6 Months)",
        duration: "300 Hours",
        courses: [
          "Construction Project Management",
          "Estimating & Costing",
          "Quality Control & Assurance",
          "Mandatory Site Internship",
        ],
        // Secondary Accent: Pink
        accent: "text-pink-400",
        bg_accent: "bg-pink-500",
      },
    ],
  },
  {
    id: "creative",
    name: "Creative & Multimedia Design",
    icon: <FaPencilRuler />,
    outcomes: [
      "UI/UX Designer",
      "Brand Specialist",
      "Digital Marketing Executive",
      "Motion Graphics Artist",
    ],
    phases: [
      {
        title: "Phase 1: Principles of Design (6 Months)",
        duration: "280 Hours",
        courses: [
          "Design Theory & Color Psychology",
          "Adobe Illustrator & Photoshop",
          "Visual Communication Basics",
          "Branding & Logo Design",
        ],
        // Primary Accent: Indigo
        accent: "text-indigo-400",
        bg_accent: "bg-indigo-600",
      },
      {
        title: "Phase 2: Digital & Interactive Design (6 Months)",
        duration: "320 Hours",
        courses: [
          "UI/UX Principles (Figma)",
          "Web Design & Prototyping",
          "Video Editing (Premiere Pro)",
          "Motion Graphics Basics (After Effects)",
        ],
        // Secondary Accent: Pink
        accent: "text-pink-400",
        bg_accent: "bg-pink-500",
      },
      {
        title: "Phase 3: Portfolio & Marketing (6 Months)",
        duration: "350 Hours",
        courses: [
          "Digital Marketing Strategies",
          "Client Communication & Pitching",
          "Advanced Portfolio Development",
          "Freelancing Business Setup",
        ],
        // Primary Accent: Indigo
        accent: "text-indigo-400",
        bg_accent: "bg-indigo-600",
      },
    ],
  },
];

const CareerRoadmap = () => {
  const [activeTab, setActiveTab] = useState(roadmapData[0].id);
  const activeProgram = roadmapData.find((p) => p.id === activeTab);

  const RoadmapPhase = ({ phase, index }) => (
    <div className="relative pl-10 sm:pl-16 pb-8 last:pb-0">
      {/* Vertical Timeline Line */}
      <div className="absolute top-0 left-0 bottom-0 ml-4 w-1 bg-gray-700 hidden sm:block"></div>

      {/* Timeline Dot (Using bg_accent for dot background) */}
      <div
        className={`absolute left-0 top-0 h-8 w-8 rounded-full flex items-center justify-center 
                        ${phase.bg_accent} text-gray-100 text-xl font-bold border-4 border-gray-950`}
      >
        {index + 1}
      </div>

      {/* Phase Content Card (Dark Card Style) */}
      <div className="bg-gray-900/50 p-6 rounded-lg shadow-xl border-t-4 border-gray-700 hover:border-indigo-500 transition-all duration-300">
        <div className="flex justify-between items-start mb-3 border-b border-gray-700 pb-2">
          {/* Phase Title: Light Gray text-gray-100 */}
          <h4 className="text-xl font-bold text-gray-100 leading-snug">
            {phase.title}
          </h4>
          {/* Duration: Using accent for text color */}
          <span
            className={`flex items-center text-sm font-semibold whitespace-nowrap ml-4 ${phase.accent}`}
          >
            <MdOutlineTimer className="mr-1" /> {phase.duration}
          </span>
        </div>

        <p className="text-gray-300 font-semibold mb-3 flex items-center">
          {/* Courses Icon: Using accent for icon color */}
          <MdAutoStories className={`mr-2 text-2xl ${phase.accent}`} /> Key Courses:
        </p>

        {/* Course List: Detailed structure */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-sm text-white font-semibold list-none p-0 m-0">
          {phase.courses.map((course, i) => (
            <li key={i} className="flex items-start">
              {/* Checkmark: Primary Accent Indigo text-indigo-400 */}
              <MdArrowForward className="mt-1 mr-2 text-indigo-400 flex-shrink-0" />
              {course}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    // Section BG: Dark Gradient (bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950)
    <section className=" pb-5 text-gray-100 ">
      <div className="max-w-7xl mx-auto px-4 bg-white py-4 border border-gray-200 shadow-2xl">
        
        <div className="text-center mb-12">
          {/* Title: Primary Accent Indigo highlight */}
          <h2 className="text-4xl font-extrabold text-gray-900 mb-2">
            Your <span className="text-indigo-400">Detailed</span> Career Roadmap
          </h2>
          {/* Subtitle: Secondary Accent Pink */}
          <p className="text-lg text-pink-400 font-semibold max-w-2xl mx-auto">
            Explore the semester-by-semester curriculum and career outcomes for
            your chosen technical diploma.
          </p>
        </div>

        {/* --- Program Tabs --- */}
        <div className="flex justify-center mb-10 overflow-x-auto">
          <div className="flex space-x-3 p-1 bg-gray-100 rounded-full shadow-xl border border-gray-700">
            {roadmapData.map((program) => (
              <button
                key={program.id}
                onClick={() => setActiveTab(program.id)}
                className={`flex items-center px-6 py-2 rounded-full font-semibold transition-all duration-300 text-sm md:text-base whitespace-nowrap
                  ${
                    activeTab === program.id
                      ? // Active Tab: Primary Accent Indigo BG (bg-indigo-600)
                        "bg-indigo-600 text-gray-100 shadow-lg shadow-indigo-500/50"
                      : // Inactive Tab: Light Gray Text, Hover Pink BG
                        "text-gray-900 hover:bg-pink-500/20 hover:text-pink-400"
                  }`}
              >
                <span className="mr-2 text-xl">{program.icon}</span>
                {program.name}
              </button>
            ))}
          </div>
        </div>

        {/* --- Roadmap Content (Frosted Glass Card) --- */}
        <div className="max-w-5xl mx-auto p-6 md:p-8 rounded-xl shadow-2xl space-y-8 bg-indigo-700 bg-opacity-80 backdrop-blur-sm border border-indigo-500">
          {activeProgram && (
            <>
              {/* Career Outcomes Section */}
              <div className="p-4 rounded-lg border border-pink-500 bg-gray-900/50 shadow-inner">
                <h3 className="text-xl font-bold text-pink-400 mb-3 flex items-center">
                  {/* Briefcase Icon: Secondary Accent Pink */}
                  <MdBusinessCenter className="mr-2 text-2xl" /> Potential Career
                  Outcomes
                </h3>
                {/* Outcomes List: Use Primary Accent Indigo for checkmarks */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-2 text-gray-200 text-sm">
                  {activeProgram.outcomes.map((outcome, i) => (
                    <div key={i} className="flex items-center">
                      {/* Checkmark Icon: Primary Accent Indigo */}
                      <MdCheckCircle className="mr-1 text-indigo-400 flex-shrink-0" />
                      {outcome}
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Timeline Section */}
              <div className="flex items-center text-2xl font-bold text-gray-100 mb-6 border-b border-gray-700 pb-2">
                {/* School Icon: Primary Accent Indigo */}
                <MdSchool className="mr-3 text-indigo-400" />
                Curriculum Breakdown
              </div>

              <div className="relative">
                {activeProgram.phases.map((phase, index) => (
                  <RoadmapPhase key={index} phase={phase} index={index} />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Final Call to Action Button: Secondary Accent Pink BG (bg-pink-500) */}
        <div className="text-center mt-12">
          <Link
            to="/register"
            className="inline-flex items-center justify-center px-10 py-3 border border-transparent text-lg font-medium rounded-lg shadow-xl text-white bg-pink-500 hover:bg-pink-600 transition-colors duration-300 focus:ring-4 focus:ring-pink-300 focus:outline-none"
          >
            Enroll Now & Start Your Journey
            <MdArrowForward className="ml-2 text-xl" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CareerRoadmap;