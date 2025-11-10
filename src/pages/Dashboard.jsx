import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { useEffect, useState } from "react";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

export default function Dashboard() {
  const [progress, setProgress] = useState([
    { percent: 60, title: "Search inspiration for project", url: "www.uistore.org" },
    { percent: 85, title: "Design new dashboard layout", url: "www.dribbble.com" },
  ]);

  const messages = [
    { name: "Cris Morich", text: "Hi Angelina! How are You?", img: "https://i.pravatar.cc/40?img=3" },
    { name: "Charmie", text: "Do you need that design?", img: "https://i.pravatar.cc/40?img=5" },
    { name: "Jason Mandala", text: "What is the price of hourly...", img: "https://i.pravatar.cc/40?img=8" },
    { name: "Charlie Chu", text: "Awesome design!!", img: "https://i.pravatar.cc/40?img=10" },
  ];

  const team = [
    "https://i.pravatar.cc/30?img=1",
    "https://i.pravatar.cc/30?img=2",
    "https://i.pravatar.cc/30?img=3",
    "https://i.pravatar.cc/30?img=4",
  ];

  useEffect(() => {
    const timeout = setTimeout(() => {
      setProgress((prev) => prev.map((p) => ({ ...p, animate: true })));
    }, 300);
    return () => clearTimeout(timeout);
  }, []);

  const getGradientClass = (percent) => {
    if (percent < 40) return "from-red-500 via-orange-400 to-yellow-400";
    if (percent < 70) return "from-blue-500 via-cyan-400 to-green-400";
    return "from-green-500 via-emerald-400 to-lime-400";
  };

  const createChart = (color) => ({
    labels: ["", "", "", "", "", ""],
    datasets: [
      {
        data: [10, 40, 25, 60, 45, 70],
        fill: true,
        borderColor: color,
        backgroundColor: `${color}20`,
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 0,
      },
    ],
  });

  const smallChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: { x: { display: false }, y: { display: false } },
  };

  const cards = [
    { title: "Task Completed", value: "08", color: "#4A6CF7" },
    { title: "New Task", value: "10", color: "#FF9F43" },
    { title: "Project Done", value: "10", color: "#E43F5A" },
  ];

  const mainChartData = {
    labels: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    datasets: [
      {
        label: "Tasks Done",
        data: [50, 120, 200, 300, 250, 280, 350, 400],
        fill: true,
        backgroundColor: "rgba(74,108,247,0.1)",
        borderColor: "#4A6CF7",
        tension: 0.4,
        pointRadius: 3,
      },
      {
        label: "Tasks Pending",
        data: [80, 140, 170, 220, 200, 240, 280, 320],
        fill: true,
        backgroundColor: "rgba(255,159,67,0.1)",
        borderColor: "#FF9F43",
        borderDash: [4, 4],
        tension: 0.4,
        pointRadius: 3,
      },
    ],
  };

  const mainChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: { color: "#555", boxWidth: 10, usePointStyle: true, pointStyle: "circle" },
      },
    },
    scales: {
      y: { grid: { color: "#e8eaf2" }, ticks: { color: "#555" } },
      x: { grid: { display: false }, ticks: { color: "#555" } },
    },
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-6 px-3 sm:px-4 md:px-6 py-4 bg-gray-50 dark:bg-neutral-900 min-h-screen w-full overflow-x-hidden overflow-y-auto">
      {/* --- Left Content --- */}
      <div className="flex-1 space-y-6 order-2 lg:order-1 w-full min-w-0">
        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {cards.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-neutral-800 rounded-2xl p-4 sm:p-5 border border-gray-200 
                         flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg shadow-sm transition duration-300"
            >
              <div>
                <p className="text-gray-500 text-sm mb-1">{item.title}</p>
                <h2 className="text-2xl sm:text-3xl font-bold">{item.value}</h2>
                <p className="text-xs sm:text-sm text-gray-400">10+ more from last week</p>
              </div>
              <div className="h-12 sm:h-16 mt-3">
                <Line data={createChart(item.color)} options={smallChartOptions} />
              </div>
            </div>
          ))}
        </div>

        {/* Main Chart */}
        <div className="bg-white dark:bg-neutral-800 rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-200 w-full">
          <h3 className="text-base sm:text-lg font-semibold mb-4">Task Progress Overview</h3>
          <div className="h-52 sm:h-64 md:h-72 lg:h-80 xl:h-[22rem] 2xl:h-[26rem]">
            <Line data={mainChartData} options={mainChartOptions} />
          </div>
        </div>

        {/* Task List */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-3">Task List</h2>
          <div className="space-y-5">
            {progress.map((task, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 
                           rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:justify-between sm:items-center 
                           gap-3 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-[2px]"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 dark:text-gray-100 text-[15px] tracking-wide">
                    {task.title}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">{task.url}</p>
                </div>
                <div className="text-left sm:text-right w-full sm:w-auto">
                  <p className="text-gray-500 text-sm font-medium mb-1">{task.percent}% done</p>
                  <div className="relative w-full sm:w-44 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`absolute left-0 top-0 h-full bg-gradient-to-r ${getGradientClass(
                        task.percent
                      )} bg-[length:200%_100%] animate-shimmer rounded-full shadow-[0_0_10px_rgba(0,0,0,0.15)]`}
                      style={{
                        width: `${task.animate ? task.percent : 0}%`,
                        transition: "width 1s ease-out",
                      }}
                    ></div>
                  </div>
                  <div className="mt-2 text-xs text-gray-400">
                    <span className="inline-block px-2 py-[1px] rounded-full bg-gray-100 dark:bg-neutral-700">
                      #{index + 1} Task
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Right Panel --- */}
      <aside
        className="w-full lg:w-[340px] xl:w-[360px]
                   order-1 lg:order-2 flex-shrink-0 flex flex-col 
                   bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 
                   p-5 rounded-2xl max-h-full"
      >
        {/* Schedule */}
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Today's Schedule</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">30 minute call with Client</p>
          <div className="bg-blue-500 text-white rounded-xl p-4 flex flex-wrap sm:flex-nowrap items-center justify-between shadow-md">
            <div className="flex-1 min-w-[160px]">
              <h3 className="font-semibold">Project Discovery Call</h3>
              <div className="flex -space-x-2 mt-2">
                {team.map((img, i) => (
                  <img key={i} src={img} alt="team" className="w-8 h-8 rounded-full border-2 border-white" />
                ))}
                <span className="bg-white text-blue-600 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
                  R
                </span>
              </div>
            </div>
            <div className="text-sm font-semibold mt-2 sm:mt-0">28:35</div>
          </div>
        </section>

        {/* Messages */}
        <section className="mt-6">
          <h2 className="text-lg font-semibold mb-3">Messages</h2>
          <div className="flex flex-col gap-4">
            {messages.map((msg, i) => (
              <div key={i} className="flex items-center gap-3">
                <img src={msg.img} alt={msg.name} className="w-10 h-10 rounded-full flex-shrink-0" />
                <div className="min-w-0">
                  <h3 className="font-medium truncate">{msg.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* New Task */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold mb-2">New Task</h2>
          <input
            type="text"
            placeholder="Create new task"
            className="w-full bg-gray-100 dark:bg-neutral-800 rounded-xl px-4 py-2 mb-3 outline-none border border-gray-200 dark:border-neutral-700 text-sm sm:text-base"
          />
          <div className="bg-gray-100 dark:bg-neutral-800 rounded-xl px-2 py-2 flex items-center justify-between">
            <button
              className="w-7 h-7 flex items-center justify-center rounded-full bg-white dark:bg-neutral-700 shadow"
              onClick={() => document.getElementById("emojiSlider").scrollBy({ left: -80, behavior: "smooth" })}
            >
              <i className="fa-solid fa-chevron-left text-gray-600 text-sm"></i>
            </button>
            <div id="emojiSlider" className="flex gap-3 overflow-x-auto scroll-smooth text-xl mx-2 no-scrollbar">
              {["🎉", "🔥", "😍", "😎", "😁", "😊", "🤩", "💪", "🎯", "🚀"].map((emoji, i) => (
                <span key={i} className="cursor-pointer hover:scale-125 transition-transform">
                  {emoji}
                </span>
              ))}
            </div>
            <button
              className="w-7 h-7 flex items-center justify-center rounded-full bg-white dark:bg-neutral-700 shadow"
              onClick={() => document.getElementById("emojiSlider").scrollBy({ left: 80, behavior: "smooth" })}
            >
              <i className="fa-solid fa-chevron-right text-gray-600 text-sm"></i>
            </button>
          </div>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:opacity-90 transition mt-4 text-sm sm:text-base">
            Create New
          </button>
        </section>
      </aside>
    </div>
  );
}
