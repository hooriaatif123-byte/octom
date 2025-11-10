import React from "react";

export default function RightPanel() {
  const messages = [
    {
      name: "Cris Morich",
      text: "Hi Angelina! How are You?",
      img: "https://i.pravatar.cc/40?img=3",
    },
    {
      name: "Charmie",
      text: "Do you need that design?",
      img: "https://i.pravatar.cc/40?img=5",
    },
    {
      name: "Jason Mandala",
      text: "What is the price of hourly...",
      img: "https://i.pravatar.cc/40?img=8",
    },
    {
      name: "Charlie Chu",
      text: "Awesome design!!",
      img: "https://i.pravatar.cc/40?img=10",
    },
  ];

  const team = [
    "https://i.pravatar.cc/30?img=1",
    "https://i.pravatar.cc/30?img=2",
    "https://i.pravatar.cc/30?img=3",
    "https://i.pravatar.cc/30?img=4",
  ];

  return (
    <aside className="w-80 bg-white dark:bg-neutral-900 border-l border-gray-200 dark:border-neutral-800 p-5 hidden xl:block">
      {/* Today's Schedule */}
      <section>
        <h2 className="text-lg font-semibold mb-2">Today's Schedule</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          30 minute call with Client
        </p>
        <div className="mt-3 bg-accent text-white rounded-xl p-4 flex items-center justify-between shadow-md">
          <div>
            <h3 className="font-semibold">Project Discovery Call</h3>
            <div className="flex -space-x-2 mt-2">
              {team.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="team member"
                  className="w-8 h-8 rounded-full border-2 border-white"
                />
              ))}
              <span className="bg-white text-blue-600 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white">
                R
              </span>
            </div>
          </div>
          <div className="text-sm font-semibold">28:35</div>
        </div>
      </section>

      {/* Messages */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold mb-3">Messages</h2>
        <div className="flex flex-col gap-4">
          {messages.map((msg, i) => (
            <div key={i} className="flex items-center gap-3">
              <img
                src={msg.img}
                alt={msg.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="font-medium">{msg.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate w-44">
                  {msg.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
{/* ---------------- New Task ---------------- */}
<section className="mt-8">
  <h2 className="text-lg font-semibold mb-2">New Task</h2>

  <input
    type="text"
    placeholder="Create new task"
    className="w-full bg-gray-100 dark:bg-neutral-800 rounded-xl px-4 py-2 mb-3 outline-none border border-gray-200 dark:border-neutral-700"
  />

  {/* Emoji slider box */}
  <div className="bg-gray-100 dark:bg-neutral-800 rounded-xl px-3 py-2 flex items-center justify-between">
    {/* Left arrow */}
    <button
      className="w-7 h-7 flex items-center justify-center rounded-full bg-white dark:bg-neutral-700 shadow hover:scale-105 transition"
      onClick={() => {
        const list = document.getElementById("emojiSlider");
        list.scrollBy({ left: -80, behavior: "smooth" });
      }}
    >
      <i className="fa-solid fa-chevron-left text-gray-600 text-sm"></i>
    </button>

    {/* Emojis row */}
    <div
      id="emojiSlider"
      className="flex gap-3 overflow-x-hidden scroll-smooth text-xl mx-2"
    >
      {["🎉", "🔥", "😍", "😎", "😁", "😊", "🤩", "💪", "🎯", "🚀"].map((emoji, i) => (
        <span
          key={i}
          className="cursor-pointer hover:scale-125 transition-transform"
        >
          {emoji}
        </span>
      ))}
    </div>

    {/* Right arrow */}
    <button
      className="w-7 h-7 flex items-center justify-center rounded-full bg-white dark:bg-neutral-700 shadow hover:scale-105 transition"
      onClick={() => {
        const list = document.getElementById("emojiSlider");
        list.scrollBy({ left: 80, behavior: "smooth" });
      }}
    >
      <i className="fa-solid fa-chevron-right text-gray-600 text-sm"></i>
    </button>
  </div>

  <button className="w-full bg-accent text-white py-2 rounded-lg font-medium hover:opacity-90 transition mt-4">
    Create New
  </button>

  {/* Collaborators */}
  <div className="mt-4 flex -space-x-2">
    {team.slice(0, 2).map((img, i) => (
      <img
        key={i}
        src={img}
        alt="collab"
        className="w-8 h-8 rounded-full border-2 border-white"
      />
    ))}
    <button className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center border-2 border-white">
      +
    </button>
  </div>
</section>
    </aside>
  );
}   
