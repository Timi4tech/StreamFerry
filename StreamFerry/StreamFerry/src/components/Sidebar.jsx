import React from "react";

export default function Sidebar({ user,  onClose }) {
  const handlePayment = () => {
    const handler = window.PaystackPop.setup({
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
      email: user.email,
      amount: 1000,
      currency: "NGN",
      ref: "" + Math.floor(Math.random() * 1000000000 + 1),
      callback: function (response) {
        alert("Payment successful. Reference: " + response.reference);
      },
      onClose: function () {
        alert("Payment closed");
      },
    });
    handler.openIframe();
  };

  const initials = user.username
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="w-64 h-full min-h-screen flex flex-col bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800">

      {/* ── Mobile close button ── */}
      <div className="flex items-center justify-between px-5 pt-5 pb-2 lg:hidden">
        <span className="text-xs font-medium text-gray-400 dark:text-gray-500 uppercase tracking-widest">
          Menu
        </span>
        <button
          onClick={onClose}
          aria-label="Close sidebar"
          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* ── App brand ── */}
      <div className="px-5 pt-6 pb-5 hidden lg:block">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2v10" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="font-semibold text-gray-900 dark:text-white text-sm tracking-tight">
            ZoomTransfer
          </span>
        </div>
      </div>

      {/* ── User profile card ── */}
      <div className="mx-4 my-2 p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              {initials}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
              {user.username}
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500 truncate">
              {user.email}
            </p>
          </div>
        </div>

        {/* Plan badge */}
        <div className="flex items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
              user.plan === "paid"
                ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
            }`}
          >
            {user.plan === "paid" ? (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5.5l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : null}
            {user.plan === "paid" ? "Pro plan" : "Free plan"}
          </span>
        </div>
      </div>

      {/* ── Nav links (placeholder for future) ── */}
      <nav className="flex-1 px-3 py-2 space-y-0.5">
        {[
          { label: "Dashboard", active: true, icon: "M2 3h10v2H2zM2 7h6v2H2zM2 11h8v2H2z" },
          { label: "Recordings", active: false, icon: "M3 3h8a1 1 0 011 1v6a1 1 0 01-1 1H3a1 1 0 01-1-1V4a1 1 0 011-1zm5 3l-3 2V4l3 2z" },
          { label: "Settings", active: false, icon: "M7 4.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM1 7h1.5M11.5 7H13M7 1v1.5M7 11.5V13" },
        ].map(({ label, active, icon }) => (
          <button
            key={label}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
              active
                ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 font-medium"
                : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d={icon} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {label}
          </button>
        ))}
      </nav>

      {/* ── Upgrade / Plan active section ── */}
      <div className="p-4 mt-auto">
        {user.plan === "free" ? (
          <div className="rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 p-4 text-white">
            <p className="text-xs font-medium text-blue-200 mb-1">Free plan</p>
            <p className="text-sm font-semibold mb-1">Unlock full access</p>
            <p className="text-xs text-blue-200 mb-3 leading-relaxed">
              Unlimited transfers, priority sync, and more.
            </p>
            <button
              onClick={handlePayment}
              className="w-full bg-white text-blue-700 text-sm font-semibold py-2 rounded-lg hover:bg-blue-50 active:scale-95 transition-all duration-150"
            >
              Upgrade — $10
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800">
            <div className="w-7 h-7 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center flex-shrink-0">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6.5l2.5 2.5 5.5-5.5" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-green-800 dark:text-green-400">Pro plan active</p>
              <p className="text-xs text-green-600 dark:text-green-500">All features unlocked</p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}