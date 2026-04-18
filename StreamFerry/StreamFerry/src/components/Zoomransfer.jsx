import React, { useState } from "react";
import { googleDriveSyncRecordings, oneDriveRecordingsSync } from "../api";

const GoogleIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path d="M15.68 8.18c0-.57-.05-1.11-.14-1.64H8v3.1h4.3a3.67 3.67 0 01-1.6 2.41v2h2.58c1.51-1.39 2.4-3.44 2.4-5.87z" fill="#4285F4"/>
    <path d="M8 16c2.16 0 3.97-.72 5.3-1.94l-2.59-2.01c-.72.48-1.63.77-2.71.77-2.08 0-3.85-1.41-4.48-3.3H.85v2.07A8 8 0 008 16z" fill="#34A853"/>
    <path d="M3.52 9.52A4.81 4.81 0 013.27 8c0-.53.09-1.04.25-1.52V4.41H.85A8 8 0 000 8c0 1.29.31 2.51.85 3.59l2.67-2.07z" fill="#FBBC05"/>
    <path d="M8 3.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 00.85 4.41L3.52 6.48C4.15 4.59 5.92 3.18 8 3.18z" fill="#EA4335"/>
  </svg>
);

const OneDriveIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <path d="M9.5 6.5a4 4 0 00-7.7 1.1A3 3 0 002.5 13H11a3 3 0 00.5-5.95A4 4 0 009.5 6.5z" fill="#0078D4"/>
    <path d="M13.2 7.6a2.5 2.5 0 01.3 4.9H11a3 3 0 00.5-5.95 4 4 0 00-1.2-1.55 2.5 2.5 0 012.9 2.6z" fill="#28A8E8"/>
  </svg>
);

const FolderIcon = () => (
  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
    <path d="M1 3.5A1.5 1.5 0 012.5 2h2.38l1.5 1.5H11.5A1.5 1.5 0 0113 5v5.5A1.5 1.5 0 0111.5 12h-9A1.5 1.5 0 011 10.5v-7z"
      stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
  </svg>
);

const VideoIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <rect x="1" y="2.5" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M8 5l3-1.5v5L8 7V5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
  </svg>
);

const destinations = [
  { id: "google", label: "Google Drive", Icon: GoogleIcon },
  { id: "onedrive", label: "OneDrive", Icon: OneDriveIcon },
];

function ChecklistItem({ label, met }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
        met
          ? "bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400"
          : "bg-gray-100 dark:bg-gray-700 text-gray-300 dark:text-gray-600"
      }`}>
        {met ? (
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
            <path d="M1 4.5l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
            <circle cx="3" cy="3" r="2" stroke="currentColor" strokeWidth="1.2"/>
          </svg>
        )}
      </span>
      <span className={`text-xs ${met ? "text-gray-700 dark:text-gray-200" : "text-gray-400 dark:text-gray-500"}`}>
        {label}
      </span>
    </div>
  );
}

export default function ZoomTransfer({
  googleDriveFolder,
  oneDriveFolder,
  selectedZoomRecordings,
}) {
  const [destination, setDestination] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [transferStatus, setTransferStatus] = useState(null); // null | "success" | "error"
  const [errorMsg, setErrorMsg] = useState("");
  const [doneMessage, setDoneMessage] = useState("");

  const selectedFolder =
    destination === "google" ? googleDriveFolder
    : destination === "onedrive" ? oneDriveFolder
    : null;

  const folderName = selectedFolder?.name || selectedFolder?.folderName;

  const checks = {
    destination: !!destination,
    folder: !!selectedFolder,
    recordings: selectedZoomRecordings.length > 0,
  };
  const isReady = checks.destination && checks.folder && checks.recordings;

  const handleUpload = async () => {
    if (!isReady || uploading) return;
    setUploading(true);
    setTransferStatus(null);
    setErrorMsg("");
    setDoneMessage("");

    try {
      let res;
      if (destination === "onedrive") {
        res = await oneDriveRecordingsSync({ oneDriveFolder, selectedZoomRecordings });
      } else {
        res = await googleDriveSyncRecordings({ selectedZoomRecordings, googleDriveFolder });
      }
      setDoneMessage(res.data.status || "Transfer complete");
      setTransferStatus("success");
    } catch (err) {
      console.error(err);
      setErrorMsg(err?.response?.data?.message || err.message || "Upload failed. Please try again.");
      setTransferStatus("error");
    } finally {
      setUploading(false);
    }
  };

  const handleReset = () => {
    setTransferStatus(null);
    setErrorMsg("");
    setDoneMessage("");
  };

  return (
    <div className="flex flex-col gap-5">

      {/* Header */}
      <div>
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
          Transfer Recordings
        </h3>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
          Send Zoom recordings to cloud storage
        </p>
      </div>

      {/* ── Destination selector ── */}
      <div>
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
          Destination
        </p>
        <div className="grid grid-cols-2 gap-2">
          {destinations.map(({ id, label, Icon }) => {
            const active = destination === id;
            const folderForDest = id === "google" ? googleDriveFolder : oneDriveFolder;
            return (
              <button
                key={id}
                onClick={() => { setDestination(id); handleReset(); }}
                disabled={uploading}
                className={`flex flex-col items-center gap-1.5 px-3 py-3 rounded-xl border text-xs font-medium transition-all duration-150 ${
                  active
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                    : "border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                }`}
              >
                <Icon />
                <span>{label}</span>
                {folderForDest && (
                  <span className={`text-xs truncate max-w-full px-1.5 py-0.5 rounded-md ${
                    active
                      ? "bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-300"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500"
                  }`}>
                    {folderForDest.name || folderForDest.folderName}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Pre-flight checklist ── */}
      <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-700/40 space-y-2">
        <ChecklistItem label="Destination selected" met={checks.destination} />
        <ChecklistItem
          label={
            checks.folder
              ? `Folder: ${folderName}`
              : `${destination ? (destination === "google" ? "Google Drive" : "OneDrive") : "Storage"} folder selected`
          }
          met={checks.folder}
        />
        <ChecklistItem
          label={
            checks.recordings
              ? `${selectedZoomRecordings.length} recording${selectedZoomRecordings.length !== 1 ? "s" : ""} selected`
              : "Recordings selected"
          }
          met={checks.recordings}
        />
      </div>

      {/* ── Recordings list ── */}
      {selectedZoomRecordings.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
            Queue ({selectedZoomRecordings.length})
          </p>
          <div className="max-h-40 overflow-y-auto space-y-1 -mx-1 px-1">
            {selectedZoomRecordings.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700/40 border border-gray-100 dark:border-gray-700"
              >
                <span className="text-gray-400 dark:text-gray-500 flex-shrink-0">
                  <VideoIcon />
                </span>
                <span className="text-xs text-gray-700 dark:text-gray-200 truncate flex-1">
                  {rec.file_name || "Untitled"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Status feedback ── */}
      {transferStatus === "success" && (
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0 text-green-500">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M4 7.5l2 2 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div>
            <p className="text-xs font-semibold text-green-800 dark:text-green-300">Transfer complete</p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">{doneMessage}</p>
          </div>
        </div>
      )}

      {transferStatus === "error" && (
        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0 text-red-500">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M7 4v3.5M7 9.5v.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <div className="flex-1">
            <p className="text-xs font-semibold text-red-800 dark:text-red-300">Transfer failed</p>
            <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">{errorMsg}</p>
          </div>
        </div>
      )}

      {/* ── Transfer button ── */}
      <button
        onClick={handleUpload}
        disabled={!isReady || uploading}
        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
          uploading
            ? "bg-blue-500 text-white cursor-wait"
            : isReady
            ? transferStatus === "success"
              ? "bg-green-600 hover:bg-green-700 text-white active:scale-95"
              : "bg-blue-600 hover:bg-blue-700 text-white active:scale-95"
            : "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
        }`}
      >
        {uploading ? (
          <>
            <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 6"/>
            </svg>
            Transferring…
          </>
        ) : transferStatus === "success" ? (
          <>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M2 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Transfer again
          </>
        ) : (
          <>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M6.5 1v8M3 6l3.5 3.5L10 6M2 11h9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {isReady
              ? `Transfer ${selectedZoomRecordings.length} recording${selectedZoomRecordings.length !== 1 ? "s" : ""}`
              : "Transfer Recordings"}
          </>
        )}
      </button>

    </div>
  );
}