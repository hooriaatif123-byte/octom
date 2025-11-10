// pages/Files.jsx
import React from "react";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ChevronDownIcon, FolderIcon } from "@heroicons/react/24/solid";

const folderData = [
  { id: 1, title: "Documents", count: 24, color: "#FACC15" },
  { id: 2, title: "Music", count: 102, color: "#7C3AED" },
  { id: 3, title: "Work Project", count: 84, color: "#3B82F6" },
  { id: 4, title: "Personal Media", count: 2450, color: "#F59E0B" },
  { id: 5, title: "Reddingo Backup", count: 22, color: "#22C55E" },
  { id: 6, title: "Root", count: 105, color: "#EF4444" },
];

const recentFiles = [
  {
    id: 1,
    name: "Proposal.docx",
    size: "2.9 MB",
    modified: "Feb 25, 2022",
    members: [11, 12, 13, 14],
  },
  {
    id: 2,
    name: "Background.jpg",
    size: "3.5 MB",
    modified: "Feb 24, 2022",
    members: [21, 22, 23],
  },
  {
    id: 3,
    name: "Apex website.fig",
    size: "23.5 MB",
    modified: "Feb 22, 2022",
    members: [32, 33, 34, 35],
  },
  {
    id: 4,
    name: "Illustration.ai",
    size: "7.2 MB",
    modified: "Feb 20, 2022",
    members: [45, 46],
  },
];

const storageBars = [
  { label: "Media", value: 86, color: "from-blue-400 to-blue-600", iconColor: "#3B82F6" },
  { label: "Documents", value: 26, color: "from-yellow-300 to-yellow-500", iconColor: "#FACC15" },
  { label: "Music", value: 10, color: "from-purple-400 to-purple-600", iconColor: "#7C3AED" },
  { label: "Other Files", value: 18, color: "from-green-300 to-green-500", iconColor: "#22C55E" },
];

const activityData = [
  { name: "Mon", Media: 2, Photos: 5, Docs: 3 },
  { name: "Tue", Media: 6, Photos: 3, Docs: 5 },
  { name: "Wed", Media: 4, Photos: 6, Docs: 7 },
  { name: "Thu", Media: 10, Photos: 4, Docs: 8 },
  { name: "Fri", Media: 8, Photos: 7, Docs: 6 },
];

export default function Files() {
  const usedPercent = Math.round((130 / 512) * 100);
  const radialData = [{ name: "Used", value: usedPercent }];

  return (
    <div className="p-6 lg:p-8 bg-gray-50 dark:bg-neutral-950 min-h-screen">
      <div className="max-w-[1300px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Files
          </h1>
          <div className="flex items-center gap-3">
            <button className="px-5 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-full shadow-sm text-sm">
              + Create New Folder
            </button>
            <button className="px-4 py-2 border rounded-full bg-white dark:bg-neutral-800 text-sm flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m7-7H5" />
              </svg>
              Upload
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* LEFT MAIN CONTENT */}
          <div className="xl:col-span-2 space-y-6">
            {/* Folder Cards */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium">
                  <FolderIcon className="w-5 h-5 text-indigo-500" />
                  All Files
                  <ChevronDownIcon className="w-4 h-4 text-gray-500" />
                </div>
                <button className="px-3 py-2 bg-white dark:bg-neutral-800 border rounded-full text-sm">
                  Show All ▾
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {folderData.map((f) => (
                  <div
                    key={f.id}
                    className="p-4 bg-white dark:bg-neutral-950 border border-gray-100 dark:border-neutral-800 rounded-xl shadow-sm flex items-start justify-between hover:shadow-md transition"
                  >
                    <div>
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                        style={{ backgroundColor: `${f.color}22` }}
                      >
                        <FolderIcon
                          className="w-6 h-6"
                          style={{ color: f.color }}
                        />
                      </div>
                      <div className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                        {f.title}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {f.count} files
                      </div>
                    </div>

                    <div className="flex -space-x-1">
                      <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center">
                        A
                      </div>
                      <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">
                        B
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Files */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                  Recent Files
                </h3>
                <button className="text-sm text-sky-500 hover:underline">View All</button>

              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-xs text-gray-400 uppercase">
                      <th className="pb-3">Name</th>
                      <th className="pb-3">Size</th>
                      <th className="pb-3">Last Modified</th>
                      <th className="pb-3">Members</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentFiles.map((file) => (
                      <tr
                        key={file.id}
                        className="border-t border-gray-100 dark:border-neutral-800"
                      >
                        <td className="py-4 flex items-center gap-3">
                          <div className="w-8 h-8 rounded-md bg-gray-50 flex items-center justify-center">
                            <svg
                              className="w-4 h-4 text-yellow-500"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
                            </svg>
                          </div>
                          <span className="font-medium text-gray-800 dark:text-gray-100">
                            {file.name}
                          </span>
                        </td>
                        <td className="text-sm text-gray-500">{file.size}</td>
                        <td className="text-sm text-gray-500">
                          {file.modified}
                        </td>
                        <td>
                          <div className="flex -space-x-2">
                            {file.members.map((m, i) => (
                              <img
                                key={i}
                                src={`https://i.pravatar.cc/40?img=${m}`}
                                alt="mem"
                                className="w-7 h-7 rounded-full border-2 border-white"
                              />
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <aside className="space-y-6">
            {/* Storage Progress */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col items-center">
                <div style={{ width: 120, height: 120 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart
                      cx="50%"
                      cy="50%"
                      innerRadius="70%"
                      outerRadius="100%"
                      barSize={10}
                      data={radialData}
                      startAngle={90}
                      endAngle={-270}
                    >
                      <RadialBar
                        minAngle={15}
                        background
                        clockWise
                        dataKey="value"
                        cornerRadius={50}
                        fill="#6366F1"
                      />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-3 text-center">
                  <div className="text-sm text-gray-500">
                    Available Storage
                  </div>
                  <div className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                    85%
                  </div>
                  <div className="text-xs text-gray-400">130GB / 512GB</div>
                </div>
              </div>

              {/* Storage Breakdown */}
              <div className="mt-6 space-y-4">
                {storageBars.map((s, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-md flex items-center justify-center"
                        style={{ backgroundColor: `${s.iconColor}22` }}
                      >
                        <FolderIcon
                          className="w-4 h-4"
                          style={{ color: s.iconColor }}
                        />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-800 dark:text-gray-100">
                          {s.label}
                        </div>
                        <div className="text-xs text-gray-400">{s.value} GB</div>
                      </div>
                    </div>
                    <div className="w-24">
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${s.color} rounded-full`}
                          style={{ width: `${s.value}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Chart */}
            <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-sm">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
                Activity Chart
              </h4>
              <div style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer>
                  <BarChart data={activityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Bar dataKey="Media" fill="#3B82F6" />
                    <Bar dataKey="Photos" fill="#F97316" />
                    <Bar dataKey="Docs" fill="#6366F1" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 text-xs text-gray-500 flex justify-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#3B82F6]"></span> Media
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]"></span> Photos
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#6366F1]"></span> Docs
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
