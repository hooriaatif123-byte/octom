import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Messages from "./pages/Messages";
import Timeline from "./pages/Timeline";
import Tasks from "./pages/Tasks";
import Files from "./pages/Files";
import Settings from "./pages/Settings";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [showInfoPanel, setShowInfoPanel] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="flex bg-bgMain dark:bg-neutral-950 min-h-screen text-text-main dark:text-white">
      {/* Sidebar */}
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col">
     <Header
       toggleTheme={toggleTheme}
       darkMode={darkMode}
       setShowInfoPanel={setShowInfoPanel}
     />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activePage === "Dashboard" && <Dashboard />}
          {activePage === "Messages" && (
            <Messages
  showInfoPanel={showInfoPanel}
  setShowInfoPanel={setShowInfoPanel}
/>

          )}
          {activePage === "Timeline" && <Timeline />}
          {activePage === "Tasks" && <Tasks />}
          {activePage === "Files" && <Files />}
          {activePage === "Settings" && <Settings />}
        </main>
      </div>
    </div>
  );
}

export default App;
