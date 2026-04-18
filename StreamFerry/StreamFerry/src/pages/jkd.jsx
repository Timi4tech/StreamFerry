import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import GoogleDrivePicker from "../components/GoogleDrivePicker";
import OneDrivePicker from "../components/OneDrivePicker";
import ZoomList from "../components/ZoomList";
import ZoomTransfer from "../components/Zoomransfer";

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [googleDriveFolder, setGoogleDriveFolder] = useState();
  const [oneDriveFolder, setOneDriveFolder] = useState();
  const [selectedRecordings, setSelectedRecordings] = useState([]);

  const user = {
    username: "John Doe",
    email: "john@example.com",
    plan: "free",
  };

  return (
    <div className={darkMode ? "dark bg-gray-900 text-white min-h-screen" : "bg-gray-50 min-h-screen"}>
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <Sidebar user={user} darkMode={darkMode} />

        {/* Main Content */}
        <div className="flex-1 flex flex-col">

          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

          <div className="p-4 md:p-6 space-y-8">

            {/* ===== Drive Pickers Section ===== */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Storage Destinations</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
                  <GoogleDrivePicker onSelect={setGoogleDriveFolder} />
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
                  <OneDrivePicker onSelect={setOneDriveFolder} />
                </div>
              </div>
            </div>

            {/* ===== Workspace Section ===== */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Zoom Workspace</h2>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Zoom List (takes 2 columns on desktop) */}
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
                  <ZoomList onSelect={setSelectedRecordings} />
                </div>

                {/* Transfer Panel (sticky on desktop) */}
                <div className="lg:col-span-1">
                  <div className="lg:sticky lg:top-6 bg-white dark:bg-gray-800 rounded-2xl shadow p-4">
                    <ZoomTransfer
                      googleDriveFolder={googleDriveFolder}
                      oneDriveFolder={oneDriveFolder}
                      selectedZoomRecordings={selectedRecordings}
                    />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}