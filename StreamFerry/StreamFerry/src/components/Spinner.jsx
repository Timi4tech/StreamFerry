// components/Spinner.jsx
import React from "react";

export default function Spinner() {
  return (
    <div className="spinner-overlay">
      <div className="spinner"></div>

      {/* Styles */}
      <style jsx>{`
        .spinner-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background-color: rgba(255, 255, 255, 0.7); /* semi-transparent background */
          z-index: 9999;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 5px solid #ccc;
          border-top-color: #007bff; /* blue accent */
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}