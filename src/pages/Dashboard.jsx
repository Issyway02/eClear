import React, { useState } from 'react';
import Sidebar from '../components/sidebar';
import LogoutModal from './logout';

function Dashboard({ activePath = '/dashboard', onNavigate }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Single student data object for easy API / authentication integration
  const student = {
    name: 'John Doe',
    admissionNumber: '2026/12345',
    faculty: 'Science',
    department: 'Computer Science',
    role: 'Student',
    avatar: null
  };

  // Official 7-step clearance process.
  // Initially, all steps are "not_started" (0 of 7 completed, 0% progress).
  const [clearanceSteps] = useState([
    {
      id: 1,
      name: 'Acceptance Fee',
      status: 'not_started',
      description: 'Pay your acceptance fee to begin your clearance process.'
    },
    {
      id: 2,
      name: 'ICT Registration',
      status: 'not_started',
      description: 'Register your portal profile and biometric data with the ICT Center.'
    },
    {
      id: 3,
      name: 'O-Level Verification',
      status: 'not_started',
      description: 'Submit your O-Level and JAMB credentials for registry verification.'
    },
    {
      id: 4,
      name: "Auditor's Form",
      status: 'not_started',
      description: 'Verify your financial payments with the Internal Audit Unit.'
    },
    {
      id: 5,
      name: 'Faculty File',
      status: 'not_started',
      description: 'Submit your verified departmental clearance file to your Faculty Officer.'
    },
    {
      id: 6,
      name: 'Matriculation',
      status: 'not_started',
      description: 'Sign the university matriculation register and receive your matric number.'
    },
    {
      id: 7,
      name: 'Passbook',
      status: 'not_started',
      description: 'Collect your official clearance certificate and academic passbook.'
    }
  ]);

  // Calculations for progress
  const totalSteps = clearanceSteps.length;
  const completedSteps = clearanceSteps.filter((s) => s.status === 'approved').length;
  const progressPercentage = Math.round((completedSteps / totalSteps) * 100);

  // Determine the next step (first step that is not approved)
  const nextStep =
    clearanceSteps.find((s) => s.status === 'not_started' || s.status === 'pending') ||
    clearanceSteps[0];

  // Quick action links
  const quickLinks = [
    {
      id: 'docs',
      title: 'View Documents',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    },
    {
      id: 'payments',
      title: 'Payment History',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      )
    },
    {
      id: 'history',
      title: 'Clearance History',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      )
    },
    {
      id: 'support',
      title: 'Contact Support',
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      )
    }
  ];

  // Logout handler
  const handleLogoutClick = () => {
    setIsLogoutModalOpen(true);
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    if (onNavigate) {
      onNavigate('/user-login');
    } else {
      window.history.pushState({}, '', '/user-login');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  // Helper for rendering node indicator styles according to strict status palette
  const getStepNodeStyle = (status) => {
    switch (status) {
      case 'approved':
        return {
          node: 'bg-[#0B8F68] border-[#0B8F68] text-white shadow-xs',
          icon: (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )
        };
      case 'pending':
        return {
          node: 'bg-[#D97706] border-[#D97706] text-white shadow-xs',
          icon: (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="1" />
              <circle cx="17" cy="12" r="1" />
              <circle cx="7" cy="12" r="1" />
            </svg>
          )
        };
      case 'rejected':
        return {
          node: 'bg-[#DC2626] border-[#DC2626] text-white shadow-xs',
          icon: (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          )
        };
      case 'not_started':
      default:
        return {
          node: 'bg-[#FFFFFF] border-2 border-[#E9EDF0] text-[#A8B8BA]',
          icon: (
            <svg className="w-3.5 h-3.5 text-[#A8B8BA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )
        };
    }
  };

  return (
    <div
      className="flex h-screen h-[100dvh] w-full overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]"
      style={{
        background: 'linear-gradient(135deg, #F8FCFA 0%, #F1F8F5 50%, #EAF5F1 100%)'
      }}
    >
      {/* Existing Left Sidebar */}
      <Sidebar
        activePath={activePath}
        onNavigate={onNavigate}
        user={student}
        onLogout={handleLogoutClick}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Dashboard Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-[#FFFFFF]/85 backdrop-blur-md border-b border-[#E9EDF0] px-4 sm:px-6 md:px-8 py-3.5 flex items-center justify-between gap-4">
          {/* Mobile Menu & Search Input */}
          <div className="flex items-center gap-3 flex-1 max-w-md">
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="Open sidebar menu"
              className="md:hidden p-2 rounded-xl text-[#18322F] hover:bg-[#E8F3F0] transition-colors cursor-pointer shrink-0"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>

            {/* Search Box */}
            <div className="relative w-full max-w-[340px]">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A8B8BA]">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 bg-white/90 border border-[#E9EDF0] focus:border-[#096349] focus:bg-[#FFFFFF] rounded-full text-xs sm:text-sm text-[#18322F] placeholder-[#A8B8BA] focus:outline-none focus:ring-2 focus:ring-[#096349]/15 transition-all duration-200 shadow-2xs"
              />
            </div>
          </div>

          {/* Right Header: Student Profile & Status */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-3 pl-2 select-none">
              {/* Circular Avatar */}
              <div className="w-9 h-9 rounded-full bg-[#E8F3F0] border border-[#E9EDF0] shadow-xs flex items-center justify-center text-[#096349] font-bold text-xs shrink-0">
                {student.name
                  .split(' ')
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase()}
              </div>

              {/* Student Name & Status */}
              <div className="hidden sm:flex flex-col text-left">
                <span className="text-xs sm:text-sm font-bold text-[#18322F] leading-tight">
                  {student.name}
                </span>
                <span className="text-[0.72rem] text-[#A8B8BA] font-medium">
                  {student.role}
                </span>
              </div>

              {/* Action / Menu Icon */}
              <button
                type="button"
                aria-label="Profile options"
                className="text-[#A8B8BA] hover:text-[#18322F] p-1.5 rounded-lg hover:bg-white/70 transition-colors cursor-pointer hidden sm:block"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="2" />
                  <circle cx="19" cy="12" r="2" />
                  <circle cx="5" cy="12" r="2" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Main Content Body */}
        <main className="p-4 sm:p-6 md:p-8 max-w-[1240px] w-full mx-auto space-y-6">
          {/* Welcome Header */}
          <div className="pt-1">
            <h1 className="text-2xl sm:text-[1.75rem] font-extrabold text-[#18322F] tracking-tight">
              Welcome, {student.name} 👋
            </h1>
          </div>

          {/* Student Information Cards (3 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* Card 1: Admission No. */}
            <div className="bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#E9EDF0] shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:border-[#A8B8BA]/40 transition-all duration-200">
              <span className="text-xs font-semibold text-[#A8B8BA] block mb-1 tracking-tight">
                Admission No.
              </span>
              <span className="text-xl sm:text-2xl font-bold text-[#18322F] tracking-tight">
                {student.admissionNumber}
              </span>
            </div>

            {/* Card 2: Faculty */}
            <div className="bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#E9EDF0] shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:border-[#A8B8BA]/40 transition-all duration-200">
              <span className="text-xs font-semibold text-[#A8B8BA] block mb-1 tracking-tight">
                Faculty
              </span>
              <span className="text-xl sm:text-2xl font-bold text-[#18322F] tracking-tight">
                {student.faculty}
              </span>
            </div>

            {/* Card 3: Department */}
            <div className="bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#E9EDF0] shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:border-[#A8B8BA]/40 transition-all duration-200">
              <span className="text-xs font-semibold text-[#A8B8BA] block mb-1 tracking-tight">
                Department
              </span>
              <span className="text-xl sm:text-2xl font-bold text-[#18322F] tracking-tight">
                {student.department}
              </span>
            </div>
          </div>

          {/* Clearance Progress Component */}
          <section className="bg-[#FFFFFF] p-6 sm:p-8 rounded-2xl border border-[#E9EDF0] shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
            {/* Header with Progress Metric */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#18322F] tracking-tight">
                  Clearance Progress
                </h2>
              </div>

              {/* Progress Count & Bar */}
              <div className="flex items-center gap-3.5 self-start sm:self-auto">
                <div className="w-36 sm:w-44 h-2.5 bg-[#E9EDF0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#096349] rounded-full transition-all duration-500"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#18322F] whitespace-nowrap">
                  {completedSteps} of {totalSteps} completed &bull; {progressPercentage}%
                </span>
              </div>
            </div>

            {/* 7-Step Progress Track */}
            <div className="relative overflow-x-auto pb-4 pt-2">
              <div className="min-w-[640px] flex items-start justify-between relative px-4">
                {/* Horizontal Background Connector Bar */}
                <div className="absolute top-[17px] left-8 right-8 h-[2px] bg-[#E9EDF0] -z-0" />

                {/* 7 Clearance Step Nodes */}
                {clearanceSteps.map((step) => {
                  const nodeStyle = getStepNodeStyle(step.status);

                  return (
                    <div
                      key={step.id}
                      className="flex flex-col items-center text-center relative z-10 w-24 group"
                    >
                      {/* Node Circle Indicator */}
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${nodeStyle.node}`}
                      >
                        {nodeStyle.icon}
                      </div>

                      {/* Step Name */}
                      <span className="text-xs font-semibold text-[#18322F] mt-2.5 leading-snug break-words">
                        {step.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Next Step Section */}
          <section className="bg-[#FFFFFF] p-5 sm:p-6 rounded-2xl border border-[#E9EDF0] shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            {/* Left: Next Step Details */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E8F3F0] text-[#096349] flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>

              <div>
                <span className="text-[0.72rem] font-bold text-[#A8B8BA] uppercase tracking-wider block">
                  Next Step
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#18322F] mt-0.5">
                  {nextStep.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#18322F]/80 mt-0.5 max-w-xl">
                  {nextStep.description}
                </p>
              </div>
            </div>

            {/* Right: Continue / Action Button */}
            <div className="self-end sm:self-center shrink-0">
              <button
                type="button"
                className="inline-flex items-center gap-2 bg-[#096349] hover:bg-[#0E3833] text-[#FFFFFF] font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-[0_4px_14px_rgba(9,99,73,0.22)] hover:shadow-[0_6px_18px_rgba(9,99,73,0.32)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Continue</span>
                <span>&rarr;</span>
              </button>
            </div>
          </section>

          {/* Quick Links Section */}
          <section>
            <h2 className="text-base sm:text-lg font-bold text-[#18322F] tracking-tight mb-3.5">
              Quick Links
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickLinks.map((link) => (
                <div
                  key={link.id}
                  className="bg-[#FFFFFF] p-4 sm:p-5 rounded-2xl border border-[#E9EDF0] shadow-[0_2px_12px_rgba(0,0,0,0.02)] hover:border-[#0B8F68] hover:shadow-xs transition-all duration-200 flex items-center gap-3.5 cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E8F3F0] group-hover:bg-[#096349] text-[#096349] group-hover:text-[#FFFFFF] flex items-center justify-center transition-colors duration-200 shrink-0">
                    {link.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-[#18322F] group-hover:text-[#096349] transition-colors tracking-tight">
                    {link.title}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
}

export default Dashboard;
