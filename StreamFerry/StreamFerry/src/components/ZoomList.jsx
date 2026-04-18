import { useEffect, useState } from "react";
import { api } from "../api";

const RecordingIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.3"/>
    <circle cx="7" cy="7" r="2.5" fill="currentColor"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <rect x="1" y="2" width="9" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M1 5h9M3.5 1v2M7.5 1v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M5.5 3v2.5l1.5 1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const RefreshIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <path d="M11 6.5A4.5 4.5 0 112.5 4M2.5 1.5V4H5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

function SkeletonRow() {
  return (
    <div className="flex items-start gap-3 p-3 rounded-lg animate-pulse">
      <div className="mt-0.5 w-4 h-4 rounded bg-gray-100 dark:bg-gray-700 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3.5 bg-gray-100 dark:bg-gray-700 rounded w-3/4" />
        <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded w-1/2" />
      </div>
    </div>
  );
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function formatTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

function formatDuration(seconds) {
  if (!seconds) return null;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m >= 60) return `${Math.floor(m / 60)}h ${m % 60}m`;
  return `${m}m${s > 0 ? ` ${s}s` : ""}`;
}

export default function ZoomList({ onSelect }) {
  const [zoomRecordings, setZoomRecordings] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const fetchRecordings = async () => {
    setLoading(true);
    setError("");
    setConfirmed(false);
    try {
      const res = await api.get("/zoom/fetchzoomrecordings");
      const recs = res.data.files || [];
      setZoomRecordings(recs);
      if (recs.length === 0) setError("empty");
    } catch (err) {
      console.error(err);
      setError("failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchRecordings(); }, []);

  const toggle = (id) => {
    setConfirmed(false);
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const allSelected = zoomRecordings.length > 0 && selected.size === zoomRecordings.length;
  const someSelected = selected.size > 0 && !allSelected;

  const toggleAll = () => {
    setConfirmed(false);
    if (allSelected) {
      setSelected(new Set());
    } else {
      setSelected(new Set(zoomRecordings.map((r) => r.id)));
    }
  };

  const handleConfirm = () => {
    const selectedRecs = zoomRecordings.filter((r) => selected.has(r.id));
    onSelect(selectedRecs);
    setConfirmed(true);
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-none">
            Zoom Recordings
          </h3>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
            {loading
              ? "Fetching recordings…"
              : error === "empty"
              ? "No recordings found"
              : error === "failed"
              ? "Could not load"
              : `${zoomRecordings.length} recording${zoomRecordings.length !== 1 ? "s" : ""}`}
          </p>
        </div>
        <button
          onClick={fetchRecordings}
          disabled={loading}
          aria-label="Refresh recordings"
          className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 transition-colors"
        >
          <RefreshIcon />
        </button>
      </div>

      {/* Error state */}
      {error === "failed" && !loading && (
        <div className="flex items-start gap-2 p-3 mb-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0 text-red-500">
            <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M7 4v3.5M7 9.5v.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <div className="flex-1">
            <p className="text-xs text-red-600 dark:text-red-400">Failed to load recordings.</p>
            <button onClick={fetchRecordings} className="text-xs text-red-500 hover:underline mt-0.5">
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Select-all bar — only shown when recordings exist */}
      {!loading && !error && zoomRecordings.length > 0 && (
        <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-lg bg-gray-50 dark:bg-gray-700/50">
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={allSelected}
              ref={(el) => { if (el) el.indeterminate = someSelected; }}
              onChange={toggleAll}
              className="w-3.5 h-3.5 rounded border-gray-300 text-blue-600 cursor-pointer"
            />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              {allSelected ? "Deselect all" : "Select all"}
            </span>
          </label>
          {selected.size > 0 && (
            <span className="text-xs text-gray-400 dark:text-gray-500">
              {selected.size} of {zoomRecordings.length} selected
            </span>
          )}
        </div>
      )}

      {/* List */}
      <div className="overflow-y-auto max-h-96 space-y-1 -mx-1 px-1">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <SkeletonRow key={i} />)
        ) : error === "empty" ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-3 text-gray-300 dark:text-gray-600">
              <RecordingIcon />
            </div>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">No recordings yet</p>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              Your Zoom cloud recordings will appear here
            </p>
          </div>
        ) : error !== "failed" ? (
          zoomRecordings.map((rec) => {
            const isChecked = selected.has(rec.id);
            const duration = formatDuration(rec.duration);
            return (
              <label
                key={rec.id}
                className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  isChecked
                    ? "bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800"
                    : "border border-transparent hover:bg-gray-50 dark:hover:bg-gray-700/50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggle(rec.id)}
                  className="mt-0.5 w-3.5 h-3.5 rounded border-gray-300 text-blue-600 cursor-pointer flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${
                    isChecked
                      ? "text-blue-800 dark:text-blue-200"
                      : "text-gray-800 dark:text-gray-100"
                  }`}>
                    {rec.file_name || "Untitled Meeting"}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                    <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                      <CalendarIcon />
                      {formatDate(rec.recording_start)}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                      <ClockIcon />
                      {formatTime(rec.recording_start)}
                    </span>
                    {duration && (
                      <span className="text-xs text-gray-400 dark:text-gray-500">
                        · {duration}
                      </span>
                    )}
                  </div>
                </div>
                {isChecked && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="mt-1 flex-shrink-0 text-blue-500">
                    <path d="M2 6.5l2.5 2.5 5.5-5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </label>
            );
          })
        ) : null}
      </div>

      {/* Footer */}
      {!loading && !error && zoomRecordings.length > 0 && (
        <div className="pt-4 mt-3 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={handleConfirm}
            disabled={selected.size === 0}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
              selected.size > 0
                ? confirmed
                  ? "bg-green-500 text-white"
                  : "bg-blue-600 hover:bg-blue-700 active:scale-95 text-white"
                : "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
            }`}
          >
            {confirmed ? (
              <>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M2 7l3 3 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Selection confirmed
              </>
            ) : (
              `Confirm ${selected.size > 0 ? `${selected.size} ` : ""}recording${selected.size !== 1 ? "s" : ""}`
            )}
          </button>
        </div>
      )}
    </div>
  );
}