import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { admin, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="relative z-20 bg-slate-900 border-b border-slate-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Left Section */}
          <div className="flex items-center space-x-8">
            <Link to="/admin/problems" className="text-2xl  font-manrope">
              Monk Admin
            </Link>

            {admin && (
              <>
                <Link
                  to="/admin/problems"
                  className="text-slate-300 hover:text-white transition"
                >
                  Problems
                </Link>
                <Link
                  to="/admin/problems/create"
                  className="text-slate-300 hover:text-white transition"
                >
                  Add Problem
                </Link>
              </>
            )}
          </div>

          {/* Right Section */}
          {admin && (
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-2 rounded-md bg-slate-800 hover:bg-slate-700 transition">

                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold">
                  {admin.email?.[0]?.toUpperCase() || 'A'}
                </div>

                <span className="hidden sm:block">Admin</span>

                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown */}
              <div className="absolute right-0 mt-2 w-64 bg-slate-800 rounded-md shadow-lg border border-slate-700
                              opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="px-4 py-3 text-sm border-b border-slate-700 break-all">
                  {admin.email}
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-400 hover:bg-red-600 hover:text-white transition"
                >
                  Logout
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
