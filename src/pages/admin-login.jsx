import React, { useState } from 'react';

function AdminLogin({ onNavigate }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ username: '', password: '' });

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

    const newErrors = { username: '', password: '' };
    let hasError = false;

    if (!username.trim()) {
      newErrors.username = 'Please enter your username.';
      hasError = true;
    }

    if (!password) {
      newErrors.password = 'Please enter your password.';
      hasError = true;
    }

    setErrors(newErrors);

    if (!hasError) {
      // Prepared for backend administrator authentication
      console.log('Admin login submitted:', {
        username: username.trim(),
        password,
        keepLoggedIn
      });
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] w-full bg-white flex flex-col justify-between p-4 sm:p-6 md:p-10 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Top Header / Navigation (Clean Back to home Link) */}
      <header className="w-full max-w-[1200px] mx-auto flex items-center justify-end py-2">
        <button
          type="button"
          onClick={handleNavigateHome}
          className="inline-flex items-center gap-1.5 text-xs md:text-sm font-semibold text-[#096349] hover:text-[#0E3833] bg-[#E8F3F0] hover:bg-[#d8ece7] px-4 py-2 rounded-full transition-all duration-200 cursor-pointer"
        >
          <span>←</span>
          <span>Back to home</span>
        </button>
      </header>

      {/* Main 2-Column Section */}
      <main className="w-full max-w-[1100px] mx-auto my-auto py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Side: Modern Entrance Illustration */}
        <div className="lg:col-span-6 flex items-center justify-center select-none">
          <div className="relative w-full max-w-[420px] aspect-[4/3] flex items-center justify-center">
            <svg 
              className="w-full h-auto max-h-[340px]" 
              viewBox="0 0 460 360" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Soft Background Foliage / Leaves */}
              <path 
                d="M70 300C50 250 80 190 120 180C135 240 100 290 70 300Z" 
                fill="#E8F3F0" 
                opacity="0.9" 
              />
              <path 
                d="M120 300C100 240 140 170 190 160C205 220 160 280 120 300Z" 
                fill="#F1F4F6" 
              />
              <path 
                d="M390 300C410 250 380 190 340 180C325 240 360 290 390 300Z" 
                fill="#E8F3F0" 
                opacity="0.9" 
              />
              <path 
                d="M340 300C360 240 320 170 270 160C255 220 300 280 340 300Z" 
                fill="#F1F4F6" 
              />

              {/* Baseline Horizontal Line */}
              <line 
                x1="40" 
                y1="300" 
                x2="420" 
                y2="300" 
                stroke="#18322F" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
              />

              {/* Arch Doorway Structure */}
              <path 
                d="M140 300V150C140 94.77 184.77 50 240 50C295.23 50 340 94.77 340 150V300H140Z" 
                fill="#E8F3F0" 
              />

              {/* Door Inner Frame & Glass Panels */}
              <rect x="165" y="100" width="70" height="195" rx="4" fill="#FFFFFF" />
              <line x1="200" y1="100" x2="200" y2="295" stroke="#E8F3F0" strokeWidth="3" />
              <line x1="165" y1="145" x2="235" y2="145" stroke="#E8F3F0" strokeWidth="3" />
              <line x1="165" y1="190" x2="235" y2="190" stroke="#E8F3F0" strokeWidth="3" />
              <line x1="165" y1="235" x2="235" y2="235" stroke="#E8F3F0" strokeWidth="3" />

              {/* Door Handle */}
              <circle cx="255" cy="205" r="8" fill="#096349" />

              {/* Person Walking In */}
              {/* Head & Hair */}
              <circle cx="280" cy="120" r="16" fill="#FAD0B6" />
              <path d="M268 116C268 108 274 102 284 102C294 102 298 108 296 116C294 114 286 112 280 114C274 116 270 120 268 116Z" fill="#18322F" />

              {/* Torso / Shirt in University Green (#096349) */}
              <path 
                d="M264 140C264 134 270 134 280 134C290 134 296 134 296 140L300 195H260L264 140Z" 
                fill="#096349" 
              />

              {/* Arm reaching for handle */}
              <path 
                d="M264 145L255 200" 
                stroke="#096349" 
                strokeWidth="8" 
                strokeLinecap="round" 
              />
              <circle cx="255" cy="200" r="5" fill="#FAD0B6" />

              {/* Other Arm */}
              <path 
                d="M296 145L300 185" 
                stroke="#096349" 
                strokeWidth="7" 
                strokeLinecap="round" 
              />

              {/* Legs / Trousers in Dark Text (#18322F) */}
              <path d="M266 195L268 285H277L280 220L283 285H292L294 195H266Z" fill="#18322F" />

              {/* Shoes */}
              <rect x="264" y="285" width="16" height="6" rx="3" fill="#022A26" />
              <rect x="281" y="285" width="16" height="6" rx="3" fill="#022A26" />
            </svg>
          </div>
        </div>

        {/* Right Side: Admin Login Form */}
        <div className="lg:col-span-6 max-w-[460px] w-full mx-auto lg:mx-0">
          <div className="mb-7">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#18322F] tracking-tight mb-2">
              Admin Login
            </h1>
            <p className="text-sm text-[#667575] font-normal">
              Sign in to manage and monitor the university clearance process.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Username Field with Cutout Floating Label */}
            <div className="relative">
              <div className="relative">
                <label 
                  htmlFor="username"
                  className="absolute -top-2.5 left-3 bg-white px-1.5 text-xs font-semibold text-[#096349] z-10 select-none"
                >
                  Username
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (errors.username) setErrors((prev) => ({ ...prev, username: '' }));
                  }}
                  placeholder="e.g. Dan Edwards"
                  className={`w-full px-4 py-3.5 bg-white border-2 ${
                    errors.username ? 'border-red-500' : 'border-[#096349]'
                  } rounded-md text-sm text-[#18322F] font-medium placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#096349]/20 transition-all duration-200`}
                />
              </div>
              {errors.username && (
                <p className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1">
                  <span>•</span> {errors.username}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="relative">
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
                  }}
                  placeholder="••••••••••"
                  className={`w-full pl-4 pr-12 py-3.5 bg-[#F8FAF9] border ${
                    errors.password ? 'border-red-500' : 'border-[#E9EDF0]'
                  } rounded-md text-sm text-[#18322F] font-medium placeholder-gray-400 focus:outline-none focus:bg-white focus:border-[#096349] focus:ring-2 focus:ring-[#096349]/20 transition-all duration-200`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#096349] focus:outline-none p-1 transition-colors duration-150 cursor-pointer"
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

            {/* Keep me logged in & Forgot Password Row */}
            <div className="flex items-center justify-between text-xs sm:text-sm pt-0.5">
              <label 
                htmlFor="keepLoggedIn" 
                className="flex items-center gap-2 text-[#18322F] cursor-pointer select-none font-medium"
              >
                <input
                  type="checkbox"
                  id="keepLoggedIn"
                  name="keepLoggedIn"
                  checked={keepLoggedIn}
                  onChange={(e) => setKeepLoggedIn(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#096349] focus:ring-[#096349] accent-[#096349] cursor-pointer"
                />
                <span>Keep me logged in</span>
              </label>

              <button
                type="button"
                onClick={() => console.log('Forgot password clicked')}
                className="font-semibold text-[#096349] hover:text-[#0E3833] hover:underline focus:outline-none transition-colors duration-150 cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center sm:justify-start pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto min-w-[180px] bg-[#096349] hover:bg-[#0E3833] text-white font-semibold text-sm md:text-base py-3 px-8 rounded-xl shadow-[0_8px_20px_rgba(9,99,73,0.35)] hover:shadow-[0_10px_25px_rgba(9,99,73,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#0B8F68] focus:ring-offset-2 cursor-pointer text-center"
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Bottom Footer Note */}
      <footer className="w-full text-center text-xs text-[#A8B8BA] py-3">
        &copy; {new Date().getFullYear()} eClear &bull; Authorized Administrative Access Only
      </footer>
    </div>
  );
}

export default AdminLogin;
