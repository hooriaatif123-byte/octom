import React, { useEffect, useRef, useState } from "react";

const TABS = [
  "My details",
  "Profile",
  "Password",
  "Team",
  "Plan",
  "Billing",
  "Email",
  "Notifications",
];

const defaultData = {
  firstName: "Killan",
  lastName: "James",
  email: "killanjames@gmail.com",
  role: "Product Designer",
  bio: "I design clean, useful interfaces.",
  avatar: "https://i.pravatar.cc/120?img=5",
  banner:
    "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80",
};

export default function Settings() {
  const [saved, setSaved] = useState(() => {
    try {
      const raw = localStorage.getItem("octom_settings");
      return raw ? JSON.parse(raw) : defaultData;
    } catch {
      return defaultData;
    }
  });

  const [form, setForm] = useState({ ...saved });
  const [activeTab, setActiveTab] = useState("My details");
  const [bannerDrag, setBannerDrag] = useState(false);
  const bannerInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  useEffect(() => {
    setForm({ ...saved });
  }, [saved]);

  const handleField = (key) => (e) =>
    setForm((p) => ({ ...p, [key]: e.target.value }));

  const handleAvatarChange = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setForm((p) => ({ ...p, avatar: url }));
  };

  const handleBannerChange = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setForm((p) => ({ ...p, banner: url }));
  };

  const handleBannerDrop = (e) => {
    e.preventDefault();
    setBannerDrag(false);
    const f = e.dataTransfer.files && e.dataTransfer.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setForm((p) => ({ ...p, banner: url }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem("octom_settings", JSON.stringify(form));
      setSaved({ ...form });
      alert("Saved ✓ (persisted to localStorage)");
    } catch {
      alert("Save failed");
    }
  };

  const handleCancel = () => {
    setForm({ ...saved });
  };

  const [passwords, setPasswords] = useState({ old: "", newp: "", confirm: "" });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-950 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto w-full">
        {/* Top bar */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100">
              Settings
            </h1>
          </div>

          <div className="hidden sm:flex gap-3 items-center">
            <button
              onClick={handleCancel}
              className="px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-md bg-violet-600 hover:bg-violet-700 text-white text-sm shadow"
            >
              Save
            </button>
          </div>
        </div>

        {/* Banner + Avatar */}
        <div className="relative rounded-lg overflow-hidden mb-6 w-full">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setBannerDrag(true);
            }}
            onDragLeave={() => setBannerDrag(false)}
            onDrop={handleBannerDrop}
            className={`w-full h-40 sm:h-44 md:h-56 bg-gray-100 dark:bg-neutral-800 flex items-center justify-center transition-all ${
              bannerDrag ? "opacity-80" : ""
            }`}
            style={{
              backgroundImage: `url("${form.banner || defaultData.banner}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <input
              ref={bannerInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleBannerChange}
            />
            {bannerDrag && (
              <div className="bg-black/25 rounded-md px-4 py-2 text-white">Drop to upload banner</div>
            )}
          </div>

          {/* Avatar */}
          <div className="absolute left-4 sm:left-6 top-24 sm:top-28 md:top-32 flex items-start">
            <div className="relative -mt-16 sm:-mt-20 w-28 sm:w-32 h-28 sm:h-32">
              <div className="w-full h-full rounded-full border-4 border-white dark:border-neutral-900 overflow-hidden bg-gray-100">
                <img
                  src={form.avatar || defaultData.avatar}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mobile Save/Cancel */}
          <div className="sm:hidden fixed right-4 bottom-6 z-40 flex gap-2">
            <button
              onClick={handleCancel}
              className="px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 rounded-md bg-violet-600 hover:bg-violet-700 text-white text-sm shadow"
            >
              Save
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-gray-100 dark:border-neutral-800 shadow-sm overflow-hidden w-full max-w-full">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-neutral-800 overflow-x-auto">
            <div className="flex items-center gap-6 whitespace-nowrap">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`text-sm pb-2 ${
                    activeTab === t
                      ? "text-violet-700 border-b-2 border-violet-500 font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 w-full max-w-full">
            {activeTab === "My details" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 w-full max-w-full">
                {/* Left column */}
                <div className="lg:col-span-2 space-y-6 w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                    <label className="block w-full">
                      <div className="text-xs text-gray-500 mb-2">First name</div>
                      <input
                        value={form.firstName}
                        onChange={handleField("firstName")}
                        className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm"
                      />
                    </label>
                    <label className="block w-full">
                      <div className="text-xs text-gray-500 mb-2">Last name</div>
                      <input
                        value={form.lastName}
                        onChange={handleField("lastName")}
                        className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm"
                      />
                    </label>
                  </div>

                  <div className="w-full">
                    <div className="text-xs text-gray-500 mb-2">Email</div>
                    <input
                      value={form.email}
                      onChange={handleField("email")}
                      className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm"
                    />
                  </div>

                  {/* Banner upload */}
                  <div className="w-full">
                    <div className="text-xs text-gray-500 mb-2">Cover (banner)</div>
                    <div
                      onClick={() => bannerInputRef.current && bannerInputRef.current.click()}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setBannerDrag(true);
                      }}
                      onDragLeave={() => setBannerDrag(false)}
                      onDrop={handleBannerDrop}
                      className={`w-full rounded-lg border border-dashed p-6 text-center cursor-pointer ${
                        bannerDrag
                          ? "border-violet-400 bg-violet-50/40"
                          : "border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950"
                      }`}
                    >
                      <input
                        ref={bannerInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleBannerChange}
                      />
                      <div className="text-sm text-gray-500">
                        Click to upload or drag and drop
                        <div className="text-xs text-gray-400 mt-2">
                          SVG, PNG, JPG or GIF (max. 800x400px)
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Role + Bio */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                    <label>
                      <div className="text-xs text-gray-500 mb-2">Role</div>
                      <select
                        value={form.role}
                        onChange={handleField("role")}
                        className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm"
                      >
                        <option>Product Designer</option>
                        <option>Frontend Developer</option>
                        <option>Project Manager</option>
                        <option>Marketing</option>
                      </select>
                    </label>
                    <label>
                      <div className="text-xs text-gray-500 mb-2">Public profile</div>
                      <div className="text-sm text-gray-500">Visible to everyone</div>
                    </label>
                  </div>

                  <div>
                    <div className="text-xs text-gray-500 mb-2">Bio</div>
                    <textarea
                      value={form.bio}
                      onChange={handleField("bio")}
                      rows={4}
                      className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm"
                    />
                  </div>
                </div>

                {/* Right column */}
                <div className="lg:col-span-1 mt-6 lg:mt-0 space-y-4 w-full max-w-full">
                  <div className="bg-gray-50 dark:bg-neutral-900 rounded-lg p-4 border border-gray-100 dark:border-neutral-800 w-full max-w-full">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden">
                        <img src={form.avatar} alt="avatar" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-800 dark:text-gray-100">
                          {form.firstName} {form.lastName}
                        </div>
                        <div className="text-xs text-gray-500">{form.email}</div>
                      </div>
                    </div>

                    <div className="mt-4 text-sm text-gray-600">
                      <div className="text-xs text-gray-500">Attachments</div>
                      <div className="mt-2 text-sm text-gray-700 dark:text-gray-200">
                        Very important file.fig
                      </div>
                      <div className="mt-1 text-sm text-gray-500">7.5 MB • Feb 25, 2022</div>
                      <div className="mt-3">
                        <button className="text-sm text-sky-500">View all</button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-neutral-900 rounded-lg border border-gray-100 dark:border-neutral-800 p-4 w-full max-w-full">
                    <div className="text-xs text-gray-500">Role</div>
                    <div className="mt-2 font-medium">{form.role}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Other tabs */}
            {activeTab === "Profile" && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Profile settings</h3>
                <p className="text-sm text-gray-500">
                  This tab is a sample. You can expand with social links, portfolio, location, etc.
                </p>
              </div>
            )}

            {activeTab === "Password" && (
              <div className="max-w-lg w-full">
                <h3 className="text-lg font-semibold mb-3">Change Password</h3>
                <div className="space-y-3">
                  <input
                    type="password"
                    placeholder="Current password"
                    value={passwords.old}
                    onChange={(e) => setPasswords((p) => ({ ...p, old: e.target.value }))}
                    className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm"
                  />
                  <input
                    type="password"
                    placeholder="New password"
                    value={passwords.newp}
                    onChange={(e) => setPasswords((p) => ({ ...p, newp: e.target.value }))}
                    className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm"
                  />
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    value={passwords.confirm}
                    onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))}
                    className="w-full px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-sm"
                  />
                  <div className="flex gap-3 mt-2">
                    <button className="px-3 py-2 rounded-md bg-violet-600 text-white text-sm">Update</button>
                    <button className="px-3 py-2 rounded-md border border-gray-200 dark:border-neutral-800 bg-white text-sm">Cancel</button>
                  </div>
                </div>
              </div>
            )}

            {/* Remaining tabs like Team, Plan, Billing, Email, Notifications */}
            {activeTab === "Team" && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Team</h3>
                <p className="text-sm text-gray-500">Invite teammates, manage roles and membership.</p>
              </div>
            )}

            {activeTab === "Plan" && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Plan & Billing</h3>
                <p className="text-sm text-gray-500">Current plan, invoices, and upgrade options.</p>
              </div>
            )}

            {activeTab === "Billing" && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Billing</h3>
                <p className="text-sm text-gray-500">Payment methods and billing address.</p>
              </div>
            )}

            {activeTab === "Email" && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Email preferences</h3>
                <p className="text-sm text-gray-500">Choose how we send you notifications via email.</p>
              </div>
            )}

            {activeTab === "Notifications" && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Notifications</h3>
                <p className="text-sm text-gray-500">Configure your push and in-app notifications.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
