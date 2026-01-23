import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { cn } from '../utils/cn'; 

const Navbar = () => {
  // Remove the [cite: 10] text from the line below
  const { user, logout } = useContext(AuthContext); 
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold text-red-600 flex items-center gap-2">
        <span className="bg-red-600 text-white p-1 rounded-md">B</span>
        RedBus Clone
      </Link>

      <div className="flex items-center gap-6">
        {user ? (
          <>
            <Link to="/booking" className="text-gray-700 hover:text-red-600 font-medium">
              Book Bus
            </Link>
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
              <span className="text-sm text-gray-600 italic">
                {user.email || user.phone}
              </span>
              <button
                onClick={handleLogout}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <Link
            to="/login"
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;