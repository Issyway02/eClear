import React from 'react';
import logoImg from '../assets/Logo.png';
import heroBg from '../assets/campus_hero_bg.jpg';

function Home({ onNavigate }) {
  const handleUserLogin = () => {
    if (onNavigate) {
      onNavigate('/user-login');
    } else {
      window.history.pushState({}, '', '/user-login');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleAdminLogin = () => {
    if (onNavigate) {
      onNavigate('/admin-login');
    } else {
      window.history.pushState({}, '', '/admin-login');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <div className="h-screen h-[100dvh] w-full flex flex-col overflow-hidden bg-white max-md:h-auto max-md:min-h-screen max-md:overflow-y-auto">
      {/* ==================================================
          1. HERO SECTION (WITH INTEGRATED HEADER)
          ================================================== */}
      <section 
        className="relative w-full flex-1 min-h-0 flex flex-col justify-between bg-[#062B2B] bg-cover bg-[center_right] bg-no-repeat text-white max-md:min-h-0 max-md:bg-[position:70%_center] max-md:pb-8"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(4, 28, 28, 0.96) 0%, rgba(5, 34, 34, 0.92) 35%, rgba(6, 43, 43, 0.75) 55%, rgba(6, 43, 43, 0.35) 75%, rgba(6, 43, 43, 0.15) 100%), url(${heroBg})`
        }}
      >
        {/* Transparent Header */}
        <header className="w-full max-w-[1380px] mx-auto px-6 md:px-12 py-4 md:py-5 flex items-center justify-between z-10 shrink-0">
          <div className="flex items-center cursor-pointer select-none">
            <img 
              src={logoImg} 
              alt="Logo" 
              className="h-12 md:h-14 lg:h-[3.75rem] w-auto object-contain drop-shadow-[0_2px_12px_rgba(255,255,255,0.45)] brightness-110 contrast-105 transition-transform duration-200 hover:scale-105" 
            />
          </div>

          <button 
            className="bg-[#EAEFEB] hover:bg-white text-[#132323] hover:text-[#062B2B] font-semibold text-sm md:text-[0.92rem] px-7 md:px-11 py-2 md:py-2.5 min-w-[100px] md:min-w-[125px] rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer" 
            type="button"
            onClick={handleUserLogin}
          >
            Login
          </button>
        </header>

        {/* Hero Body Content */}
        <div className="w-full max-w-[1380px] mx-auto px-6 md:px-12 pt-1 pb-4 md:pb-6 flex items-center z-[5] flex-1 min-h-0">
          <div className="max-w-[580px] flex flex-col gap-3.5 md:gap-4.5">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight text-white drop-shadow-md">
              Your Clearance<br />
              Made Easy
            </h1>

            <p className="text-sm sm:text-base md:text-[1.05rem] font-normal leading-relaxed text-[#d6e2df] max-w-[500px]">
              Complete your clearance process online.<br className="hidden sm:inline" />
              Track your progress, upload documents and<br className="hidden sm:inline" />
              get your matric number — all in one place.
            </p>

            <div className="flex items-center gap-6 mt-1 flex-wrap max-sm:flex-col max-sm:items-stretch max-sm:gap-3">
              <button 
                className="bg-[#00B86B] hover:bg-[#00a35e] text-white font-semibold text-sm md:text-[0.95rem] px-8 py-3 rounded-lg shadow-[0_6px_18px_rgba(0,184,107,0.35)] hover:shadow-[0_8px_24px_rgba(0,184,107,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-center" 
                type="button"
                onClick={handleUserLogin}
              >
                Student Login
              </button>

              <button 
                className="bg-white/5 hover:bg-white/15 text-white font-semibold text-sm md:text-[0.95rem] px-8 py-[0.7rem] rounded-lg border-[1.5px] border-white/75 hover:border-white backdrop-blur-sm shadow-sm hover:shadow-[0_4px_16px_rgba(0,0,0,0.2)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer text-center" 
                type="button"
                onClick={handleAdminLogin}
              >
                Admin Login
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================
          2. FEATURES SECTION (FOOTER STRIP)
          ================================================== */}
      <section className="w-full bg-white border-t border-black/5 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] relative z-10 shrink-0">
        <div className="max-w-[1380px] mx-auto px-6 md:px-12 py-6 md:py-7 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5 md:gap-0">
          {/* Feature 1: Fast & Easy */}
          <div className="flex items-center gap-4.5 flex-1 md:px-3 py-1 group">
            <div className="w-[50px] h-[50px] min-w-[50px] rounded-full bg-[#eff5f3] group-hover:bg-[#e2efe9] text-[#062b2b] border border-[#e0ebe6] group-hover:border-[#c7ded5] flex items-center justify-center transition-all duration-200 group-hover:scale-105">
              <svg 
                className="w-6 h-6 stroke-current" 
                viewBox="0 0 24 24" 
                fill="none" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[1.05rem] font-bold text-[#132323] tracking-tight">Fast & Easy</span>
              <span className="text-sm font-medium text-[#667575]">Complete your process online</span>
            </div>
          </div>

          {/* Divider 1 */}
          <div className="hidden md:block w-px h-12 bg-[#E2E8F0] mx-6" aria-hidden="true" />
          <div className="block md:hidden w-full h-px bg-[#E2E8F0]" aria-hidden="true" />

          {/* Feature 2: Track Progress */}
          <div className="flex items-center gap-4.5 flex-1 md:px-3 py-1 group">
            <div className="w-[50px] h-[50px] min-w-[50px] rounded-full bg-[#eff5f3] group-hover:bg-[#e2efe9] text-[#062b2b] border border-[#e0ebe6] group-hover:border-[#c7ded5] flex items-center justify-center transition-all duration-200 group-hover:scale-105">
              <svg 
                className="w-6 h-6 stroke-current" 
                viewBox="0 0 24 24" 
                fill="none" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="M9 15l2 2 4-4" />
              </svg>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[1.05rem] font-bold text-[#132323] tracking-tight">Track Progress</span>
              <span className="text-sm font-medium text-[#667575]">See real-time updates</span>
            </div>
          </div>

          {/* Divider 2 */}
          <div className="hidden md:block w-px h-12 bg-[#E2E8F0] mx-6" aria-hidden="true" />
          <div className="block md:hidden w-full h-px bg-[#E2E8F0]" aria-hidden="true" />

          {/* Feature 3: Secure */}
          <div className="flex items-center gap-4.5 flex-1 md:px-3 py-1 group">
            <div className="w-[50px] h-[50px] min-w-[50px] rounded-full bg-[#eff5f3] group-hover:bg-[#e2efe9] text-[#062b2b] border border-[#e0ebe6] group-hover:border-[#c7ded5] flex items-center justify-center transition-all duration-200 group-hover:scale-105">
              <svg 
                className="w-6 h-6 stroke-current" 
                viewBox="0 0 24 24" 
                fill="none" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[1.05rem] font-bold text-[#132323] tracking-tight">Secure</span>
              <span className="text-sm font-medium text-[#667575]">Your data is safe with us</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
