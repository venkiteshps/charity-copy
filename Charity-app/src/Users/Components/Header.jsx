import React, { useEffect, useState } from "react";
import { HandHelping, User, LogOut, LayoutDashboard, Menu, X, HeartHandshake } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { server_url } from "../../Services/serverUrl";

function Header() {

  const [token, setToken] = useState("")
  const [dp, setDp] = useState("")
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const navigate = useNavigate()

  useEffect(() => {
    if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {
      const userToken = sessionStorage.getItem("token")
      setToken(userToken)
      const user = JSON.parse(sessionStorage.getItem("user"))
      setDp(user.picture)
    }
  }, [])
  console.log(dp,"dp");
  

  const logout = () => {
    sessionStorage.clear()
    setToken("")
    setDp("")
    setShowDropdown(false)
    navigate('/')
  }

  return (
    <header className="w-full bg-black/95 backdrop-blur-lg border-b border-green-500/20 sticky top-0 z-50">
      <div className="p-5 flex justify-between">

        <div className="flex items-center gap-3">
          <div className="bg-green-500/20 p-2 rounded-xl border border-green-500/30">
            <HeartHandshake className="text-green-400" size={25} />
          </div>

          <h1 className="text-white text-2xl font-bold tracking-wide">
            Help-<span className="text-green-400">In-Hands</span>
          </h1>
        </div>

        {/* desktop */}
        <nav className="hidden md:flex items-center gap-10">
          <a
            href="/"
            className="text-white text-lg hover:text-green-400 transition duration-300 font-bold"
          >
            Home
          </a>

          <a
            href="/listing"
            className="text-white text-lg hover:text-green-400 transition duration-300 font-bold"
          >
            Donations
          </a>

          <a
            href="/contact"
            className="text-white text-lg hover:text-green-400 transition duration-300 font-bold"
          >
            Contact
          </a>

          <a
            href="/leaderboard"
            className="text-white text-lg hover:text-green-400 transition duration-300 font-bold"
          >
            Leaderboard
          </a>
        </nav>

        <div className="hidden md:flex items-center">
          {token ? (
            <div className="relative">

              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="bg-green-500/20 border border-green-500/30 p-1 rounded-[50%] p-2 hover:bg-green-500/30 transition">
                <img
                  width={"40px"}
                  height={"40px"}
                  className="w-10 h-10 rounded-full object-cover"
                  src={
                    dp && typeof dp === "string"
                      ? dp.startsWith("http")
                        ? dp
                        : `${server_url}/uploads/${dp}`
                      : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="user"
                />
              </button>

              {/* Dropdown */}
              {showDropdown && (
                <div className="absolute right-0 mt-4 w-48 bg-[#0b0b0b] border border-green-500/20 rounded-2xl shadow-2xl overflow-hidden">

                  <Link to={'/profile'}>
                    <button className="w-full flex items-center gap-3 px-5 py-4 text-gray-300 hover:bg-green-500/10 hover:text-green-400 transition">
                      <LayoutDashboard size={18} />
                      Profile
                    </button>
                  </Link>

                  <button onClick={logout} className="w-full flex items-center gap-3 px-5 py-4 text-gray-300 hover:bg-red-500/10 hover:text-red-400 transition">
                    <LogOut size={18} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4">

              <Link to={'/login'}>
                <button
                  className="px-5 py-2 rounded-full bg-green-500 text-white hover:bg-green-600 transition shadow-lg shadow-green-500/20">
                  Login
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile*/}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="md:hidden text-white"
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-black border-t border-green-500/20 px-6 py-5 space-y-5">

          <a
            href="/"
            className="block text-gray-300 hover:text-green-400"
          >
            Home
          </a>

          <a
            href="/donations"
            className="block text-gray-300 hover:text-green-400"
          >
            Donations
          </a>

          <a
            href="/contact"
            className="block text-gray-300 hover:text-green-400"
          >
            Contact
          </a>



          {!token ? (
            <div className="flex flex-col gap-3 pt-4">

              <Link to={'/login'}>
                <button
                  className="w-full text-center px-5 py-3 rounded-full bg-green-500 text-white"
                >
                  Login
                </button>
              </Link>
            </div>
          ) : (
            <div className="pt-4 space-y-3">

              <Link to={'/profile'}>
                <button className="w-full flex items-center gap-3 text-gray-300 hover:text-green-400">
                  <LayoutDashboard size={18} />
                  Profile
                </button>
              </Link>

              <button onClick={logout} className="w-full flex items-center gap-3 text-gray-300 hover:text-red-400">
                <LogOut size={18} />
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;