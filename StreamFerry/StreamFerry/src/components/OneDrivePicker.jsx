import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getoneDriveFolders } from "../api";

const OneDriveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M9.5 6.5a4 4 0 00-7.7 1.1A3 3 0 002.5 13H11a3 3 0 00.5-5.95A4 4 0 009.5 6.5z" fill="#0078D4"/>
    <path d="M13.2 7.6a2.5 2.5 0 01.3 4.9H11a3 3 0 00.5-5.95 4 4 0 00-1.2-1.55 2.5 2.5 0 012.9 2.6z" fill="#28A8E8"/>
  </svg>
);

const FolderIcon = ({ size = 14, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className={className}>
    <path d="M1 3.5A1.5 1.5 0 012.5 2h2.38l1.5 1.5H11.5A1.5 1.5 0 0113 5v5.5A1.5 1.5 0 0111.5 12h-9A1.5 1.5 0 011 10.5v-7z"
      stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
  </svg>
);

export default function OneDrivePicker({ onSelect }) {
  const [authSuccess, setAuthSuccess] = useState(false);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [confirmedFolder, setConfirmedFolder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("onedriveauthsuccess") === "true") {
      setAuthSuccess(true);
    }
  }, [searchParams]);

  // Close modal on Escape key
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setShowModal(false); };
    if (showModal) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showModal]);

  const fetchFolders = async () => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await getoneDriveFolders();
      setFolders(res.data.folder || []);
      setShowModal(true);
      setStatus("idle");
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to load folders. Please try again.");
      setStatus("error");
    }
  };

  const handleConfirm = () => {
    if (!selectedFolder) return;
    setConfirmedFolder(selectedFolder);
    onSelect(selectedFolder);
    setShowModal(false);
  };

  const handleDisconnect = () => {
    setAuthSuccess(false);
    setConfirmedFolder(null);
    setSelectedFolder(null);
    setFolders([]);
    setErrorMsg("");
    onSelect(null);
  };

  const filteredFolders = folders.filter((f) =>
    f.folderName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 flex items-center justify-center">
              <OneDriveIcon />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
                OneDrive
              </h3>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 leading-none">
                {authSuccess ? "Connected" : "Not connected"}
              </p>
            </div>
          </div>
          <span className={`w-2 h-2 rounded-full ${authSuccess ? "bg-green-400" : "bg-gray-300 dark:bg-gray-600"}`} />
        </div>

        {/* Error banner */}
        {status === "error" && (
          <div className="mb-3 flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0 text-red-500">
              <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.3"/>
              <path d="M7 4v3.5M7 9.5v.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
            </svg>
            <p className="text-xs text-red-600 dark:text-red-400">{errorMsg}</p>
          </div>
        )}

        {/* CTA */}
        {!authSuccess ? (
          <button
            onClick={() => (window.location.href = `${import.meta.env.VITE_BACKEND_URL}/onedrive/onedriveauthurl`)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 active:scale-95 transition-all duration-150"
          >
            <OneDriveIcon />
            Connect OneDrive
          </button>
        ) : (
          <div className="space-y-3">
            {confirmedFolder ? (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
                <span className="text-blue-500 dark:text-blue-400">
                  <FolderIcon />
                </span>
                <span className="text-xs font-medium text-blue-800 dark:text-blue-300 truncate flex-1">
                  {confirmedFolder.folderName}
                </span>
                <button
                  onClick={fetchFolders}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline flex-shrink-0"
                >
                  Change
                </button>
              </div>
            ) : (
              <button
                onClick={fetchFolders}
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium active:scale-95 transition-all duration-150"
              >
                {status === "loading" ? (
                  <>
                    <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 6"/>
                    </svg>
                    Loading folders…
                  </>
                ) : (
                  <>
                    <FolderIcon />
                    Choose folder
                  </>
                )}
              </button>
            )}

            <button
              onClick={handleDisconnect}
              className="w-full text-xs text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors py-1"
            >
              Disconnect OneDrive
            </button>
          </div>
        )}
      </div>

      {/* ── Folder picker modal ── */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}
        >
          <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col max-h-[85vh] border border-gray-100 dark:border-gray-700">

            {/* Modal header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
              <div>
                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Select a folder
                </h2>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                  {folders.length} folder{folders.length !== 1 ? "s" : ""} available
                </p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Close"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Search */}
            {folders.length > 5 && (
              <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-700">
                <div className="relative">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <circle cx="5.5" cy="5.5" r="4" stroke="currentColor" strokeWidth="1.3"/>
                    <path d="M10 10l-2-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                  </svg>
                  <input
                    type="text"
                    placeholder="Search folders…"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
                  />
                </div>
              </div>
            )}

            {/* Folder list */}
            <div className="flex-1 overflow-y-auto">
              {filteredFolders.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <FolderIcon size={24} className="text-gray-300 dark:text-gray-600 mb-2" />
                  <p className="text-sm text-gray-400 dark:text-gray-500">
                    {searchQuery ? "No folders match your search" : "No folders found"}
                  </p>
                </div>
              ) : (
                <div className="p-2 space-y-0.5">
                  {filteredFolders.map((folder) => {
                    const isSelected = selectedFolder?.folderId === folder.folderId;
                    return (
                      <button
                        key={folder.folderId}
                        onClick={() => setSelectedFolder(folder)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                          isSelected
                            ? "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                        }`}
                      >
                        <span className={isSelected ? "text-blue-500" : "text-gray-400"}>
                          <FolderIcon />
                        </span>
                        <span className="text-sm font-medium truncate">{folder.folderName}</span>
                        {isSelected && (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="ml-auto flex-shrink-0 text-blue-500">
                            <path d="M2 6.5l2.5 2.5 5.5-5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Modal footer */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-gray-100 dark:border-gray-700">
              <span className="text-xs text-gray-400 dark:text-gray-500 truncate">
                {selectedFolder ? `Selected: ${selectedFolder.folderName}` : "No folder selected"}
              </span>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  disabled={!selectedFolder}
                  onClick={handleConfirm}
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition-all duration-150"
                >
                  Confirm
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}