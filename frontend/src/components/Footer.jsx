const Footer = () => {
    return (
        <footer className="left-0 right-0 w-full bg-gradient-to-r from-blue-900 via-gray-900 to-black text-gray-300 py-8 shadow-inner">
            <div className="w-full px-4 sm:px-8 flex flex-col md:flex-row justify-between items-center max-w-full">
                {/* Logo */}
                <div className="mb-4 md:mb-0 text-xl font-semibold text-white tracking-wider">
                    Tech<span className="text-red-500">4</span>All
                </div>

                {/* Links */}
                <ul className="flex flex-wrap gap-4 text-sm">
                    {['News', 'Jobs', 'AI Guides', 'Contact'].map((item) => (
                        <li key={item}>
                            <a href="#" className="hover:text-blue-400 transition duration-200 ease-in-out">
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Social */}
                <div className="flex gap-4 mt-4 md:mt-0 text-lg">
                    <a href="#" className="hover:text-blue-400 transition">🐦</a>
                    <a href="#" className="hover:text-blue-400 transition">📘</a>
                    <a href="#" className="hover:text-blue-400 transition">📸</a>
                </div>
            </div>

            {/* Bottom text */}
            <div className="text-center text-xs text-gray-500 mt-6 w-full">
                © {new Date().getFullYear()} Tech4All. All rights reserved.
            </div>
        </footer>
    );
};
export default Footer;