import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BreakingNewsTicker from "./components/BreakingNewsTicker";
import FeaturedAndMustRead from "./components/FeaturedAndMustRead";
import VideoCarousel from "./components/VideoCarousel";
import LatestNews from "./components/LatestNews";
import JobsSection from "./components/JobsSection/JobsSection";
import { Video } from 'lucide-react';
import Footer from "./components/Footer";
import InnovativeDevicesSection from "./components/InnovativeDevices/InnovativeDevicesSection";
import TechChatBot from "./components/TechChatBot/TechChatBot";
import ProfileSection from './components/ProfileSection/ProfileSection';
const Home = () => {
    return (
        <div className="mt-[48px]">
            <BreakingNewsTicker />
            <FeaturedAndMustRead />
            <VideoCarousel />
            <LatestNews />
            <Footer />
        </div>
    );
};

const App = () => {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/jobs" element={<JobsSection />} />
                <Route path="/devices" element={<InnovativeDevicesSection />} />
                <Route path="/chatbot" element={<TechChatBot />} />
                <Route path="/profile" element={<ProfileSection />} />
                {/* Add other routes when you build them */}
            </Routes>
        </Router>
    );
};

export default App;
