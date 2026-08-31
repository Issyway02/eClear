import React from 'react';
import logoImg from '../assets/Logo.png';

/**
 * University E-Clearance Sidebar Component
 *
 * Implements a floating, premium panel design with the official E-Clearance
 * subtle green/mint linear gradient, matching the dashboard aesthetic.
 *
 * @param {Object} props
 * @param {string} [props.activePath] - Currently active route (defaults to current window location or '/dashboard')
 * @param {string} [props.currentPath] - Alias for activePath
 * @param {Function} [props.onNavigate] - Callback function when a navigation item is clicked
 * @param {Object} [props.user] - Logged in student user details
 * @param {Function} [props.onLogout] - Callback function for logout action
 * @param {boolean} [props.isOpen] - Controls drawer open state on mobile/tablet
 * @param {Function} [props.onClose] - Callback to close drawer on mobile/tablet
 * @param {string} [props.className] - Optional additional CSS classes
 */
function Sidebar({
  activePath,
  currentPath,
  onNavigate,
  user: _user,
  onLogout,
  isOpen = false,
  onClose,
  className = ''
}) {
  // Determine active route
  const currentRoute =
    activePath ||
    currentPath ||
    (typeof window !== 'undefined' ? window.location.pathname : '/dashboard');

  // Official Navigation items in exact order
  const navigationItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/dashboard',
      icon: (
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      )
    },
    {
      id: 'profile',
      label: 'My Profile',
      path: '/profile',
      icon: (
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      )
    },
    {
      id: 'clearance',
      label: 'Clearance Steps',
      path: '/clearance',
      icon: (
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M9 10l2 2 4-4" />
          <path d="M9 16h6" />
        </svg>
      )
    },
    {
      id: 'documents',
      label: 'Documents',
      path: '/documents',
      icon: (
        <svg
          className="w-5 h-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    }
  ];

  const handleItemClick = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }

    if (onClose) {
      onClose();
    }
  };

  const handleLogoutClick = (e) => {
    e.preventDefault();
    if (onLogout) {
      onLogout();
    } else if (onNavigate) {
      onNavigate('/user-login');
    } else {
      window.history.pushState({}, '', '/user-login');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }

    if (onClose) {
      onClose();
    }
  };

  const isItemActive = (path) => {
    if (currentRoute === path) return true;
    if (path === '/dashboard' && (currentRoute === '/' || currentRoute === '')) return true;
    return false;
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[#022A26]/40 backdrop-blur-xs z-40 md:hidden transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Floating Main Sidebar Panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[260px] border border-[#E9EDF0] rounded-r-2xl md:rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex flex-col justify-between p-4 sm:p-5 font-['Plus_Jakarta_Sans',sans-serif] transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:my-2 md:mr-3.5 md:h-[calc(100dvh-16px)] md:shrink-0 eclear-sidebar-bg ${
          isOpen
            ? 'translate-x-0 my-2 h-[calc(100dvh-16px)] shadow-2xl'
            : '-translate-x-full md:translate-x-0'
        } ${className}`}
      >
        {/* ==================================================
            TOP SECTION: BRANDING & NAVIGATION
            ================================================== */}
        <div className="flex flex-col">
          {/* Top Brand Header */}
          <div className="flex items-center justify-between px-2 mb-8 select-none">
            <div
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleItemClick('/dashboard')}
            >
              <img
                src={logoImg}
                alt="University E-Clearance Logo"
                className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </div>

            {/* Mobile Close Button */}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sidebar"
                className="md:hidden text-[#556966] hover:text-[#18322F] p-1.5 rounded-lg hover:bg-white/60 transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>

          {/* Navigation Items Stack */}
          <nav className="flex flex-col space-y-1.5" aria-label="Portal Navigation">
            {navigationItems.map((item) => {
              const active = isItemActive(item.path);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleItemClick(item.path)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-[0.92rem] font-medium transition-all duration-200 cursor-pointer text-left select-none ${
                    active
                      ? 'bg-[#FFFFFF] text-[#18322F] font-bold shadow-[0_2px_8px_rgba(0,0,0,0.03)] border border-[#E9EDF0]'
                      : 'text-[#556966] hover:text-[#18322F] hover:bg-white/60'
                  }`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`transition-colors duration-200 ${
                        active ? 'text-[#096349]' : 'text-[#A8B8BA]'
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="tracking-tight">{item.label}</span>
                  </div>

                  {/* Optional notification badge */}
                  {item.badge && !active && (
                    <span className="inline-flex items-center justify-center px-2 py-0.5 text-[0.7rem] font-bold text-white bg-[#096349] rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* ==================================================
            BOTTOM SECTION: LOGOUT
            ================================================== */}
        <div className="flex flex-col pt-4 select-none">
          {/* Subtle Divider */}
          <hr className="mb-3 border-t border-[#E9EDF0]" /> 

          {/* Logout Action */}
          <button
            type="button"
            onClick={handleLogoutClick}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium text-[#556966] hover:text-[#096349] hover:bg-white/60 transition-all duration-200 cursor-pointer text-left"
          >
            <span className="text-[#A8B8BA] group-hover:text-[#096349]">
              <svg
                className="w-5 h-5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </span>
            <span className="font-semibold tracking-tight">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
