import { UserData } from "../context/UserContext";
import React, { useState } from "react";

const Profile = () => {
  const { user, isAuth, logoutUser, updateProfile } = UserData();

  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState(user?.name || "");

  const handleUpdate = () => {
    updateProfile(newName, null);
    setShowModal(false);
  };

  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    if (file) {
      updateProfile(user.name, file);
    }
  };

  const editHandler = () => {
    const newName = prompt("Enter new name:", user.name);
    if (newName && newName !== user.name) {
      updateProfile(newName, null);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f172a]">
      {isAuth && user ? (
        <div className="bg-[#1e293b] p-8 rounded-3xl border border-cyan-500/30 w-full max-w-md text-center transform transition duration-500">
          {/* Profile Picture Section */}
          <div className="relative inline-block mb-6">
            <div className="w-28 h-28 rounded-full border-4 border-cyan-400 p-1 shadow-[0_0_20px_rgba(34,211,238,0.5)]">
              <img
                src={
                  user.profilePic ||
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                }
                alt="Profile"
                className="w-full h-full rounded-full object-cover bg-gray-700"
              />
            </div>
            {/* Image Upload Icon Placeholder */}
            <label className="absolute bottom-1 right-1 bg-cyan-500 p-2 rounded-full cursor-pointer hover:bg-cyan-400 transition shadow-lg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <input
                type="file"
                className="hidden"
                onChange={changeImageHandler}
                accept="image/*"
              />
            </label>
          </div>

          <h2 className="text-3xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wide">
            User Profile
          </h2>
          <div className="h-1 w-20 bg-cyan-500 mx-auto mb-6 rounded-full opacity-50 shadow-[0_0_10px_#22d3ee]"></div>

          <div className="space-y-4 text-left">
            <div className="bg-[#0f172a]/50 p-4 rounded-xl border border-gray-700">
              <p className="text-gray-100 text-lg font-medium">{user.name}</p>
            </div>

            <div className="bg-[#0f172a]/50 p-4 rounded-xl border border-gray-700">
              <p className="text-gray-100 text-lg font-medium">{user.email}</p>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            {/* logout btn  */}
            <button
              onClick={logoutUser}
              className="flex-1 bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition duration-300"
            >
              Logout
            </button>

            {/* edit btn */}
            <button
              //   onClick={editHandler}
              onClick={() => setShowModal(true)}
              className="flex-1 bg-cyan-500 text-white font-bold py-3 rounded-xl hover:bg-cyan-600 transition duration-300"
            >
              Edit Details
            </button>

            {/* --- MODERN MODAL --- */}
            {showModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                <div className="bg-[#1e293b] border border-slate-700 w-full max-w-sm rounded-2xl p-6 shadow-2xl transform transition-all scale-100">
                  <h3 className="text-xl font-bold text-white mb-4">
                    Update Profile
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-slate-400 text-sm mb-1 ml-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 bg-[#0f172a] border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 px-4 py-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 transition"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleUpdate}
                      className="flex-1 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-500 shadow-lg shadow-cyan-900/20 transition"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="text-cyan-400 animate-pulse text-xl font-bold">
          Loading user details...
        </div>
      )}
    </div>
  );
};

export default Profile;
