import { useState, useEffect, useRef } from "react";

export default function Messages({ showInfoPanel, setShowInfoPanel }) {
  const [selectedChat, setSelectedChat] = useState(null);
  const infoRef = useRef();

const chats = [
  {
    id: 1,
    name: "Design Team",
    img: "https://i.pravatar.cc/80?u=group1",
    message: "Hey team, review the new dashboard layout 🔍",
    time: "9:36 AM",
    unread: true,
    isGroup: true,
    messages: [
      { sender: "Kilian James", avatar: "https://i.pravatar.cc/60?img=10", text: "Morning! Reviewing the new layout now.", time: "9:37 AM" },
      { sender: "Claudia Maudi", avatar: "https://i.pravatar.cc/60?img=15", text: "Looks clean! Let’s finalize colors 🎨", time: "9:38 AM" },
      { sender: "You", avatar: "https://i.pravatar.cc/60?img=5", text: "Perfect, I’ll push the latest update by 11.", time: "9:40 AM" },
      { sender: "Kilian James", avatar: "https://i.pravatar.cc/60?img=10", text: "Cool! Adding feedback in Figma comments.", time: "9:45 AM" },
      { sender: "You", avatar: "https://i.pravatar.cc/60?img=5", text: "Got it, thanks 👌", time: "9:47 AM" },
    ],
  },
  ...Array.from({ length: 14 }, (_, i) => ({
    id: i + 2,
    name: [
      "Kilian James", "Ahmed Medi", "Claudia Maudi", "Novita", "Mile Nose",
      "Ikhsan SD", "Aditya", "Alysa Ray", "Martin Lopez", "Julia Ann",
      "Harry Styles", "Emma Watson", "Sophie Turner", "Liam Diaz",
    ][i],
    img: `https://i.pravatar.cc/60?img=${i + 2}`,
    message: [
      "Typing...", "Awesome work 🔥", "Let's meet tomorrow", "Nice design 😍",
      "Thanks!", "Voice message", "Publish now", "Cool!", "Sounds good!",
      "Approved ✅", "Review complete", "On it!", "Sent docs ✅", "Ping me later",
    ][i],
    time: [
      "4:30 PM", "1:15 AM", "10:30 AM", "8:20 PM", "yesterday", "yesterday",
      "1:15 AM", "12:10 PM", "9:45 AM", "3:20 PM", "8:05 PM", "yesterday",
      "7:50 AM", "10:00 PM",
    ][i],
    unread: i % 3 === 0,
    messages: [
      { sender: "You", avatar: "https://i.pravatar.cc/60?img=5", text: "Hey there 👋", time: "10:00 AM" },
      { sender: "Them", avatar: `https://i.pravatar.cc/60?img=${i + 2}`, text: "Hi! How are you?", time: "10:01 AM" },
    ],
  })),
];


  // 🔹 Close info panel when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (infoRef.current && !infoRef.current.contains(e.target)) {
        setShowInfoPanel(false);
      }
    };
    if (showInfoPanel) document.addEventListener("mousedown", handleClickOutside);
    else document.removeEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showInfoPanel, setShowInfoPanel]);

  // 🔹 Swipe left on mobile to go back to chat list
  useEffect(() => {
    let startX = 0;
    const handleTouchStart = (e) => (startX = e.touches[0].clientX);
    const handleTouchEnd = (e) => { if (startX - e.changedTouches[0].clientX > 80) setSelectedChat(null); };
    if (selectedChat) { window.addEventListener("touchstart", handleTouchStart); window.addEventListener("touchend", handleTouchEnd); }
    return () => { window.removeEventListener("touchstart", handleTouchStart); window.removeEventListener("touchend", handleTouchEnd); };
  }, [selectedChat]);

  const handleImageError = (e) => { e.target.src = "https://via.placeholder.com/60x60?text=Img"; };

  return (
    <div className="flex flex-col md:flex-row bg-gray-50 dark:bg-neutral-950 min-h-screen relative">

      {/* -------- Chat List -------- */}
      <div className={`md:w-1/3 xl:w-1/4 border-r border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 transition-all duration-300 ${selectedChat ? "hidden md:block" : "block"}`}>
        <h2 className="text-xl font-semibold mb-3">Messages</h2>
        <input type="text" placeholder="Search..." className="w-full bg-gray-100 dark:bg-neutral-800 rounded-lg px-4 py-2 mb-4 outline-none text-sm" />
        <div className="flex flex-col gap-2 overflow-y-auto h-[calc(100vh-180px)]">
          {chats.map((chat) => (
            <div key={chat.id} onClick={() => setSelectedChat(chat)} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${selectedChat?.id === chat.id ? "bg-accent text-white" : "hover:bg-gray-100 dark:hover:bg-neutral-800"}`}>
              <img src={chat.img} onError={handleImageError} alt={chat.name} className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1">
                <h3 className="font-semibold text-sm truncate">{chat.name}</h3>
                <p className={`text-xs truncate ${selectedChat?.id === chat.id ? "text-white/80" : "text-gray-500 dark:text-gray-400"}`}>{chat.message}</p>
              </div>
              <div className="text-xs text-gray-400 text-right">
                {chat.time}
                {chat.unread && <span className="ml-2 inline-block w-2 h-2 bg-accent rounded-full"></span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* -------- Chat Window -------- */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${!selectedChat && "hidden md:flex"}`}>
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <img src={selectedChat.img} onError={handleImageError} alt={selectedChat.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100">{selectedChat.name}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{selectedChat.isGroup ? "Team chat active now" : "Online"}</p>
                </div>
              </div>
              <button onClick={() => setShowInfoPanel(true)} className="hidden md:inline text-gray-500 hover:text-accent text-lg"></button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-5 space-y-5 overflow-y-auto bg-gray-50 dark:bg-neutral-950 pb-24">
              {selectedChat.messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-2 ${msg.sender === "You" ? "justify-end" : "justify-start"}`}>
                  {msg.sender !== "You" && <img src={msg.avatar} onError={handleImageError} alt={msg.sender} className="w-8 h-8 rounded-full object-cover" />}
                  <div className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl shadow-sm text-sm ${msg.sender === "You" ? "bg-accent text-white rounded-br-none" : "bg-white dark:bg-neutral-800 text-gray-900 dark:text-gray-100 rounded-bl-none"}`}>
                    <p>{msg.text}</p>
                    <p className="text-[10px] text-gray-400 mt-1 text-right">{msg.time}</p>
                  </div>
                  {msg.sender === "You" && <img src={msg.avatar} onError={handleImageError} alt="You" className="w-8 h-8 rounded-full object-cover" />}
                </div>
              ))}
            </div>

            {/* Chat Input */}
            {selectedChat && (
              <div className="fixed bottom-0 left-0 right-0 md:left-[calc(33.333%+1.25rem)] xl:left-[calc(25%+1.25rem)] z-20 p-4 border-t border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <div className="max-w-full md:max-w-none mx-auto flex items-center gap-3">
                  <input type="text" placeholder="Type a message..." className="flex-1 bg-gray-100 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-accent text-sm" />
                  <button className="bg-accent text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition">Send</button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">Select a chat to start messaging 💬</div>
        )}
      </div>

      {/* -------- Info Panel -------- */}
<div
  ref={infoRef}
  className={`fixed top-0 right-0 z-50 w-72 h-full bg-white dark:bg-neutral-900 border-l border-gray-200 dark:border-neutral-800 p-5 transform transition-transform duration-300 ease-in-out overflow-y-auto
    ${showInfoPanel ? "translate-x-0" : "translate-x-full"}
  `}
>
  <div className="text-center">
    <img
      src="https://i.pravatar.cc/80?img=5"
      onError={handleImageError}
      alt="Profile"
      className="w-20 h-20 rounded-full mx-auto mb-3"
    />
    <h3 className="font-semibold">Kilian James</h3>
    <p className="text-sm text-gray-500">@killian_james</p>
  </div>

  <div className="mt-6">
    <h4 className="font-semibold mb-2">Attachments</h4>
    <div className="space-y-2 text-sm">
      <p>📁 dashboard_design.fig</p>
      <p>🧾 client_notes.txt</p>
      <p>📂 project_brief.pdf</p>
      <p>🖼️ logo_assets.svg</p>
      <p className="text-accent cursor-pointer mt-2">View all</p>
    </div>
  </div>

  <div className="mt-6">
    <h4 className="font-semibold mb-2">Members</h4>
    <div className="flex -space-x-2">
      {[1, 2, 3, 4].map((i) => (
        <img
          key={i}
          src={`https://i.pravatar.cc/40?img=${i}`}
          onError={handleImageError}
          alt="member"
          className="w-8 h-8 rounded-full border-2 border-white dark:border-neutral-900"
        />
      ))}
    </div>
  </div>
</div>
    </div>

  );
}