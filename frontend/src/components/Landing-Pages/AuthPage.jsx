import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/users/register', formData);
            // Save the token to localStorage
            localStorage.setItem('user', JSON.stringify(response.data));
            console.log('Signup successful:', response.data);
            // Redirect or update UI
            setIsLogin(!isLogin)
        } catch (error) {
            console.error('Error signing up:', error.response.data.message);
        }
    };
  
    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/users/login', formData);
            // Save the token to localStorage
            localStorage.setItem('user', JSON.stringify(response.data));
            console.log('Login successful:', response.data);
            // Redirect or update UI
            navigate('/home');
        } catch (error) {
            console.error('Error logging in:', error.response.data.message);
        }
    };

  return (isLogin ? (<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700 p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Login to continue
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Login
            </button>
        </form>
        <p className="mt-4 text-center text-sm">
         Don't have an account?    <button
            className="text-blue-500 underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            Signup
          </button>
        </p>
      </div>
    </div>): <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700 p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          SignUp
        </h2>
        <form onSubmit={handleSignup} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            SignUp
            </button>
        </form>
        <p className="mt-4 text-center text-sm">
         Already have an account?   <button
            className="text-blue-500 underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            Login
          </button>
        </p>
      </div>
    </div>);
};

export default AuthPage;
