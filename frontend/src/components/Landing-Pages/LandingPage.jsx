import { useNavigate } from "react-router-dom";

// This component is static. If you want to fetch dynamic landing page content from the backend,
// use useEffect and fetch/axios to get data, then display it here.
// Example:
// useEffect(() => {
//   fetch('/api/landing')
//     .then(res => res.json())
//     .then(data => setLandingData(data));
// }, []);

export default function LandingPage() {
  const navigate = useNavigate();

  // If you want to handle backend authentication, call your backend API here.
  const handleJoinClick = () => {
    // Example: fetch('/api/join', { method: 'POST' })...
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-800 to-purple-900 text-white flex flex-col items-center justify-center p-8">
      {/* Replace static text below with dynamic data from backend if needed */}
      <h1 className="text-5xl font-bold mb-6">
        {/* Example: {landingData.title} */}
        Welcome to Tech4All
      </h1>
      <p className="text-lg mb-8 max-w-xl text-center">
        {/* Example: {landingData.description} */}
        Empowering people with technology. Join our community and be part of the digital revolution!
      </p>
      <button
        onClick={handleJoinClick}
        className="bg-white text-indigo-800 px-6 py-3 rounded-xl text-lg hover:bg-gray-100 transition"
      >
        {/* Example: {landingData.buttonText} */}
        Join the Community
      </button>
    </div>
  );
}
