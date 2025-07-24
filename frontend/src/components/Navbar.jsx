import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const menuItems = [
        { label: "TechNews", path: "/home" },
        { label: "Jobs", path: "/jobs" },
        { label: "FilterNews", path: "/newsfilter" },
        { label: "Tech ChatBot", path: "/chatbot" },
        { label: "Profile", path: "/profile" },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full bg-black text-white px-4 py-2 flex items-center shadow-md z-50">
            <Link to="/" className="flex items-center">
                <img src="/android-chrome-192x192.png" alt="Logo" className="h-8 w-8 object-contain" />
            </Link>
            <div className="flex items-center ml-auto">
                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-6 text-[16px]">
                    {menuItems.map((item, index) => (
                        <Link 
                            key={index} 
                            to={item.path}
                            className="cursor-pointer hover:text-blue-400 transition"
                        >
                            {item.label}
                        </Link>
                    ))}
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
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
