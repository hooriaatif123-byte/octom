import { useState } from "react";
import {
  FaHouse,
  FaComments,
  FaClock,
  FaListCheck,
  FaFolderOpen,
  FaGear,
  FaBars,
  FaXmark,
} from "react-icons/fa6";

const Sidebar = ({ activePage, setActivePage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const buttons = [
    { title: "Dashboard", icon: <FaHouse /> },
    { title: "Messages", icon: <FaComments /> },
    { title: "Timeline", icon: <FaClock /> },
    { title: "Tasks", icon: <FaListCheck /> },
    { title: "Files", icon: <FaFolderOpen /> },
    { title: "Settings", icon: <FaGear /> },
  ];

  return (
    <>
      {/* --- Hamburger (Mobile only) --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-white dark:bg-neutral-900 
                   p-2 rounded-lg shadow-md text-2xl text-gray-700 dark:text-gray-200"
      >
        {isOpen ? <FaXmark /> : <FaBars />}
      </button>

      {/* --- Sidebar --- */}
      <nav
        className={`bg-gray-100 dark:bg-neutral-900 text-gray-700 dark:text-gray-300
                    fixed top-0 left-0 h-screen w-20 lg:w-20 
                    flex flex-col items-center justify-between py-6
                    border-r border-gray-200 dark:border-neutral-800 shadow-lg
                    transform transition-transform duration-300 ease-in-out z-40
                    ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* --- Top Logo + Text --- */}
        <div className="flex flex-col items-center space-y-1">
          <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-lg">O</span>
          </div>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 tracking-wide">
            OCTOM<span className="text-blue-600">.</span>
          </p>
        </div>

        {/* --- Buttons --- */}
        <div className="flex flex-col items-center space-y-5">
          {buttons.map((btn) => (
            <button
              key={btn.title}
              onClick={() => {
                setActivePage(btn.title);
                setIsOpen(false); // close on mobile
              }}
              title={btn.title}
              className={`text-2xl p-3 rounded-xl transition-all duration-300
                ${
                  activePage === btn.title
                    ? "bg-blue-600 text-white shadow-md"
                    : "hover:bg-blue-600 hover:text-white"
                }`}
            >
              {btn.icon}
            </button>
          ))}
        </div>

        {/* --- Empty spacer bottom --- */}
        <div className="h-6"></div>
      </nav>

      {/* --- Overlay for Mobile --- */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 z-30 lg:hidden"
        ></div>
      )}

      {/* --- Prevent overlap on desktop --- */}
      <div className="lg:ml-20"></div>
    </>
  );
};

export default Sidebar;
