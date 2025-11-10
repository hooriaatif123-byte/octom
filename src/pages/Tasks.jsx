import React, { useState } from "react";
import { PlusIcon, EllipsisHorizontalIcon, PaperClipIcon, ChatBubbleLeftEllipsisIcon } from "@heroicons/react/24/solid";

const columns = [
  { id: "backlog", title: "Backlog", color: "bg-purple-100 text-purple-700" },
  { id: "todo", title: "To Do", color: "bg-sky-100 text-sky-700" },
  { id: "progress", title: "In Progress", color: "bg-orange-100 text-orange-700" },
  { id: "review", title: "Review", color: "bg-blue-100 text-blue-700" },
];

const tasks = {
  backlog: [
    {
      id: 1,
      tag: "Design",
      tagColor: "bg-indigo-100 text-indigo-600",
      title: "Create styleguide foundation",
      desc: "Create content for peceland App",
      date: "Aug 20, 2021",
      members: [1, 2, 3],
      progress: "0/8",
      image:"https://picsum.photos/seed/1/400/200",
    },
    {
      id: 2,
      tag: "Research",
      tagColor: "bg-sky-100 text-sky-700",
      title: "Copywriting Content",
      desc: "Create content for peceland App",
      date: "Aug 20, 2021",
      members: [4, 5, 6],
      progress: "0/8",
      image: "https://picsum.photos/seed/2/400/200",
    },
    {
      id: 3,
      tag: "Planning",
      tagColor: "bg-orange-100 text-orange-700",
      title: "Update requirement list",
      desc: "Create content for peceland App",
      date: "Sep 20, 2021",
      comments: 4,
      files: 11,
      image: "https://picsum.photos/seed/3/400/200",
    },
  ],
  todo: [
    {
      id: 4,
      tag: "Research",
      tagColor: "bg-sky-100 text-sky-700",
      title: "Auditing information architecture",
      desc: "Create content for peceland App",
      date: "Aug 20, 2021",
      members: [7, 8],
      progress: "0/8",
      image:  "https://picsum.photos/seed/4/400/200",
    },
    {
      id: 5,
      tag: "Content",
      tagColor: "bg-yellow-100 text-yellow-700",
      title: "Update support documentation",
      desc: "Create content for peceland App",
      date: "Aug 16, 2021",
      members: [9, 10, 11],
      progress: "0/8",
      image:  "https://picsum.photos/seed/5/400/200",
    },
  ],
  progress: [
    {
      id: 6,
      tag: "Planning",
      tagColor: "bg-orange-100 text-orange-700",
      title: "Listing deliverables checklist",
      desc: "Create content for peceland App",
      date: "Sep 20, 2021",
      comments: 4,
      files: 11,
      image: "https://picsum.photos/seed/6/400/200",
    },
    {
      id: 7,
      tag: "Research",
      tagColor: "bg-sky-100 text-sky-700",
      title: "Qualitative research planning",
      desc: "Create content for peceland App",
      date: "Aug 20, 2021",
      members: [12, 13],
      progress: "0/8",
      image:  "https://picsum.photos/seed/77/400/200",
    },
  ],
  review: [
    {
      id: 8,
      tag: "Content",
      tagColor: "bg-yellow-100 text-yellow-700",
      title: "Design System",
      desc: "Create content for peceland App",
      date: "Aug 16, 2021",
      members: [14, 15],
      progress: "0/8",
      image: "https://picsum.photos/seed/8/400/200",
    },
    {
      id: 9,
      tag: "Design",
      tagColor: "bg-indigo-100 text-indigo-600",
      title: "High fidelity UI Desktop",
      desc: "Create content for peceland App",
      date: "Aug 20, 2021",
      members: [16, 17],
      progress: "0/8",
      image: "https://picsum.photos/seed/9/400/200",
    },
    {
      id: 10,
      tag: "Content",
      tagColor: "bg-yellow-100 text-yellow-700",
      title: "Listing deliverables checklist",
      desc: "Create content for peceland App",
      date: "Sep 20, 2021",
      comments: 4,
      files: 11,
      image: "https://picsum.photos/seed/10/400/200",
    },
  ],
};

// Top header members
const members = Array.from({ length: 8 }, (_, i) => `https://i.pravatar.cc/40?img=${i + 10}`);

export default function Tasks() {
  const [showChat, setShowChat] = useState(true);

  // Fallback image for broken images
  const handleImageError = (e) => {
    e.target.src = "https://via.placeholder.com/800x400?text=Image+Not+Available";
  };

  return (
    <div className="bg-gray-50 dark:bg-neutral-950 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-[1400px] mx-auto flex flex-col xl:flex-row gap-6">
        {/* MAIN TASK AREA */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
              <span>🔥</span> Task
            </h1>
            <div className="flex items-center -space-x-3">
              {members.slice(0, 5).map((m, i) => (
                <img
                  key={i}
                  src={m}
                  onError={handleImageError}
                  className="w-8 h-8 rounded-full border-2 border-white dark:border-neutral-800"
                  alt="member"
                />
              ))}
              <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 text-xs flex items-center justify-center">
                +6
              </div>
              <button className="ml-3 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <PlusIcon className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Task Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {columns.map((col) => (
              <div key={col.id} className="space-y-4">
                {/* Column Header */}
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                    {col.title}
                  </h2>
                  <div className="flex items-center gap-2">
                    <EllipsisHorizontalIcon className="w-5 h-5 text-gray-400" />
                    <button className="w-6 h-6 bg-gray-100 rounded-md flex items-center justify-center">
                      <PlusIcon className="w-3 h-3 text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Task Cards */}
                {tasks[col.id].map((task) => (
                  <div
                    key={task.id}
                    className="bg-white dark:bg-neutral-900 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-neutral-800"
                  >
                    {task.image && (
                      <img
                        src={task.image}
                        onError={handleImageError}
                        alt={task.title}
                        className="rounded-lg mb-3 w-full h-32 object-cover"
                      />
                    )}
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-md ${task.tagColor}`}
                    >
                      {task.tag}
                    </span>
                    <h3 className="mt-2 font-semibold text-gray-800 dark:text-gray-100 text-sm leading-tight">
                      {task.title}
                    </h3>
                    <p className="text-xs text-gray-400">{task.desc}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-gray-500 bg-gray-50 dark:bg-neutral-800 px-2 py-1 rounded-md">
                        {task.date}
                      </span>
                      {task.members && (
                        <div className="flex -space-x-2">
                          {task.members.map((m) => (
                            <img
                              key={m}
                              src={`https://i.pravatar.cc/40?img=${m + 10}`} // shifted +10 for valid images
                              onError={handleImageError}
                              alt="avatar"
                              className="w-5 h-5 rounded-full border-2 border-white"
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {task.comments && (
                      <div className="flex items-center justify-between text-xs text-gray-400 mt-3">
                        <div className="flex items-center gap-1">
                          <ChatBubbleLeftEllipsisIcon className="w-4 h-4" />
                          {task.comments} Comment
                        </div>
                        <div className="flex items-center gap-1">
                          <PaperClipIcon className="w-4 h-4" /> {task.files} file
                        </div>
                      </div>
                    )}

                    {task.progress && (
                      <div className="flex items-center justify-end text-xs text-gray-400 mt-2">
                        {task.progress}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT CHAT PANEL */}
        <aside
          className={`xl:w-80 bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-800 p-4 flex flex-col transition-all duration-300 ${
            showChat ? "block" : "hidden xl:block"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Member (25)
            </h3>
            <a className="text-xs text-sky-500 hover:underline">View All</a>
          </div>
          <div className="flex -space-x-3 mb-5">
            {members.slice(0, 7).map((m, i) => (
              <img
                key={i}
                src={m}
                onError={handleImageError}
                alt="member"
                className="w-8 h-8 rounded-full border-2 border-white"
              />
            ))}
          </div>

          <div className="text-sm text-gray-500 font-semibold mb-3">
            Group Chat
          </div>

          <div className="space-y-3 text-xs overflow-y-auto flex-1 pr-2">
            <div className="flex items-start gap-2">
              <img
                src="https://i.pravatar.cc/40?img=30"
                onError={handleImageError}
                className="w-6 h-6 rounded-full"
                alt=""
              />
              <div>
                <div className="bg-gray-100 dark:bg-neutral-800 rounded-xl px-3 py-2">
                  Hello! 👋
                </div>
                <span className="text-[10px] text-gray-400 ml-2">08:03 am</span>
              </div>
            </div>

            <div className="flex items-start justify-end gap-2">
              <div>
                <div className="bg-blue-500 text-white rounded-xl px-3 py-2">
                  Hi, Everyone 🙌
                </div>
                <span className="text-[10px] text-gray-400 ml-2">08:04 am</span>
              </div>
              <img
                src="https://i.pravatar.cc/40?img=33"
                onError={handleImageError}
                className="w-6 h-6 rounded-full"
                alt=""
              />
            </div>

            <div className="flex items-start gap-2">
              <img
                src="https://i.pravatar.cc/40?img=40"
                onError={handleImageError}
                className="w-6 h-6 rounded-full"
                alt=""
              />
              <div>
                <div className="bg-gray-100 dark:bg-neutral-800 rounded-xl px-3 py-2">
                  How are you, What did you do everyone
                </div>
                <span className="text-[10px] text-gray-400 ml-2">08:03 am</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <img
                src="https://i.pravatar.cc/40?img=31"
                onError={handleImageError}
                className="w-6 h-6 rounded-full"
                alt=""
              />
              <div>
                <div className="bg-gray-100 dark:bg-neutral-800 rounded-xl px-3 py-2">
                  Good ✌️
                </div>
                <span className="text-[10px] text-gray-400 ml-2">08:05 am</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <img
                src="https://i.pravatar.cc/40?img=41"
                onError={handleImageError}
                className="w-6 h-6 rounded-full"
                alt=""
              />
              <div className="bg-gray-100 dark:bg-neutral-800 rounded-xl px-3 py-2 flex items-center gap-2">
                🔊 <span className="text-gray-400 text-[10px]">1:25</span>
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <input
              placeholder="write here..."
              className="w-full bg-gray-50 dark:bg-neutral-800 rounded-full px-3 py-2 text-xs outline-none"
            />
            <button className="text-blue-500 text-sm font-semibold">...</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
