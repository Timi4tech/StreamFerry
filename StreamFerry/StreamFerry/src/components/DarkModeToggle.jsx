export default function DarkModeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-3 py-1 border rounded hover:bg-gray-300 dark:hover:bg-gray-700"
    >
      {darkMode ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}