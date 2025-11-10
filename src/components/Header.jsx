import { FaSearch, FaRegBell } from "react-icons/fa";

export default function Header({ toggleTheme, darkMode, setShowInfoPanel }) {
  return (
    <header className="flex items-center justify-between px-3 sm:px-5 py-3 border-b border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 sticky top-0 z-10 w-full shadow-sm">
      
      {/* --- Search Bar --- */}
      <div className="flex items-center bg-gray-100 dark:bg-neutral-800 rounded-xl px-3 py-2 flex-grow max-w-[70%] sm:max-w-md md:max-w-lg lg:max-w-xl transition-all">
        <FaSearch className="text-gray-500 mr-2 text-base sm:text-lg" />
        <input
          type="text"
          placeholder="Search anything..."
          className="bg-transparent outline-none w-full text-gray-700 dark:text-gray-200 placeholder-gray-400 text-sm sm:text-base"
        />
      </div>

      {/* --- Right Side Icons --- */}
      <div className="flex items-center gap-2 sm:gap-4 ml-2 shrink-0">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 sm:p-2.5 rounded-full bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 transition"
          title="Toggle theme"
        >
          {darkMode ? "🌙" : "☀️"}
        </button>

        {/* Notification Icon */}
        <button className="relative p-2 sm:p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800 transition">
          <FaRegBell className="text-gray-600 dark:text-gray-300 text-base sm:text-lg" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
        </button>

        {/* User Avatar */}
        <div
         onClick={() => setShowInfoPanel(true)}   // 🔹 trigger panel toggle
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gray-300 dark:bg-neutral-600 overflow-hidden hover:ring-2 hover:ring-accent transition cursor-pointer"
        >
          <img
            src="https://i.pravatar.cc/40?img=5"
            alt="User Avatar"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
