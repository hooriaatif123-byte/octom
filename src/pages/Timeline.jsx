// src/pages/Timeline.jsx
import React, { useState } from "react";

const leftItems = [
  { id: 1, title: "UX Research", children: [], icon: "plus" },
  { id: 2, title: "Information Architecture", children: [], icon: "plus" },
  {
    id: 3,
    title: "Design Phase",
    children: ["Build Wireframe", "User Interface Design"],
    icon: "minus",
  },
  { id: 4, title: "Prototyping", children: [], icon: "plus" },
  {
    id: 5,
    title: "Development",
    children: ["Back-End Dev..", "Front-End Dev.."],
    icon: "minus",
  },
];

const bars = [
  { id: 1, row: 1, col: 4, span: 3, label: "Profile", color: "from-indigo-500 to-indigo-400", pct: 48 },
  { id: 2, row: 2, col: 3, span: 2, label: "Login", color: "from-emerald-400 to-emerald-300", pct: 48 },
  { id: 3, row: 3, col: 8, span: 2, label: "Our Portfolio", color: "from-sky-500 to-sky-300", pct: 63 },
  { id: 4, row: 1, col: 11, span: 2, label: "Menu", color: "from-emerald-400 to-emerald-300", pct: 54 },
  { id: 5, row: 2, col: 13, span: 2, label: "Services", color: "from-orange-400 to-orange-300", pct: 54 },
  { id: 6, row: 4, col: 16, span: 2, label: "Settings", color: "from-sky-500 to-sky-300", pct: 39 },
  { id: 7, row: 3, col: 15, span: 2, label: "Homepage", color: "from-emerald-400 to-emerald-300", pct: 48 },
  { id: 8, row: 2, col: 7, span: 2, label: "Testimonials", color: "from-indigo-500 to-indigo-400", pct: 69 },
];

function ChartSpark() {
  return (
    <svg viewBox="0 0 200 80" className="w-full h-auto">
      <defs>
        <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#5b6ef7" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#5b6ef7" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M10 50 C40 30, 60 10, 90 30 C120 50, 140 20, 180 30"
        fill="none"
        stroke="#5b6ef7"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="0" y="0" width="200" height="80" fill="url(#g1)" opacity="0.2" />
      <circle cx="180" cy="30" r="4.5" fill="#fff" stroke="#5b6ef7" strokeWidth="3" />
    </svg>
  );
}

export default function Timeline() {
  const [showPopup, setShowPopup] = useState(true);

  return (
    <div className="w-full min-h-screen p-4 sm:p-6 lg:p-8 bg-[#f3f6fa] dark:bg-neutral-900">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          <h1 className="text-xl sm:text-2xl font-semibold text-[#1f2d4b] dark:text-white">Timeline</h1>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button className="px-3 py-1 text-xs sm:text-sm rounded-full border border-[#e6e9f2] bg-white text-[#566179]">
              Today
            </button>
            <div className="px-3 py-1 rounded-full border border-[#e6e9f2] bg-white text-xs sm:text-sm text-[#6b7280]">
              ‹ June, 20,2022 ›
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="px-3 py-2 text-sm rounded-lg bg-[#1fa1ff] text-white w-fit">
            + Invite
          </button>
          <div className="flex items-center -space-x-2">
            <img src="https://i.pravatar.cc/32?img=11" className="w-8 h-8 rounded-full border-2 border-white" alt="" />
            <img src="https://i.pravatar.cc/32?img=12" className="w-8 h-8 rounded-full border-2 border-white" alt="" />
            <div className="w-8 h-8 rounded-full bg-[#d6e6ff] text-[#2b6de9] flex items-center justify-center text-xs font-semibold border-2 border-white">+5</div>
          </div>
        </div>
      </div>

      {/* Week labels */}
      <div className="hidden xl:flex gap-6 items-center text-sm text-[#94a0b6] mb-4 select-none overflow-x-auto">
        {Array.from({ length: 18 }).map((_, i) => (
          <div key={i} className="w-20 text-center flex-shrink-0">S {String(i + 4).padStart(2, "0")}</div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Tasks */}
        <div className="w-full lg:w-72 flex-shrink-0 space-y-5 order-2 lg:order-1">
          {leftItems.map((it) => (
            <div key={it.id} className="bg-white dark:bg-neutral-800 rounded-xl p-4 border border-[#eef2f7]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-[#eef2ff] text-[#4750f7] grid place-items-center font-semibold">
                    +
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-semibold text-[#1f2d4b] dark:text-white">
                      {it.title}
                    </div>
                    {it.children?.length > 0 && (
                      <div className="text-xs text-[#94a0b6] mt-1">{it.children[0]}</div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <img src="https://i.pravatar.cc/30?img=3" className="w-6 sm:w-7 h-6 sm:h-7 rounded-full" alt="" />
                  <img src="https://i.pravatar.cc/30?img=4" className="w-6 sm:w-7 h-6 sm:h-7 rounded-full" alt="" />
                  <div className="text-[#94a0b6] text-sm sm:text-base">&middot;&middot;&middot;</div>
                </div>
              </div>

              {it.children?.length > 0 && (
                <div className="mt-4 text-sm text-[#6b7280] space-y-2">
                  {it.children.map((c, idx) => (
                    <div key={idx} className="pl-2">{c}</div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Timeline area */}
        <div className="flex-1 overflow-x-auto no-scrollbar order-1 lg:order-2">
          <div className="min-w-[1000px] sm:min-w-[1200px] md:min-w-[1400px] relative">
            {/* Grid lines */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="h-full flex">
                {Array.from({ length: 18 }).map((_, i) => (
                  <div key={i} className={`w-20 border-r ${i % 2 === 0 ? "border-transparent" : "border-[#eef5fb]"}`} />
                ))}
              </div>
            </div>

            {/* Bars */}
            <div className="relative pt-2 pb-20">
              {Array.from({ length: 6 }).map((_, r) => (
                <div key={r} className="h-24 sm:h-28 border-b border-transparent" />
              ))}

              {bars.map((b) => {
                const left = `${(b.col - 1) * (100 / 18)}%`;
                const width = `${(b.span * (100 / 18))}%`;
                return (
                  <div
                    key={b.id}
                    className="absolute top-8"
                    style={{
                      left,
                      width,
                      transform: `translateY(${(b.row - 1) * 100}px)`,
                    }}
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div
                        className="rounded-full px-3 sm:px-4 py-1.5 sm:py-2 shadow-md text-white text-xs sm:text-sm font-semibold"
                        style={{
                          background: `linear-gradient(90deg, ${getCssFromTailwind(b.color)[0]}, ${getCssFromTailwind(b.color)[1]})`,
                          boxShadow: "0 6px 20px rgba(80,90,150,0.08)",
                        }}
                      >
                        <span className="inline-flex items-center gap-1 sm:gap-2">
                          <span className="w-2 h-2 rounded-full bg-white/30 inline-block" />
                          {b.label}
                        </span>
                      </div>

                      <div className="rounded-full bg-white px-2 sm:px-3 py-0.5 sm:py-1 text-xs sm:text-sm font-medium shadow-sm min-w-[44px] sm:min-w-[56px]">
                        <span className="text-[#334155]">{b.pct}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Popup card */}
              {showPopup && (
                <div
                  className="absolute bg-white rounded-xl shadow-2xl p-4 sm:p-6 w-64 sm:w-80"
                  style={{
                    left: "45%",
                    top: "100px",
                    transform: "translateX(-50%)",
                    borderRadius: 14,
                    boxShadow: "0 10px 40px rgba(18,40,80,0.08)",
                  }}
                >
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <h3 className="text-base sm:text-lg font-semibold text-[#0b2546]">Complete Task</h3>
                    <button
                      className="text-xs text-[#94a0b6] px-2 py-1 rounded-full"
                      onClick={() => setShowPopup(false)}
                    >
                      ✕
                    </button>
                  </div>

                  <div className="mb-2">
                    <ChartSpark />
                  </div>

                  <div className="flex items-center justify-between text-[10px] sm:text-xs text-[#94a0b6] mt-3 sm:mt-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      {[67, 73, 53, 47, 39, 27].map((n, i) => (
                        <div key={i}>{n}</div>
                      ))}
                    </div>
                    <div>27</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

function getCssFromTailwind(name) {
  if (!name) return ["#6366f1", "#8b97ff"];
  if (name.includes("indigo")) return ["#6366f1", "#818cf8"];
  if (name.includes("emerald")) return ["#10b981", "#6ee7b7"];
  if (name.includes("sky")) return ["#0ea5e9", "#67e8f9"];
  if (name.includes("orange")) return ["#fb923c", "#ffb285"];
  return ["#9ca3ff", "#c7d2ff"];
}
