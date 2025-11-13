import React, { useState, useEffect } from "react";

// --- Icons (Defined Locally) ---
const CalendarIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />{" "}
  </svg>
);

const MailIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />{" "}
  </svg>
);

const PhoneIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {" "}
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-5.63-5.63 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />{" "}
  </svg>
);

const MenuIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />{" "}
  </svg>
);

const XIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const ChevronDown = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m6 9 6 6 6-6" />{" "}
  </svg>
);

// --- Logo Component (Matched to Image) ---
const Logo = () => (
  <div className="flex items-start space-x-2">
    <div className="w-[120px] h-[70px] flex items-center justify-center pt-2 -ml-10">
      {" "}
      <img
        src="https://i.ibb.co.com/dsQ7f8Kq/logo-university-of-south-1.png"
        alt="University Logo"
      />{" "}
    </div>{" "}
  </div>
);

// --- Navigation Data Structure (Kept the original data structure) ---
const mainNavItems = [
  { title: "Home", href: "/", menuType: "simple" },
  {
    title: "About",
    href: "#",
    menuType: "mega",
    megaMenuColumns: [
      {
        title: "About USA",
        items: [
          { title: "Founder", href: "https://southasiauni.ac.bd/our-founder" },
          { title: "At a Glance", href: "/about/at-a-glance" },
          { title: "Mission, Vision and Strategy", href: "/about/mission" },
          { title: "Bus Schedule", href: "/about/bus-schedule" },
          {
            title: "Management Directory",
            href: "/about/management-directory",
          },
        ],
      },
      {
        title: "Trustees",
        items: [
          { title: "Message from Chairman", href: "/about/message-chairman" },
          {
            title: "About Board of Trustees",
            href: "/about/board-of-trustees",
          },
          {
            title: "Members of Board of Trustees",
            href: "/about/members-board",
          },
          { title: "Trustees (All)", href: "/about/trustees-all" },
          { title: "Trustees Message", href: "/about/trustees-message" },
        ],
      },
      {
        title: "University Authorities",
        items: [
          {
            title: "Message from Chancellor",
            href: "/about/message-chancellor",
          },
          { title: "Message from Vice Chancellor", href: "/about/message-vc" },
          {
            title: "VC, Pro-VC and Treasurer",
            href: "/about/vc-provc-treasurer",
          },
          { title: "Syndicate", href: "/about/syndicate" },
          { title: "Academic Council", href: "/about/academic-council" },
          {
            title: "University Authorities List",
            href: "/about/university-authorities",
          },
        ],
      },
    ],
  },
  {
    title: "Admission Details",
    href: "#",
    menuType: "simple",
    subMenu: [
      { title: "Admission Requirements", href: "/admission/requirements" },
      { title: "Tuition Fees and Waiver", href: "/admission/tuition-fees" },
      { title: "Apply Online", href: "/admission/apply-online" },
      {
        title: "Financial Aid and Scholarship",
        href: "/admission/financial-aid",
      },
      { title: "Admission Test Schedule", href: "/admission/test-schedule" },
      { title: "Admission Result", href: "/admission/result" },
      { title: "Orientation", href: "/admission/orientation" },
      { title: "FAQ", href: "/admission/faq" },
    ],
  },
  {
    title: "Academic",
    href: "#",
    menuType: "mega",
    megaMenuColumns: [
      {
        title: "Faculties & Programs",
        items: [
          { title: "Faculty of Science & Engr.", href: "/academic/cse" },
          { title: "Faculty of Business", href: "/academic/bba" },
          {
            title: "Faculty of Arts & Social Science",
            href: "/academic/english",
          },
          { title: "B.Sc. in CSE (4 years)", href: "/academic/bsc-cse" },
          { title: "MBA (1 year)", href: "/academic/mba-1" },
          { title: "M.A. in English", href: "/academic/ma-english" },
        ],
      },
      {
        title: "Departments",
        items: [
          { title: "Computer Science", href: "/academic/dept-cs" },
          { title: "Business Administration", href: "/academic/dept-bba" },
          { title: "Architecture", href: "/academic/dept-arch" },
          { title: "Law", href: "/academic/dept-law" },
          { title: "Public Health", href: "/academic/dept-ph" },
          { title: "Environmental Science", href: "/academic/dept-es" },
        ],
      },
      {
        title: "Academic Resources",
        items: [
          { title: "Academic Calendar", href: "/academic/calendar" },
          { title: "Course Catalog", href: "/academic/catalog" },
          { title: "Result Portal", href: "/academic/results" },
          { title: "Class Routine", href: "/academic/routine" },
          { title: "Forms & Downloads", href: "/academic/forms" },
        ],
      },
      {
        title: "Faculty Profiles (5)",
        items: [
          { title: "Full-Time Faculty", href: "/academic/faculty-ft" },
          { title: "Part-Time Faculty", href: "/academic/faculty-pt" },
          { title: "Emeritus Professors", href: "/academic/faculty-em" },
          { title: "Research Groups", href: "/academic/research" },
          { title: "Institutional Review Board", href: "/academic/irb" },
        ],
      },
    ],
  },
  {
    title: "Dr. Muhit Centre for Advanced Research",
    href: "#",
    menuType: "simple",
    subMenu: [
      { title: "Mission & Vision", href: "/research/mission" },
      { title: "Research Areas", href: "/research/areas" },
      { title: "Current Projects", href: "/research/projects" },
      { title: "Our Researchers", href: "/research/researchers" },
      { title: "Publications", href: "/research/publications" },
      { title: "Contact the Centre", href: "/research/contact" },
    ],
  },
  { title: "Journal", href: "/#", menuType: "simple" },
  {
    title: "Inter Partnership",
    href: "#",
    menuType: "simple",
    subMenu: [
      { title: "MOU Agreements", href: "/partnership/mou" },
      { title: "Exchange Programs", href: "/partnership/exchange" },
      { title: "Collaborative Research", href: "/partnership/research" },
      { title: "International Members", href: "/partnership/members" },
      { title: "Upcoming Events", href: "/partnership/events" },
      { title: "Partner Universities", href: "/partnership/universities" },
    ],
  },
  { title: "China Centre", href: "#", menuType: "simple" },
];

// Reusable Link Component (simulating react-router-dom Link with <a>)
const NavLink = ({ to, children, className = "", onClick }) => (
  <a
    href={to}
    onClick={onClick}
    className={`transition-colors duration-200 ${className}`}
  >
    {children}{" "}
  </a>
);

// Reusable Button Component (simulating Button from external library)
const CustomButton = ({
  children,
  className = "",
  onClick,
  variant = "primary",
}) => {
  // All shadow classes removed
  let baseStyle =
    "px-4 py-2 font-medium rounded-lg transition-all duration-300";
  let colorStyle = "";

  if (variant === "primary") {
    colorStyle =
      "bg-[#9a0007] text-white hover:bg-[#800000] active:bg-[#6e0000]";
  } else if (variant === "ghost") {
    colorStyle = "text-white hover:bg-white/10 active:bg-white/20";
  } else if (variant === "outline") {
    colorStyle = "bg-white text-gray-700 hover:bg-gray-100 active:bg-gray-200";
  }

  return (
    <button
      className={`${baseStyle} ${colorStyle} ${className}`}
      onClick={onClick}
    >
      {children}{" "}
    </button>
  );
};

// --- Helper Function to determine active link ---
// NOTE: This function is still needed for sub-link highlighting, but the result
// is deliberately ignored for the main desktop navigation link style.
const isLinkActive = (currentPath, linkHref) => {
  if (linkHref === "/") {
    return currentPath === "/";
  }
  return currentPath.startsWith(linkHref);
};

export default function App({ activePath = "/about/at-a-glance" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);

  // Function to flatten mega menu columns into a single list with headers for mobile
  const flattenMegaMenu = (megaMenuColumns) => {
    let flattenedList = [];
    if (megaMenuColumns) {
      megaMenuColumns.forEach((column) => {
        // Add the column title as a header item
        flattenedList.push({ title: column.title, isHeader: true });
        // Add the actual links
        flattenedList = [...flattenedList, ...column.items];
      });
    }
    return flattenedList;
  };

  // Close mobile menu when screen size is large
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
        setOpenMobileSubmenu(null);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="w-full sticky top-0 z-50 bg-white font-['Inter', sans-serif]">
      {/* 1. Top Bar */}
      <div className="bg-[#9a0007] text-white text-sm">
        <div className="container mx-auto md:flex justify-between items-center px-4 sm:px-8 lg:px-0 py-1">
          <div className="flex flex-wrap gap-x-6 gap-y-1 justify-center md:justify-start text-base ">
            {[
              "Directory",
              "Certificate verification",
              "Library",
              "UMIS",
              "Apply Online",
              "IQAC",
            ].map((item) => (
              <NavLink
                key={item}
                to={`/${item.toLowerCase().replace(/\s/g, "-")}`}
                className="hover:underline opacity-95 hover:opacity-100 transition duration-150"
              >
                {item}
              </NavLink>
            ))}
          </div>
          {/* Staff Login Button */}
          <div className="flex items-center space-x-6 justify-center md:justify-end mt-1 md:mt-0">
            <NavLink to="/staff-login" className="block">
              <CustomButton
                variant="ghost"
                className=" text-white h-auto p-1 px-3 text-sm font-semibold hover:underline"
              >
                Staff Login
              </CustomButton>
            </NavLink>
          </div>
        </div>
      </div>
      {/* 2. Logo + Contact */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-8">
          <NavLink to="/">
            <Logo />
          </NavLink>
          {/* Convocation Button */}
          <div className="hidden sm:block">
            <CustomButton
              variant="primary"
              className="text-base px-6 py-2.5 bg-[#9a0007] hover:bg-[#800000]"
            >
              Convocation
            </CustomButton>
          </div>
        </div>
        {/* Contact Info Widgets */}
        <div className="hidden lg:flex items-center space-x-10">
          <div className="relative flex items-center space-x-3 text-[#9a0007]">
            <CalendarIcon className="w-9 h-9 p-1.5 bg-red-100/70 rounded-full" />
            <div className="text-sm">
              <p className="font-extrabold leading-tight">Academic</p>
              <p className="leading-tight">Calendar</p>
            </div>
            <NavLink
              to="/academic/calendar"
              className="absolute inset-0"
            ></NavLink>
          </div>
          <div className="flex items-center space-x-3 text-[#9a0007]">
            <MailIcon className="w-9 h-9 p-1.5 bg-red-100/70 rounded-full" />
            <div className="text-sm">
              <p className="font-extrabold leading-tight">Email Us</p>
              <NavLink
                to="mailto:admission@southasiauni.ac.bd"
                className="hover:underline text-xs font-medium"
              >
                admission@southasiauni.ac.bd
              </NavLink>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-[#9a0007]">
            <PhoneIcon className="w-9 h-9 p-1.5 bg-red-100/70 rounded-full" />
            <div className="text-sm">
              <p className="font-extrabold leading-tight">Call Us</p>
              <p className="text-xs leading-tight font-semibold">
                096 140 080 08, +88 017 630 306 36
              </p>
            </div>
          </div>
        </div>
        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <CustomButton
            variant="outline"
            className="w-11 h-11 p-2"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setOpenMobileSubmenu(null);
            }}
          >
            {mobileMenuOpen ? (
              <XIcon className="h-6 w-6 text-[#9a0007]" />
            ) : (
              <MenuIcon className="h-6 w-6 text-[#9a0007]" />
            )}
          </CustomButton>
        </div>
      </div>
      {/* 3. Desktop Navigation (PC View) */}
      <div className="hidden lg:block bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex h-16 items-center justify-between">
            {mainNavItems.map((item) => {
              // const isActive = isLinkActive(activePath, item.href); // isActive variable is no longer used for main link styling
              return (
                <div key={item.title} className="relative group h-full">
                  <NavLink
                    to={item.href}
                    className={`text-base font-medium h-full flex items-center px-5  
      text-gray-700 
      hover:bg-white 
      hover:text-[#9a0007] 
      hover:border-b-4 
      hover:border-[#9a0007]
      ${item.menuType !== "simple" ? "hover:bg-gray-50" : "hover:bg-white"}
    `}
                  >
                    {item.title}
                  </NavLink>

                  {/* --- Dropdown/Mega Menu Rendering --- */}
                  {/* 1. Mega Menu (e.g., About, Academic) */}
                  {item.menuType === "mega" && item.megaMenuColumns && (
                    <div
                      className={`absolute left-0 top-full pt-0 pb-6 px-4 bg-white rounded-b-xl opacity-0 scale-[0.98]
      group-hover:opacity-100 group-hover:scale-100
      pointer-events-none group-hover:pointer-events-auto
      transition-all duration-300 z-50 transform origin-top
      ${item.title === "About" ? "w-[780px]" : "w-[1000px]"}
      `}
                      style={{ minHeight: "380px" }}
                    >
                      <div
                        className={`grid gap-x-10 ${
                          item.title === "About" ? "grid-cols-3" : "grid-cols-4"
                        }`}
                      >
                        {item.megaMenuColumns.map((col) => (
                          <div key={col.title}>
                            <h3 className="text-lg font-extrabold text-white bg-[#9a0007] mb-0 p-3 uppercase tracking-wider">
                              {col.title}
                            </h3>
                            <ul className="space-y-1.5 p-3">
                              {col.items.map((subItem) => (
                                <li key={subItem.title}>
                                  <NavLink
                                    to={subItem.href}
                                    className={`block text-sm py-2 px-3 text-[#9a0007] hover:bg-[#fef2f2] hover:text-[#9a0007] rounded-lg transition duration-150 font-medium ${
                                      isLinkActive(activePath, subItem.href)
                                        ? "bg-red-100 font-extrabold"
                                        : ""
                                    }`}
                                  >
                                    {subItem.title}
                                  </NavLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 2. Simple Dropdown (e.g., Admission Details, Dr. Muhit, Inter Partnership) */}
                  {item.menuType === "simple" &&
                    item.subMenu &&
                    item.title !== "Home" &&
                    item.title !== "Journal" && (
                      <div
                        className="absolute left-0 top-full mt-0 w-72 bg-white rounded-b-xl opacity-0 scale-[0.98]
        group-hover:opacity-100 group-hover:scale-100
        pointer-events-none group-hover:pointer-events-auto
        transition-all duration-300 z-50 transform origin-top"
                      >
                        {item.subMenu.map((subItem) => (
                          <NavLink
                            key={subItem.title}
                            to={subItem.href}
                            className={`block px-5 py-3.5 text-base font-medium text-[#9a0007] hover:bg-[#fef2f2] hover:text-[#9a0007] transition duration-150 ${
                              isLinkActive(activePath, subItem.href)
                                ? "bg-red-100 font-extrabold"
                                : ""
                            }`}
                          >
                            {subItem.title}
                          </NavLink>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}
          </nav>
        </div>
      </div>
      {/* 4. Mobile Menu (Phone View) */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white pb-4">
          <nav className="flex flex-col space-y-1 p-4">
            <h3 className="text-xl font-extrabold text-[#9a0007] mb-3 pb-3 uppercase">
              Menu
            </h3>
            {mainNavItems.map((item) => {
              const hasSubMenu = !!item.subMenu || !!item.megaMenuColumns;
              const isOpen = openMobileSubmenu === item.title;
              const isMainActive = isLinkActive(activePath, item.href);
              const subLinks = item.subMenu
                ? item.subMenu
                : flattenMegaMenu(item.megaMenuColumns);

              if (hasSubMenu) {
                return (
                  <div key={item.title}>
                    <div
                      // MOBILE: Removed isMainActive logic here to remove active color from main mobile links
                      className={`flex justify-between items-center py-3 px-4 rounded-lg font-bold text-base cursor-pointer 
                        text-gray-700 hover:bg-red-50
                        `}
                      onClick={() =>
                        setOpenMobileSubmenu(isOpen ? null : item.title)
                      }
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#9a0007] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </div>
                    {/* Collapsible Submenu Content */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "max-h-[800px] opacity-100 pt-1"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="ml-4 pl-4 space-y-1">
                        {/* Main Link (Repeat of parent link) */}
                        <NavLink
                          to={item.href}
                          className="block text-sm py-2 px-3 text-[#9a0007] font-extrabold hover:bg-red-100/50 rounded-lg"
                        >
                          {item.title} Main Page
                        </NavLink>
                        {subLinks.map((subItem, index) => (
                          <React.Fragment key={index}>
                            {subItem.isHeader ? (
                              // Header for Mega Menu Columns
                              <h4 className="text-sm font-extrabold text-[#9a0007] pt-2 mt-2 uppercase">
                                {subItem.title}
                              </h4>
                            ) : (
                              // Regular Sub Link (Keeping active style for sub-links)
                              <NavLink
                                to={subItem.href}
                                className={`block text-sm py-2 px-3 text-gray-700 hover:bg-red-100 rounded-lg font-medium ${
                                  isLinkActive(activePath, subItem.href)
                                    ? "bg-red-200 font-extrabold text-[#9a0007]"
                                    : ""
                                }`}
                              >
                                {subItem.title}
                              </NavLink>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              } else {
                // Item without submenu (like Home or Journal or China Centre)
                return (
                  <NavLink
                    key={item.title}
                    to={item.href}
                    // MOBILE: Removed isMainActive logic here
                    className={`py-3 px-4 rounded-lg font-bold text-base text-gray-700 hover:bg-red-50`}
                  >
                    {item.title}
                  </NavLink>
                );
              }
            })}
          </nav>
          <div className="p-4 pt-2">
            <NavLink to="/staff-login" className="block w-full">
              <CustomButton variant="primary" className="w-full py-3 text-base">
                Staff Login
              </CustomButton>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
