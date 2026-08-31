import React from 'react';

/**
 * LoadingScreen Component
 *
 * A clean, minimal, and modern loading state.
 * Features the university's emerald geometric loader on a soft light-green gradient background
 * with the loading status and description positioned directly beneath the loader.
 *
 * @param {Object} props
 * @param {string} [props.message="Preparing your clearance..."] - Primary loading status message
 * @param {string} [props.submessage="Please wait while we get everything ready for you."] - Secondary supporting message
 * @param {boolean} [props.fullScreen=true] - If true, occupies full viewport (100dvh)
 * @param {string} [props.className=""] - Additional custom classes for the container
 */
function LoadingScreen({
  message = 'Preparing your clearance...',
  submessage = 'Please wait while we get everything ready for you.',
  fullScreen = true,
  className = ''
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={message}
      className={`w-full flex flex-col items-center justify-center p-6 select-none font-['Plus_Jakarta_Sans',sans-serif] ${
        fullScreen ? 'min-h-screen min-h-[100dvh]' : 'min-h-[300px]'
      } ${className}`}
      style={{
        background: 'radial-gradient(circle at 50% 45%, #E4F4ED 0%, #F2F9F6 50%, #FFFFFF 100%)'
      }}
    >
      <div className="flex flex-col items-center text-center max-w-[420px] w-full">
        {/* Emerald Green Loader */}
        <div className="mb-6 flex items-center justify-center">
          <div className="eclear-loader" aria-hidden="true" />
        </div>

        {/* Primary Loading Message */}
        <h2 className="text-base sm:text-lg font-bold text-[#18322F] tracking-tight">
          {message}
        </h2>

        {/* Secondary Subtitle / Auth message directly underneath */}
        {submessage && (
          <p className="text-xs sm:text-sm text-[#556966] font-normal leading-relaxed mt-1.5 max-w-[320px]">
            {submessage}
          </p>
        )}
      </div>
    </div>
  );
}

export default LoadingScreen;
