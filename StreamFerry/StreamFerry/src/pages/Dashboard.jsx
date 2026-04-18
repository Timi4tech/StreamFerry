import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import GoogleDrivePicker from "../components/GoogleDrivePicker";
import OneDrivePicker from "../components/OneDrivePicker";
import ZoomList from "../components/ZoomList";
import ZoomTransfer from "../components/Zoomransfer";

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [googleDriveFolder, setGoogleDriveFolder] = useState(null);
  const [oneDriveFolder, setOneDriveFolder] = useState(null);
  const [selectedRecordings, setSelectedRecordings] = useState([]);

  const user = {
    username: "John Doe",
    email: "john@example.com",
    plan: "free",
  };

  // Connection status derived from state — no extra booleans needed
  const googleConnected = !!googleDriveFolder;
  const onedriveConnected = !!oneDriveFolder;
  const totalConnected = [googleConnected, onedriveConnected].filter(Boolean).length;

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-200">

        {/* ── Mobile sidebar backdrop ── */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <div className="flex min-h-screen">

          {/* ── Sidebar ── */}
          <aside className={`
            fixed inset-y-0 left-0 z-30 w-64 transform transition-transform duration-300 ease-in-out
            lg:relative lg:translate-x-0 lg:z-auto lg:flex-shrink-0
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}>
            <Sidebar
              user={user}
              darkMode={darkMode}
              onClose={() => setSidebarOpen(false)}
            />
          </aside>

          {/* ── Main ── */}
          <div className="flex-1 flex flex-col min-w-0">

            <Navbar
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              onMenuClick={() => setSidebarOpen(true)}
            />

            <main className="flex-1 overflow-y-auto">
              <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-8">

                {/* ── Page intro ── */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-xl font-semibold text-gray-900 dark:text-white tracking-tight">
                      Zoom Transfer
                    </h1>
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                      Connect your cloud storage, select recordings, and transfer in one click.
                    </p>
                  </div>

                  {/* Live status pill */}
                  <div className={`
                    hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium flex-shrink-0
                    ${totalConnected === 2
                      ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400"
                      : totalConnected === 1
                      ? "bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400"}
                  `}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      totalConnected === 2 ? "bg-green-500"
                      : totalConnected === 1 ? "bg-amber-500"
                      : "bg-gray-400"
                    }`} />
                    {totalConnected === 0
                      ? "No storage connected"
                      : totalConnected === 1
                      ? "1 storage connected"
                      : "2 storages connected"}
                  </div>
                </div>

                {/* ── Step 1: Storage Destinations ── */}
                <section aria-labelledby="storage-heading">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h2
                        id="storage-heading"
                        className="text-sm font-semibold text-gray-900 dark:text-white leading-none"
                      >
                        Connect Storage
                      </h2>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                        Authenticate and choose a destination folder
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`
                      bg-white dark:bg-gray-800 rounded-2xl p-5
                      border transition-colors duration-150
                      ${googleConnected
                        ? "border-green-200 dark:border-green-800"
                        : "border-gray-100 dark:border-gray-700"}
                    `}>
                      <GoogleDrivePicker onSelect={setGoogleDriveFolder} />
                    </div>

                    <div className={`
                      bg-white dark:bg-gray-800 rounded-2xl p-5
                      border transition-colors duration-150
                      ${onedriveConnected
                        ? "border-green-200 dark:border-green-800"
                        : "border-gray-100 dark:border-gray-700"}
                    `}>
                      <OneDrivePicker onSelect={setOneDriveFolder} />
                    </div>
                  </div>
                </section>

                {/* ── Step 2: Workspace ── */}
                <section aria-labelledby="workspace-heading">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`
                      w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                      ${totalConnected > 0 ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-700"}
                    `}>
                      <span className={`text-xs font-bold ${totalConnected > 0 ? "text-white" : "text-gray-400 dark:text-gray-500"}`}>
                        2
                      </span>
                    </div>
                    <div>
                      <h2
                        id="workspace-heading"
                        className="text-sm font-semibold text-gray-900 dark:text-white leading-none"
                      >
                        Select &amp; Transfer
                      </h2>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                        Pick recordings then send them to your connected storage
                      </p>
                    </div>

                    {selectedRecordings.length > 0 && (
                      <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        {selectedRecordings.length} selected
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col lg:flex-row gap-4 lg:items-start">

                    {/* Recordings list */}
                    <div className="flex-1 min-w-0 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
                      <ZoomList onSelect={setSelectedRecordings} />
                    </div>

                    {/* Transfer panel */}
                    <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 lg:sticky lg:top-[4.5rem]">
                      <div className={`
                        bg-white dark:bg-gray-800 rounded-2xl p-5
                        border transition-colors duration-150
                        ${selectedRecordings.length > 0 && totalConnected > 0
                          ? "border-blue-200 dark:border-blue-800"
                          : "border-gray-100 dark:border-gray-700"}
                      `}>
                        <ZoomTransfer
                          googleDriveFolder={googleDriveFolder}
                          oneDriveFolder={oneDriveFolder}
                          selectedZoomRecordings={selectedRecordings}
                        />
                      </div>
                    </div>

                  </div>
                </section>

              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}