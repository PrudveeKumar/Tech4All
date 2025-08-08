import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const handleJoinClick = () => {
    navigate("/auth");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* 🔹 Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 🔹 Overlay Content */}
      <div className="relative z-10 flex items-center min-h-screen bg-black/60 text-white px-10">
        <div className="text-left animate-slide-in-left">
          <h1 className="text-7xl font-bold mb-4 drop-shadow-lg">
            Tech<span className="text-red-600">4</span>All
          </h1>
          <p className="text-lg mb-6 max-w-lg drop-shadow">
            Empowering people with technology. Join our community and be part of the digital revolution!
          </p>
         <button onClick={handleJoinClick}
         className="relative inline-flex items-center justify-center px-6 py-2 text-white text-base font-semibold rounded-full bg-gradient-to-r from-red-700 via-blue-700 to-blue-900 hover:from-blue-900 hover:to-blue-900 shadow-lg transition-all duration-300 group overflow-hidden border border-white">
  <span className="relative z-10">Join Community</span>
  <svg
    className="ml-2 w-4 h-4 transition-transform transform group-hover:translate-x-1"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
  </svg>
  <span className="absolute inset-0 rounded-full bg-white opacity-10 blur-sm"></span>
</button>

        </div>
      </div>
    </div>
  );
}
