import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import FeaturedAndMustRead from "./components/FeaturedAndMustRead";
import LatestNews from "./components/LatestNews";
import JobsSection from "./components/JobsSection/JobsSection";
import GetNews from "./components/FilterNews";
import Login from './components/Landing-Pages/AuthPage';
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

// This layout is correct. It provides the Navbar and the necessary top padding.
const ProtectedLayout = ({ children }) => (
  <div className="bg-white">
    <Navbar />
    {/* This pt-[64px] assumes your navbar is h-16 (4rem/64px). This is correct. */}
    <div className="pt-[64px]">{children}</div>
  </div>
);

// --- THE FIX IS HERE ---
// Home content after login. We remove the problematic wrapper div.
const Home = () => {
  return (
    // Use a React Fragment <> to avoid adding an unnecessary div.
    // This removes the "relative isolate" classes that were breaking sticky positioning.
    <>
      <FeaturedAndMustRead />
      <LatestNews />
      <TrendingNews />
      <Footer />
    </>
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
      {/* Public pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/login" element={<Login />} />

      {/* Protected pages with styled layout */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <ProtectedLayout>
              <Home />
            </ProtectedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/jobs"
        element={
          <ProtectedRoute>
            <ProtectedLayout>
              <JobsSection />
            </ProtectedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/newsfilter"
        element={
          <ProtectedRoute>
            <ProtectedLayout>
              <FilterNews />
            </ProtectedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/chatbot"
        element={
          <ProtectedRoute>
            <ProtectedLayout>
              <TechChatBot />
            </ProtectedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProtectedLayout>
              <ProfileSection />
            </ProtectedLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/saved"
        element={
          <ProtectedRoute>
            <ProtectedLayout>
              <SavedItemsPage />
            </ProtectedLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;