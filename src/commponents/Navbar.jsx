import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

const Navbar = ({ title }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const links = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Students", path: "/students" },
    { name: "Teachers", path: "/teacher" },
    { name: "Attendance", path: "/attendance" },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="glass border-b border-slate-800 px-8 py-4 flex flex-col md:flex-row items-center justify-between sticky top-0 z-40 backdrop-blur-md gap-4">
      {/* Brand & Page Title */}
      <div className="flex items-center gap-4">
        <Link to="/dashboard" className="text-xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent tracking-wider">
          EduPulse
        </Link>
        <span className="text-slate-600 hidden md:inline">|</span>
        <h2 className="text-sm font-semibold text-slate-300">{title || "Dashboard"}</h2>
      </div>

      {/* Navigation Links & Action Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto justify-end">
        {/* Navigation Links */}
        <nav className="flex items-center gap-1 bg-slate-900/50 p-1.5 rounded-xl border border-slate-800/80 w-full sm:w-auto justify-center">
          {links.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/10"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/30"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* User profile initials & Logout */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-xs shadow-md">
            {user?.name ? user.name[0].toUpperCase() : "A"}
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-400 hover:text-red-300 text-xs font-semibold transition-all duration-300 cursor-pointer"
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;