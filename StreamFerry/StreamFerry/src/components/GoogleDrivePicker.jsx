import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getGoogleDriveSession } from "../api";

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M15.68 8.18c0-.57-.05-1.11-.14-1.64H8v3.1h4.3a3.67 3.67 0 01-1.6 2.41v2h2.58c1.51-1.39 2.4-3.44 2.4-5.87z" fill="#4285F4"/>
    <path d="M8 16c2.16 0 3.97-.72 5.3-1.94l-2.59-2.01c-.72.48-1.63.77-2.71.77-2.08 0-3.85-1.41-4.48-3.3H.85v2.07A8 8 0 008 16z" fill="#34A853"/>
    <path d="M3.52 9.52A4.81 4.81 0 013.27 8c0-.53.09-1.04.25-1.52V4.41H.85A8 8 0 000 8c0 1.29.31 2.51.85 3.59l2.67-2.07z" fill="#FBBC05"/>
    <path d="M8 3.18c1.17 0 2.23.4 3.06 1.2l2.3-2.3A8 8 0 00.85 4.41L3.52 6.48C4.15 4.59 5.92 3.18 8 3.18z" fill="#EA4335"/>
  </svg>
);

const FolderIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M1 3.5A1.5 1.5 0 012.5 2h2.38l1.5 1.5H11.5A1.5 1.5 0 0113 5v5.5A1.5 1.5 0 0111.5 12h-9A1.5 1.5 0 011 10.5v-7z"
      stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
  </svg>
);

export default function GoogleDrivePicker({ onSelect }) {
  const [pickerLoaded, setPickerLoaded] = useState(false);
  const [searchParams] = useSearchParams();
  const [authSuccess, setAuthSuccess] = useState(false);
  const [accessToken, setAccessToken] = useState("");
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [errorMsg, setErrorMsg] = useState("");

  const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;

  // Load Picker script
  useEffect(() => {
    const loadScript = () =>
      new Promise((resolve) => {
        if (document.getElementById("gapi")) return resolve();
        const script = document.createElement("script");
        script.id = "gapi";
        script.src = "https://apis.google.com/js/api.js";
        script.onload = resolve;
        document.body.appendChild(script);
      });

    loadScript().then(() => {
      window.gapi.load("picker", () => setPickerLoaded(true));
    });
  }, []);

  // Handle OAuth callback
  useEffect(() => {
    const googleAuthSuccess = searchParams.get("googledriveauthsuccess");
    if (googleAuthSuccess === "true") {
      setAuthSuccess(true);
      fetchToken();
    }
  }, [searchParams]);

  const handleAuth = () => {
    window.location.href = `${import.meta.env.VITE_BACKEND_URL}/google/authgoogle`;
  };

  const fetchToken = async () => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await getGoogleDriveSession();
      if (res.data.accessToken) {
        setAccessToken(res.data.accessToken);
        setStatus("idle");
      } else {
        throw new Error("No access token returned");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrorMsg("Failed to retrieve session. Please reconnect.");
    }
  };

  const openPicker = () => {
    if (!pickerLoaded || !accessToken) return;

    const view = new window.google.picker.DocsView()
      .setIncludeFolders(true)
      .setSelectFolderEnabled(true);

    const picker = new window.google.picker.PickerBuilder()
      .addView(view)
      .setOAuthToken(accessToken)
      .setDeveloperKey(API_KEY)
      .setCallback((data) => {
        if (data.action === window.google.picker.Action.PICKED) {
          const { id, name, mimeType } = data.docs[0];
          if (mimeType === "application/vnd.google-apps.folder") {
            setSelectedFolder({ id, name });
            onSelect({ id, name });
          }
        }
      })
      .build();

    picker.setVisible(true);
  };

  const handleDisconnect = () => {
    setAuthSuccess(false);
    setAccessToken("");
    setSelectedFolder(null);
    setStatus("idle");
    setErrorMsg("");
    onSelect(null);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-100 dark:border-gray-600 flex items-center justify-center">
            <GoogleIcon />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
              Google Drive
            </h3>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 leading-none">
              {authSuccess ? "Connected" : "Not connected"}
            </p>
          </div>
        </div>

        {/* Status dot */}
        <span
          className={`w-2 h-2 rounded-full ${
            authSuccess
              ? "bg-green-400"
              : "bg-gray-300 dark:bg-gray-600"
          }`}
        />
      </div>

      {/* Body */}
      {status === "error" && (
        <div className="mb-3 flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0 text-red-500">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M7 4v3.5M7 9.5v.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <p className="text-xs text-red-600 dark:text-red-400">{errorMsg}</p>
        </div>
      )}

      {!authSuccess ? (
        <button
          onClick={handleAuth}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600 active:scale-95 transition-all duration-150"
        >
          <GoogleIcon />
          Connect Google Drive
        </button>
      ) : (
        <div className="space-y-3">
          {/* Selected folder display */}
          {selectedFolder ? (
            <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800">
              <span className="text-green-600 dark:text-green-400">
                <FolderIcon />
              </span>
              <span className="text-xs font-medium text-green-800 dark:text-green-300 truncate flex-1">
                {selectedFolder.name}
              </span>
              <button
                onClick={openPicker}
                className="text-xs text-green-600 dark:text-green-400 hover:underline flex-shrink-0"
              >
                Change
              </button>
            </div>
          ) : (
            <button
              disabled={!pickerLoaded || status === "loading"}
              onClick={openPicker}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium active:scale-95 transition-all duration-150"
            >
              {status === "loading" ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 6"/>
                  </svg>
                  Connecting…
                </>
              ) : !pickerLoaded ? (
                <>
                  <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 6"/>
                  </svg>
                  Loading picker…
                </>
              ) : (
                <>
                  <FolderIcon />
                  Choose folder
                </>
              )}
            </button>
          )}

          {/* Disconnect link */}
          <button
            onClick={handleDisconnect}
            className="w-full text-xs text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors py-1"
          >
            Disconnect Google Drive
          </button>
        </div>
      )}
    </div>
  );
}