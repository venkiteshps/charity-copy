import React from "react";
import {Phone,MapPin,Mail,} from "lucide-react";

function Profile() {
  return (
    <div className="min-h-screen bg-black text-white py-16 px-4 overflow-hidden relative">

      <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-green-500/10 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-green-400/10 blur-[120px] rounded-full"></div>

      <div className="relative z-10 max-w-4xl mx-auto">

        <div className="bg-white/5 border border-green-500/10 backdrop-blur-xl rounded-[35px] p-8 md:p-12 shadow-2xl">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <div className="relative">
              <img
                src="https://i.pravatar.cc/300"
                alt="profile"
                className="w-40 h-40 rounded-full object-cover border-4 border-green-500/30 shadow-[0_0_40px_rgba(34,197,94,0.3)]"
              />

              <div className="absolute bottom-2 right-2 px-3 py-1 bg-black/80 border border-green-500/20 rounded-full text-xs text-green-400">
                Locked
              </div>
            </div>

            <div className="w-full flex-1">

              <div className="mb-6">
                <label className="block text-gray-400 mb-2 text-sm">
                  Username
                </label>

                <div className="bg-white/5 border border-green-500/10 rounded-2xl px-5 py-4 text-white font-semibold cursor-not-allowed opacity-80">
                  Venkitesh PS
                </div>
              </div>

              <div>
                <label className="block text-gray-400 mb-2 text-sm">
                  Email Address
                </label>

                <div className="bg-white/5 border border-green-500/10 rounded-2xl px-5 py-4 text-gray-300 cursor-not-allowed opacity-80 flex items-center gap-3">

                  <Mail
                    className="text-green-400"
                    size={18}
                  />

                  venkitesh@gmail.com
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-green-500/10 my-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <div>
              <label className="block text-gray-300 mb-3 font-medium">
                Phone Number
              </label>

              <div className="flex items-center bg-white/5 border border-green-500/10 rounded-2xl px-5 py-4 focus-within:border-green-500/40 transition">

                <div className="bg-green-500/10 p-3 rounded-xl">
                  <Phone
                    className="text-green-400"
                    size={20}
                  />
                </div>

                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="bg-transparent w-full ml-4 border-none outline-none focus:outline-none focus:ring-0 text-white placeholder-gray-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 mb-3 font-medium">
                Address
              </label>

              <div className="flex items-center bg-white/5 border border-green-500/10 rounded-2xl px-5 py-4 focus-within:border-green-500/40 transition">

                <div className="bg-green-500/10 p-3 rounded-xl">
                  <MapPin
                    className="text-green-400"
                    size={20}
                  />
                </div>

                <input
                  type="text"
                  placeholder="Enter address"
                  className="bg-transparent w-full ml-4 border-none outline-none focus:outline-none focus:ring-0 text-white placeholder-gray-500"
                />
              </div>
            </div>
          </div>

          <div className="mt-8">
            <label className="block text-gray-300 mb-3 font-medium">
              About You
            </label>

            <textarea
              rows="5"
              placeholder="Write something about yourself..."
              className="w-full bg-white/5 border border-green-500/10 rounded-2xl p-5 outline-none focus:border-green-500/40 transition text-white placeholder-gray-500 resize-none"
            ></textarea>
          </div>

          <div className="flex flex-col sm:flex-row gap-5 mt-10">

            <button className="flex-1 py-4 rounded-2xl bg-green-500 hover:bg-green-600 transition duration-300 font-bold text-lg shadow-[0_0_30px_rgba(34,197,94,0.4)]">
              Save Changes
            </button>

            <button className="flex-1 py-4 rounded-2xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition duration-300 font-bold text-lg">
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;