import { Routes, Route } from "react-router-dom";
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
import SavedItemsPage from "./components/SavedItemsPage";
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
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
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public Landing and Auth */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />

      {/* Protected area with Navbar */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Navbar />
            <Home />
            <TrendingNews />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route
        path="/jobs"
        element={
          <ProtectedRoute>
            <Navbar />
            <JobsSection />
          </ProtectedRoute>
        }
      />
      {/* <Route
        path="/devices"
        element={
          <ProtectedRoute>
            <Navbar />
            <InnovativeDevicesSection />
          </ProtectedRoute>
        }
      /> */}
      <Route
        path="/newsfilter"
        element={
          <ProtectedRoute>
            <Navbar />
            <FilterNews/>
          </ProtectedRoute>
        }
      />

      <Route
        path="/chatbot"
        element={
          <ProtectedRoute>
            <Navbar />
            <TechChatBot />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Navbar />
            <ProfileSection />
          </ProtectedRoute>
        }
      />
      <Route
        path="/saved"
        element={
          <ProtectedRoute>
            <Navbar />
            <SavedItemsPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;