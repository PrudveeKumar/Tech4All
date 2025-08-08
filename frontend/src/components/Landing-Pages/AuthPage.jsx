import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 48 48">
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
  </svg>
);

const AuthPage = () => {
  const [isLoginView, setIsLoginView] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleToggleView = () => {
    setIsLoginView(!isLoginView);
    setFormData({ name: '', email: '', password: '' });
    setError('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const url = isLoginView
      ? 'http://localhost:5000/api/users/login'
      : 'http://localhost:5000/api/users/register';

    try {
      const response = await axios.post(url, formData);
      login(response.data);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setLoading(true);
      setError('');
      try {
        const userInfoResponse = await axios.get(
          `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokenResponse.access_token}`
        );

        const { name, email } = userInfoResponse.data;

        const res = await axios.post('http://localhost:5000/api/users/auth/google', {
          name,
          email,
          access_token: tokenResponse.access_token,
        });

        login(res.data);
        navigate('/home');
      } catch (err) {
        setError('Google login failed. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    onError: () => setError('Google login failed. Please try again.'),
    scope: 'openid profile email',
  });

  return (
    // <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-rose-900 to-black text-white">
    <div className="min-h-screen flex items-center justify-center">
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
      
  <div className="w-full max-w-md p-8 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 animate-fade-in">
    <h2 className="text-3xl font-bold mb-1 text-center">
      {isLoginView ? 'Welcome Back 👋' : 'Join Tech4All'}
    </h2>
    <p className="text-center text-balck mb-6">
      {isLoginView ? 'Access your dashboard securely' : 'Create your free account now'}
    </p>

    <form onSubmit={handleSubmit} className="space-y-4">
      {!isLoginView && (
        <input
          type="text" name="name" placeholder="Full Name" value={formData.name}
          onChange={handleChange} required
          className="w-full px-4 py-3 rounded-lg  border border-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
        />
      )}
      <input
        type="email" name="email" placeholder="Email Address" value={formData.email}
        onChange={handleChange} required
        className="w-full px-4 py-3 rounded-lg  border border-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
      />
      <input
        type="password" name="password" placeholder="Password" value={formData.password}
        onChange={handleChange} required
        className="w-full px-4 py-3 rounded-lg  border border-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500"
      />

      {error && <p className="text-red-400 text-sm text-center">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-full bg-gradient-to-r from-red-600 via-red-700 to-red-800 text-white font-semibold hover:opacity-90 transition duration-300 disabled:opacity-50"
      >
        {loading ? 'Processing...' : isLoginView ? 'Login' : 'Sign Up'}
      </button>
    </form>

    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-700" />
      </div>
      <div className="relative flex justify-center text-sm">
        <span className="bg-black/70 px-2 text-gray-400">OR</span>
      </div>
    </div>

    <button
      onClick={() => loginWithGoogle()}
      disabled={loading}
      className="w-full flex items-center justify-center gap-2 border border-gray-600 py-3 rounded-full bg-gray-900 hover:bg-gray-800 text-white transition"
    >
      <GoogleIcon /> Sign in with Google
    </button>

    <p className="mt-6 text-center text-sm text-gray-400">
      {isLoginView ? "Don't have an account?" : 'Already have an account?'}{' '}
      <button
        className="font-semibold text-red-400 hover:underline"
        onClick={handleToggleView}
      >
        {isLoginView ? 'Sign Up' : 'Login'}
      </button>
    </p>
  </div>
</div>

  );
};

export default AuthPage;
