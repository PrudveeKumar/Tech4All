import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import BreakingNewsTicker from "./components/BreakingNewsTicker";
import FeaturedAndMustRead from "./components/FeaturedAndMustRead";
import VideoCarousel from "./components/VideoCarousel";
import LatestNews from "./components/LatestNews";
import JobsSection from "./components/JobsSection/JobsSection";
import GetNews from "./components/FilterNews";
import Login from './components/Landing-Pages/AuthPage';
// import InnovativeDevicesSection from "./components/InnovativeDevices/InnovativeDevicesSection";
import TechChatBot from "./components/TechChatBot/TechChatBot";
import ProfileSection from './components/ProfileSection/ProfileSection';
import LandingPage from './components/Landing-Pages/LandingPage'; 
import AuthPage from './components/Landing-Pages/AuthPage';       
import Footer from "./components/Footer";
import FilterNews from "./components/FilterNews";
import TrendingNews from "./components/TrendingNews";
// Home content after login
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
      <Routes>
        {/* Public Landing and Auth */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />

        {/* Protected area with Navbar */}
        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <Home />
              <TrendingNews />
            </>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route
          path="/jobs"
          element={
            <>
              <Navbar />
              <JobsSection />
            </>
          }
        />
        {/* <Route
          path="/devices"
          element={
            <>
              <Navbar />
              <InnovativeDevicesSection />
            </>
          }
        /> */}
        <Route
          path="/newsfilter"
          element={
            <>
              <Navbar />
              <FilterNews/>
            </>
          }
        />

        <Route
          path="/chatbot"
          element={
            <>
              <Navbar />
              <TechChatBot />
            </>
          }
        />
        <Route
          path="/profile"
          element={
            <>
              <Navbar />
              <ProfileSection />
            </>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;