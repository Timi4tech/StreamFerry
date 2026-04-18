import DarkModeToggle from "./DarkModeToggle";

export default function Navbar({ darkMode, setDarkMode, onMenuClick }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-14 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 transition-colors duration-200">

      {/* Left — mobile hamburger + page title */}
      <div className="flex items-center gap-3">

        {/* Hamburger — only visible on mobile */}
        <button
          onClick={onMenuClick}
          aria-label="Open menu"
          className="lg:hidden p-2 -ml-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M2 4.5h14M2 9h14M2 13.5h14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>

        {/* Page title */}
        <div>
          <h1 className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
            Dashboard
          </h1>
          <p className="text-xs text-gray-400 dark:text-gray-500 leading-none mt-0.5 hidden sm:block">
            Manage your Zoom recordings
          </p>
        </div>
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-2">

        {/* Notification bell */}
        <button
          aria-label="Notifications"
          className="relative p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 1.5A4.5 4.5 0 003.5 6v2.5L2 10.5h12L12.5 8.5V6A4.5 4.5 0 008 1.5zM6.5 10.5a1.5 1.5 0 003 0"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {/* Unread dot */}
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-blue-500" />
        </button>

        {/* Divider */}
        <div className="w-px h-5 bg-gray-100 dark:bg-gray-800 mx-1" />

        {/* Dark mode toggle */}
        <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

      </div>
    </header>
  );
}