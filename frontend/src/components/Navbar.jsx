import { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom'; // Using NavLink for active styles
import { Menu, X, LogOut, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const userMenuRef = useRef(null);

  const menuItems = [
    { label: "TechNews", path: "/home" },
    { label: "Jobs", path: "/jobs" },
    { label: "FilterNews", path: "/newsfilter" },
    { label: "Tech ChatBot", path: "/chatbot" },
    { label: "Saved Items", path: "/saved" },
  ];

  // Close user menu on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
  };
  
  // Style for active NavLink
  const activeLinkStyle = {
    color: '#FF0000', // A nice red from Tailwind's 'red-400'
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-900/90 backdrop-blur-lg border-b border-white/40 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">
        
        {/* Logo */}
        <Link to="/home" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
<div className="rounded-full ring-4 ring-[#FF0000]/60 bg-white/10 border border-white/70">
  <img
    src="/android-chrome-192x192.png"
    alt="Logo"
    className="w-9 h-9 rounded-full border border-white/80"
  />
</div>
          <span className="text-xl font-bold tracking-wide bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
            Tech4All
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
              className="hover:text-[#FF0000] transition-colors duration-300"
            >
              {item.label}
            </NavLink>
          ))}

          {/* User Dropdown */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[#FF0000]/60 transition-colors duration-300"
            >
              <User size={18} className="text-slate-400" />
              <span className="font-medium">{user?.name || 'User'}</span>
              <ChevronDown size={16} className={`text-slate-400 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
            </button>
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl py-2 z-50 animate-fade-in-down">
                <Link
                  to="/profile"
                  className="flex items-center gap-3 px-4 py-2 text-slate-300 hover:bg-slate-700 transition-colors duration-200"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  <User size={16} />
                  <span>Profile</span>
                </Link>
                <div className="my-1 h-px bg-slate-700" />
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 text-left px-4 py-2 text-red-400 hover:bg-red-900/10 hover:text-[#FF0000]/60 transition-colors duration-200"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-slate-300 focus:outline-none" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700 px-4 pt-4 pb-6 space-y-4 text-slate-300 animate-fade-in-down">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
              className="block text-base font-medium hover:text-[#FF0000]/60 transition-colors"
            >
              {item.label}
            </NavLink>
          ))}
          <div className="border-t border-slate-700 pt-4 space-y-3">
            <Link
              to="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 text-base font-medium hover:text-[#FF0000]/60 transition-colors"
            >
              <User size={18} />
              <span>Profile ({user?.name || 'User'})</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 text-left text-[#FF0000]/60 hover:text-[#FF0000]/60 transition-colors"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

