const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 py-8 mt-12">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
                
                {/* Logo / Name */}
                <div className="mb-4 md:mb-0 text-lg font-bold text-white">
                    Tech4All
                </div>

                {/* Links */}
                <ul className="flex space-x-6 text-sm">
                    <li><a href="#" className="hover:text-white transition">News</a></li>
                    <li><a href="#" className="hover:text-white transition">Jobs</a></li>
                    <li><a href="#" className="hover:text-white transition">AI Guides</a></li>
                    <li><a href="#" className="hover:text-white transition">Contact</a></li>
                </ul>

                {/* Social Icons (Optional) */}
                <div className="flex space-x-4 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white transition">🐦</a> {/* Twitter */}
                    <a href="#" className="hover:text-white transition">📘</a> {/* Facebook */}
                    <a href="#" className="hover:text-white transition">📸</a> {/* Instagram */}
                </div>
            </div>

            {/* Bottom Text */}
            <div className="text-center text-xs mt-6 text-gray-500">
                © {new Date().getFullYear()} Tech4All. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
