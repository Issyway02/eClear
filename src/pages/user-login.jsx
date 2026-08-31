import React, { useState } from 'react';
import campusBg from '../assets/campus_hero_bg.jpg';
import LoadingScreen from '../components/LoadingScreen';

function UserLogin({ onNavigate }) {
  const [admissionNumber, setAdmissionNumber] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ admissionNumber: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);

  const handleNavigateHome = () => {
    if (onNavigate) {
      onNavigate('/');
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = { admissionNumber: '', password: '' };
    let hasError = false;

    if (!admissionNumber.trim()) {
      newErrors.admissionNumber = 'Please enter your admission number.';
      hasError = true;
    }

    if (!password) {
      newErrors.password = 'Please enter your password.';
      hasError = true;
    }

    setErrors(newErrors);

    if (!hasError) {
      // Activate the professional loading screen
      setIsLoading(true);

      // Prepared for backend authentication integration
      console.log('Login credentials submitted:', {
        admissionNumber: admissionNumber.trim(),
        password,
        rememberMe
      });

      // Navigate to the authenticated Student Dashboard after loading completes
      setTimeout(() => {
        if (onNavigate) {
          onNavigate('/dashboard');
        } else {
          window.history.pushState({}, '', '/dashboard');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
      }, 1800);
    }
  };

  // Display the LoadingScreen component during authentication transition
  if (isLoading) {
    return (
      <LoadingScreen
        message="Preparing your clearance..."
        submessage="Authenticating credentials and configuring your student dashboard."
      />
    );
  }

  return (
    <div className="min-h-screen min-h-[100dvh] w-full bg-[#F3F6F4] flex items-center justify-center p-4 sm:p-6 md:p-10 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Main Login Card Container */}
      <div className="w-full max-w-[1020px] bg-white rounded-2xl sm:rounded-3xl md:rounded-[28px] shadow-[0_20px_60px_-15px_rgba(6,43,43,0.12)] border border-gray-100 overflow-hidden flex flex-col md:flex-row min-h-[580px] md:min-h-[620px]">
        
        {/* ==================================================
            LEFT BRAND / IMAGE PANEL
            ================================================== */}
        <div className="relative md:w-[45%] lg:w-[42%] p-6 sm:p-8 md:p-10 flex flex-col justify-between overflow-hidden bg-[#062B2B] text-white min-h-[280px] md:min-h-full">
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
            style={{ backgroundImage: `url(${campusBg})` }}
          />
          {/* Dark Green / Teal Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#062B2B]/90 via-[#062B2B]/85 to-[#041E1E]/95" />

          {/* Top Bar inside Left Panel */}
          <div className="relative z-10 flex items-center justify-between w-full">
            <button 
              type="button" 
              onClick={handleNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 hover:text-white bg-white/10 hover:bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer"
            >
              <span>←</span>
              <span>Back to home</span>
            </button>
          </div>

          {/* Centered Left Panel Content */}
          <div className="relative z-10 flex flex-col items-center text-center my-auto py-6">
            {/* Title / Subtitle */}
            <h2 className="text-xl sm:text-2xl md:text-[1.65rem] font-extrabold text-white tracking-tight leading-tight">
              Student Portal
            </h2>

            <p className="text-xs sm:text-sm text-emerald-100/85 font-medium mt-1">
              Access your clearance account
            </p>

            {/* Decorative horizontal line */}
            <div className="w-16 h-[2px] bg-emerald-400/50 rounded-full my-4 md:my-5" />

            {/* Quote */}
            <blockquote className="text-xs sm:text-sm md:text-[0.92rem] text-slate-200/90 italic font-normal leading-relaxed max-w-[280px] sm:max-w-[320px]">
              &ldquo;Your education journey continues beyond admission.&rdquo;
            </blockquote>
          </div>

          {/* Bottom subtle copyright / text (desktop only) */}
          <div className="relative z-10 text-center text-[0.75rem] text-white/50 hidden md:block">
            &copy; {new Date().getFullYear()} eClear
          </div>
        </div>

        {/* ==================================================
            RIGHT LOGIN FORM PANEL
            ================================================== */}
        <div className="flex-1 flex flex-col justify-center p-6 sm:p-10 md:p-12 lg:p-14 bg-white">
          {/* Header */}
          <div className="mb-7 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#132323] tracking-tight">
              Student Login
            </h1>
            <p className="text-sm text-[#667575] mt-1.5 font-medium">
              Enter your details to continue
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
            {/* Admission Number Field */}
            <div>
              <label 
                htmlFor="admissionNumber" 
                className="block text-sm font-semibold text-[#132323] mb-1.5"
              >
                Admission Number
              </label>
              <div className="relative">
                <input
                  id="admissionNumber"
                  name="admissionNumber"
                  type="text"
                  value={admissionNumber}
                  onChange={(e) => {
                    setAdmissionNumber(e.target.value);
                    if (errors.admissionNumber) {
                      setErrors((prev) => ({ ...prev, admissionNumber: '' }));
                    }
                  }}
                  placeholder="e.g. 2026/12345"
                  className={`w-full px-4 py-3 bg-[#F8FAF9] border ${
                    errors.admissionNumber ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-200'
                  } rounded-xl text-sm text-[#132323] placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#00B86B] focus:ring-2 focus:ring-[#00B86B]/20 transition-all duration-200`}
                />
              </div>
              {errors.admissionNumber && (
                <p className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1">
                  <span>•</span> {errors.admissionNumber}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-semibold text-[#132323] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: '' }));
                    }
                  }}
                  placeholder="Enter your password"
                  className={`w-full pl-4 pr-12 py-3 bg-[#F8FAF9] border ${
                    errors.password ? 'border-red-500 ring-1 ring-red-500' : 'border-gray-200'
                  } rounded-xl text-sm text-[#132323] placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#00B86B] focus:ring-2 focus:ring-[#00B86B]/20 transition-all duration-200`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#062B2B] focus:outline-none p-1 transition-colors duration-150 cursor-pointer"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1">
                  <span>•</span> {errors.password}
                </p>
              )}
            </div>

            {/* Remember Me & Forgot Password Row */}
            <div className="flex items-center justify-between pt-1">
              <label 
                htmlFor="rememberMe" 
                className="flex items-center gap-2 text-sm text-[#132323] cursor-pointer select-none font-medium"
              >
                <input
                  type="checkbox"
                  id="rememberMe"
                  name="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#00B86B] focus:ring-[#00B86B] accent-[#00B86B] cursor-pointer"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => console.log('Forgot password clicked')}
                className="text-sm font-semibold text-[#00B86B] hover:text-[#008f52] hover:underline focus:outline-none transition-colors duration-150 cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#062B2B] hover:bg-[#008f52] text-white font-semibold text-base py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#00B86B] focus:ring-offset-2 cursor-pointer mt-2"
            >
              Login
            </button>
          </form>

          {/* Bottom Message */}
          <div className="mt-8 text-center">
            <p className="text-xs sm:text-sm text-[#667575]">
              Don't have an account?{' '}
              <span className="font-semibold text-[#132323]">
                Contact your school ICT.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserLogin;
