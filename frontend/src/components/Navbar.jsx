import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const { user, logout } = useAuth();
    const userMenuRef = useRef(null);

    const menuItems = [
        { label: "TechNews", path: "/home" },
        { label: "Jobs", path: "/jobs" },
        { label: "FilterNews", path: "/newsfilter" },
        { label: "Tech ChatBot", path: "/chatbot" },
        { label: "Saved Items", path: "/saved" },
        { label: "Profile", path: "/profile" },
    ];

    const handleLogout = () => {
        logout();
        setShowUserMenu(false);
    };

    // Close user menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setShowUserMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <nav className="fixed top-0 left-0 w-full bg-black text-white px-4 py-2 flex items-center shadow-md z-50">
            <Link to="/" className="flex items-center">
                <img src="/android-chrome-192x192.png" alt="Logo" className="h-8 w-8 object-contain" />
            </Link>
            <div className="flex items-center ml-auto">
                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-6 text-[16px] items-center">
                    {menuItems.map((item, index) => (
                        <Link 
                            key={index} 
                            to={item.path}
                            className="cursor-pointer hover:text-blue-400 transition"
                        >
                            {item.label}
                        </Link>
                    ))}
                    
                    {/* User Menu */}
                    <div className="relative" ref={userMenuRef}>
                        <button
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center space-x-2 hover:text-blue-400 transition"
                        >
                            <User size={20} />
                            <span className="text-sm">{user?.name || 'User'}</span>
                        </button>
                        
                        {showUserMenu && (
                            <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded-lg shadow-lg py-2 z-50">
                                <Link 
                                    to="/profile" 
                                    className="block px-4 py-2 hover:bg-gray-100 transition"
                                    onClick={() => setShowUserMenu(false)}
                                >
                                    <User size={16} className="inline mr-2" />
                                    Profile
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition text-red-600"
                                >
                                    <LogOut size={16} className="inline mr-2" />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Hamburger Icon */}
                <div className="md:hidden cursor-pointer ml-4" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24}/> : <Menu size={24}/>}
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-12 left-0 w-full bg-gray-800 text-center py-2 md:hidden">
                    <div className="flex flex-col space-y-2 text-[14px]">
                        {menuItems.map((item, index) => (
                            <Link 
                                key={index} 
                                to={item.path}
                                onClick={() => setIsOpen(false)} // Close menu on click
                                className="hover:text-blue-400 transition"
                            >
                                {item.label}
                            </Link>
                        ))}
                        <div className="border-t border-gray-600 pt-2 mt-2">
                            <Link 
                                to="/profile"
                                onClick={() => setIsOpen(false)}
                                className="block hover:text-blue-400 transition"
                            >
                                <User size={16} className="inline mr-2" />
                                Profile ({user?.name})
                            </Link>
                            <button
                                onClick={() => {
                                    handleLogout();
                                    setIsOpen(false);
                                }}
                                className="block w-full text-center hover:text-red-400 transition mt-2"
                            >
                                <LogOut size={16} className="inline mr-2" />
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
