import React from 'react';

/**
 * Logout Confirmation Modal Component
 *
 * Implements the centered confirmation dialog with blurred backdrop overlay.
 * Uses the University E-Clearance visual identity and color system.
 *
 * @param {Object} props
 * @param {boolean} props.isOpen - Controls whether the modal is visible
 * @param {Function} props.onClose - Called when user cancels or clicks backdrop
 * @param {Function} props.onConfirm - Called when user confirms logout
 * @param {string} [props.title="Logout"] - Modal heading title
 * @param {string} [props.message="Are you sure you want to log out?"] - Modal confirmation message
 */
function LogoutModal({
  isOpen = false,
  onClose,
  onConfirm,
  title = 'Logout',
  message = 'Are you sure you want to log out?'
}) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-dialog-title"
      aria-describedby="logout-dialog-description"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#022A26]/35 backdrop-blur-md transition-opacity duration-200 select-none font-['Plus_Jakarta_Sans',sans-serif]"
      onClick={onClose}
    >
      {/* Centered Modal Card (Sharp and unblurred) */}
      <div
        className="w-full max-w-[340px] sm:max-w-[370px] bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-[0_25px_60px_-15px_rgba(2,42,38,0.3)] border border-[#E9EDF0] text-center transform transition-all duration-200 animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Heading */}
        <h3
          id="logout-dialog-title"
          className="text-lg sm:text-xl font-bold text-[#18322F] tracking-tight mb-1.5"
        >
          {title}
        </h3>

        {/* Confirmation Message */}
        <p
          id="logout-dialog-description"
          className="text-xs sm:text-sm text-[#556966] leading-relaxed mb-6 font-normal"
        >
          {message}
        </p>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl border border-[#E9EDF0] bg-[#F8FAF9] hover:bg-[#EAEFEB] text-[#18322F] font-semibold text-xs sm:text-sm transition-all duration-150 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="w-full py-2.5 px-4 rounded-xl bg-[#096349] hover:bg-[#0E3833] text-white font-semibold text-xs sm:text-sm shadow-[0_2px_8px_rgba(9,99,73,0.25)] hover:shadow-[0_4px_12px_rgba(9,99,73,0.35)] transition-all duration-150 cursor-pointer"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default LogoutModal;
