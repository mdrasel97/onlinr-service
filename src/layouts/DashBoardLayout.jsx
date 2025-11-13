import React, { useContext, useState } from "react";
import { FaEnvelope } from "react-icons/fa";
import { FaDiagramSuccessor } from "react-icons/fa6";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { ImBoxAdd } from "react-icons/im";
import { AiOutlineBranches } from "react-icons/ai";
import { FaCodePullRequest } from "react-icons/fa6";
import { AiFillDatabase } from "react-icons/ai";
import { RiInfoCardFill } from "react-icons/ri";
import { NavLink, Outlet } from "react-router";
import { RiAdminFill } from "react-icons/ri";
import { BiMessageSquareDetail } from "react-icons/bi";
import { MdOutlinePreview } from "react-icons/md";
import { GiPostOffice } from "react-icons/gi";
import { RiMailAddFill } from "react-icons/ri";
import { FaFileWaveform } from "react-icons/fa6";
import {
  FaBox,
  FaTrash,
  FaUsers,
  FaPlus,
  FaFileAlt,
  FaSpinner,
} from "react-icons/fa";
import {
  FaHistory,
  FaUser,
  FaUserPlus,
  FaQuestionCircle,
  FaLightbulb,
  FaRegClipboard,
  FaLock,
} from "react-icons/fa";
import {
  FaHome,
  FaMapMarkerAlt,
  FaUserEdit,
  FaUserCheck,
  FaUserClock,
} from "react-icons/fa";
import { AuthContext } from "../Context/AuthContext";
import NoticeAdd from "../DashBoardPages/NoticeAdd/NoticeAdd";

const DashBoardLayout = () => {
  const [role, setRole] = useState("member");
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5 bg-gray-100 text-gray-900">
        <FaSpinner className="animate-spin text-indigo-600 text-5xl mr-3" />
        <p className="text-xl text-gray-900">Loading dashboard layout...</p>
      </div>
    );
  }

  // get role

  const email = user?.email;

  fetch(`https://work-two-one.vercel.app/getrole/${email}`)
    .then((response) => {
      if (!response.ok) {
        return response.json().then((err) => {
          throw new Error(err.error || "Failed to fetch role");
        });
      }
      return response.json();
    })
    .then((data) => {
      setRole(data?.role);
    })
    .catch((err) => {});

  const isAdmin = role === "admin";
  const isMember = role !== "admin";

  return (
    <div className="drawer lg:drawer-open ">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col min-h-screen ">
        {/* Navbar for mobile view */}
        <div className="navbar bg-white w-full lg:hidden shadow-lg ">
          <div className="flex-none">
            <label
              htmlFor="my-drawer-2"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost text-gray-900"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <div className="mx-2 flex-1 px-2 text-gray-900 font-bold text-lg lg:hidden">
            Dashboard
          </div>
        </div>

        <div className="flex-1 bg-gray-100 md:p-8">
          <Outlet></Outlet>
        </div>
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu bg-white text-gray-700 min-h-full w-60  shadow-xl">
          <NavLink to="/" className="flex items-center space-x-1 p-1">
            <img
              src="https://i.ibb.co.com/9mXKw1yM/bytibd-Logo-03.png"
              className="h-12 w-14 rounded"
              alt="Artifacts Logo"
            />
            <h1>
              {" "}
              <span className="   text-xs text-gray-900">
                BANGLADESH YOUTH
              </span>{" "}
              <span className=" text-gray-900 text-xs">
                {" "}
                TECHNICAL INSTITUTE
              </span>
            </h1>
          </NavLink>

          {isAdmin && (
            <>
              <li>
                <NavLink
                  to="/dashBoard/profile"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaHome className="text-gray-600 group-hover:text-indigo-600" />
                  Profile
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/bulkQuestions"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaHome className="text-gray-600 group-hover:text-indigo-600" />
                  Add Questions
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/OnlineExamPageAddAdmin"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <RiAdminFill className="text-lg" />
                  Exam Question Add
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/bulkQuestionsRemover"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaHome className="text-gray-600 group-hover:text-indigo-600" />
                  Remove Questions
                </NavLink>
              </li>
              {/* 1 */}
              <li>
                <NavLink
                  to="/dashBoard/addCourse"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaBox />
                  Add Course
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/removeCourses"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaTrash />
                  Remove Course
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/StudentsListAdmin"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaUsers className="text-gray-600 group-hover:text-indigo-600" />
                  Add Student
                </NavLink>
              </li>
              {/* 2. Remove Course */}
              <li>
                <NavLink
                  to="/dashBoard/BranchStudents"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaUsers className="text-gray-600 group-hover:text-indigo-600" />
                  Add BranchStudents
                </NavLink>
              </li>
              {/* 3. Requested Branches */}
              <li>
                <NavLink
                  to="/dashBoard/acceptedBranches"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaCodePullRequest />
                  Remove Verified Branches
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/requestedBranches"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaCodePullRequest />
                  Requested Branches
                </NavLink>
              </li>
              {/* 4. Add Branches */}
              <li>
                <NavLink
                  to="/dashBoard/ADDBranches"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <AiOutlineBranches />
                  ALL-Branches-List
                </NavLink>
              </li>
              {/* 5. All Students */}
              <li>
                <NavLink
                  to="/dashBoard/AllStudentsDashBoardPage"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaUsers />
                  All Students
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/addSubjectSuggestion"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <AiFillDatabase />
                  Add Subject Suggestion
                </NavLink>
              </li>
              {/* 6. Footer Add */}
              <li>
                <NavLink
                  to="/dashBoard/FooterAdd"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <ImBoxAdd />
                  Footer Add
                </NavLink>
              </li>
              {/* 7. Footer List */}
              <li>
                <NavLink
                  to="/dashBoard/FooterList"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaFileAlt />
                  Footer List
                </NavLink>
              </li>
              {/* 7. Footer Add */}
              <li>
                <NavLink
                  to="/dashBoard/AdminForm"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaFileWaveform />
                  Add To Institute Gallery
                </NavLink>
              </li>
              {/* 8. Footer Add */}
              <li>
                <NavLink
                  to="/dashBoard/SuccessStudents"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaDiagramSuccessor />
                  Student Testimonials
                </NavLink>
              </li>
              {/* 9. Footer Add */}
              <li>
                <NavLink
                  to="/dashBoard/homeSlider"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <SiHomeassistantcommunitystore />
                  homeSlider
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/NoticeAdd"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <SiHomeassistantcommunitystore />
                  NoticeAdd
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/InfoCard"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <RiInfoCardFill />
                  InfoCard
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/BranchMessage"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaEnvelope className="text-lg" />
                  Branch Message inbox
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/StudentReviewAdmin"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <MdOutlinePreview className="text-lg" />
                  Branch Reviews
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/AdminMessageOMRSheet"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <RiMailAddFill className="text-lg" />
                  AdminMessageOMRSheet
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/AdminMessagingAdd"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <GiPostOffice className="text-lg" />
                  AdminMessagingAdd
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/NoticeBoardAdd"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <RiMailAddFill className="text-lg" />
                  NoticeBoardAdd
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/NoticeBoardPush"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <GiPostOffice className="text-lg" />
                  NoticeBoardPush
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/AllTableAdminAdd"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <RiMailAddFill className="text-lg" />
                  AllTableAdminAdd
                </NavLink>
              </li>{" "}
              <li>
                <NavLink
                  to="/dashBoard/AllTableAdminPost"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <GiPostOffice className="text-lg" />
                  AllTableAdminPost
                </NavLink>
              </li>
            </>
          )}

          {isMember && (
            <>
              <li>
                <NavLink
                  to="/dashBoard/Profile"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaUser className="text-gray-600 group-hover:text-indigo-600" />
                  Profile
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashBoard/BranchStudents"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaUserPlus className="text-gray-600 group-hover:text-indigo-600" />
                  Students List
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashBoard/AddStudent"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaUsers className="text-gray-600 group-hover:text-indigo-600" />
                  Add Student
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashBoard/BeanseMessageOMRSheet"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <BiMessageSquareDetail className="text-gray-600 group-hover:text-indigo-600" />
                  Exam Document
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/ExamSuggestion"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaLightbulb className="text-gray-600 group-hover:text-indigo-600" />
                  Branch Review
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashBoard/OMRSheet"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <FaRegClipboard className="text-gray-600 group-hover:text-indigo-600" />
                  Contact admin
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashBoard/OnlineExamPageAddAdmin"
                  className={({ isActive }) =>
                    isActive
                      ? "flex items-center gap-2 text-indigo-600 font-semibold bg-gray-200 rounded-lg py-2 px-3 transition-colors duration-200"
                      : "flex items-center gap-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-100 rounded-lg py-2 px-3 transition-colors duration-200"
                  }
                >
                  <RiAdminFill className="text-lg" />
                  Exam Question Add
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DashBoardLayout;
