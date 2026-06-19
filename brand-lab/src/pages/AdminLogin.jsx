import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaUser, FaLock, FaEye, FaEyeSlash, FaSignInAlt, FaArrowLeft, FaShieldAlt } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import { authAPI } from '../services/api';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });

  // Auto-redirect if already logged in
  useEffect(() => {
    const isAuth = localStorage.getItem('adminAuth') === 'true';
    if (isAuth) navigate('/admin');
  }, [navigate]);

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
    setError('');
  };

  // Django API Call
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login(credentials);
      const { access, refresh, user } = response.data;
      
      localStorage.setItem('accessToken', access);
      localStorage.setItem('refreshToken', refresh);
      localStorage.setItem('adminAuth', 'true');
      localStorage.setItem('adminUser', user.username);
      
      navigate('/admin');
    } catch (err) {
      console.error('Login error:', err);
      setError(
        err.response?.data?.error || 
        err.message || 
        'Invalid credentials. Please try again.'
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a1d3a] flex items-center justify-center px-6 py-12 relative overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#e8b339] rounded-full blur-3xl opacity-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#f4c44a] rounded-full blur-3xl opacity-10"></div>

      {/* Back to Home */}
      <Link 
        to="/" 
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-[#e8b339] transition-colors z-10"
      >
        <FaArrowLeft />
        <span className="text-sm">Back to Home</span>
      </Link>

      <div className="relative w-full max-w-md">
        
        {/* Logo & Header */}
        <div className="text-center mb-8">
          {/* <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#e8b339] to-[#f4c44a] rounded-2xl shadow-2xl mb-4">
            <FaShieldAlt className="text-[#0a1d3a] text-4xl" />
          </div>
          <div className="inline-flex items-center gap-2 bg-[#0f2a4f]/70 border border-[#e8b339]/30 px-4 py-1.5 rounded-full mb-3">
            <HiSparkles className="text-[#e8b339] text-sm" />
            <span className="text-[#e8b339] text-xs font-semibold tracking-widest">ADMIN ACCESS</span>
          </div> */}
          <h1 className="font-serif-custom text-4xl font-black text-white mb-2">
            Welcome <span className="text-[#e8b339]">Back</span>
          </h1>
          <p className="text-gray-400 text-sm">Sign in to access the admin dashboard</p>
        </div>

        {/* Login Form */}
        <form 
          onSubmit={handleSubmit}
          className="bg-[#0f2a4f]/60 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl"
        >
          
          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse flex-shrink-0"></span>
              <span>{error}</span>
            </div>
          )}

          {/* Username */}
          <div className="mb-5">
            <label className="text-gray-300 text-xs font-semibold mb-2 block tracking-widest">
              USERNAME
            </label>
            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e8b339]" />
              <input
                type="text"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                required
                autoComplete="username"
                placeholder="Enter username"
                className="w-full bg-[#0a1d3a] border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:border-[#e8b339] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="text-gray-300 text-xs font-semibold mb-2 block tracking-widest">
              PASSWORD
            </label>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#e8b339]" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
                placeholder="Enter password"
                className="w-full bg-[#0a1d3a] border border-white/10 rounded-xl pl-12 pr-12 py-3 text-white placeholder-gray-500 focus:border-[#e8b339] focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#e8b339] transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between mb-6 text-sm">
            <label className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-gray-300 transition-colors">
              <input type="checkbox" className="accent-[#e8b339] cursor-pointer" />
              Remember me
            </label>
            <button 
              type="button"
              onClick={() => alert('Please contact admin to reset password.\n\nEmail: brandthelab@gmail.com\nPhone: 9993333303')}
              className="text-[#e8b339] hover:text-[#f4c44a] hover:underline transition-colors"
            >
              Forgot Password?
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="group w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#e8b339] to-[#f4c44a] hover:from-[#f4c44a] hover:to-[#e8b339] text-[#0a1d3a] font-bold py-3.5 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-2xl disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-[#0a1d3a] border-t-transparent rounded-full animate-spin"></div>
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <FaSignInAlt className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>

          
        </form>

        <p className="text-center text-gray-500 text-xs mt-6">
          © {new Date().getFullYear()} The Brand Lab. Secured Admin Portal.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;