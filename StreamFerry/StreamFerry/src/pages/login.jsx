import React, { useState, useEffect } from 'react';

export default function StreamFerryAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleZoomAuth = () => {
    setIsLoading(true);
    
    // Simulate OAuth redirect (in production, redirect to Zoom OAuth URL)
    setTimeout(() => {
       window.location.href = `${import.meta.env.VITE_BACKEND_URL}/zoom/zoomauthurl`; // Redirect to backend Zoom OAuth endpoint
      console.log('Initiating Zoom OAuth...');
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-5 relative overflow-hidden font-sans">
      {/* Animated background elements */}
      <div className="absolute top-[-50%] right-[-20%] w-[600px] h-[600px] bg-blue-400/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-[-30%] left-[-10%] w-[500px] h-[500px] bg-green-400/5 rounded-full blur-3xl animate-float-reverse" />

      <div 
        className={`relative z-10 w-full max-w-[480px] transition-all duration-700 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="bg-white rounded-3xl shadow-xl shadow-blue-500/10 p-12 hover:shadow-2xl hover:shadow-blue-500/15 transition-all duration-300">
          
          {/* Brand Header */}
          <div className="text-center mb-10">
            <div className="mb-6 animate-logo-float">
              <StreamFerryLogo />
            </div>
            
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent tracking-tight">
              StreamFerry
            </h1>
            <p className="text-slate-500 text-sm tracking-wide">
              Sync Your Recordings
            </p>
          </div>

          {/* Auth Content */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-slate-900 mb-3">
                Connect with Zoom
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Securely authenticate with your Zoom account to sync and manage your recordings seamlessly.
              </p>
            </div>

            {/* Zoom Auth Button */}
            <button
              onClick={handleZoomAuth}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-90 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              
              {isLoading ? (
                <>
                  <svg className="w-6 h-6 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                  <span>Continue with Zoom</span>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
              <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                Secure Connection
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
            </div>

            {/* Features */}
            <div className="space-y-3">
              <FeatureItem 
                icon={<CheckCircleIcon />}
                text="Automatic recording sync"
              />
              <FeatureItem 
                icon={<LockIcon />}
                text="Bank-level encryption"
              />
              <FeatureItem 
                icon={<BoltIcon />}
                text="Lightning-fast transfers"
              />
            </div>

            {/* Security Badge */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-full text-xs font-semibold">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                OAuth 2.0 Secured
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-xs text-slate-500">
            By continuing, you agree to our{' '}
            <a href="#" className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-colors">
              Terms of Service
            </a>
            {' '}and{' '}
            <a href="#" className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.1); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 30px) scale(1.1); }
        }
        @keyframes logo-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
        .animate-float-reverse {
          animation: float-reverse 25s ease-in-out infinite;
        }
        .animate-logo-float {
          animation: logo-float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

// Feature Item Component
function FeatureItem({ icon, text }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-slate-100 hover:translate-x-1 transition-all duration-300 group">
      <div className="text-blue-600 flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <span className="text-sm text-slate-800 font-medium">
        {text}
      </span>
    </div>
  );
}

// Icons
function CheckCircleIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

// StreamFerry Logo Component
function StreamFerryLogo() {
  return (
    <svg className="w-32 h-auto mx-auto" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#4A9FE8', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#2B7AC7', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#1B5A9D', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: '#FF8C42', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#FFA726', stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient id="greenGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#66BB6A', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#4CAF50', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      
      {/* Back cloud (blue) */}
      <ellipse cx="60" cy="50" rx="35" ry="28" fill="url(#cloudGradient)" opacity="0.9" />
      <ellipse cx="40" cy="55" rx="28" ry="23" fill="url(#cloudGradient)" />
      <ellipse cx="75" cy="58" rx="30" ry="25" fill="url(#cloudGradient)" opacity="0.95" />
      
      {/* Green cloud (right side) */}
      <ellipse cx="150" cy="55" rx="32" ry="26" fill="url(#greenGradient)" opacity="0.9" />
      <ellipse cx="130" cy="60" rx="26" ry="22" fill="url(#greenGradient)" />
      <ellipse cx="165" cy="62" rx="28" ry="24" fill="url(#greenGradient)" opacity="0.95" />
      
      {/* Play button circle (white) */}
      <circle cx="100" cy="45" r="22" fill="white" opacity="0.98" />
      
      {/* Play triangle (blue) */}
      <polygon points="94,37 94,53 108,45" fill="#2B7AC7" />
      
      {/* Arrow/lightning bolt (orange) */}
      <path d="M 85 35 L 95 25 L 88 35 L 100 30 L 85 50 L 92 40 L 80 45 Z" 
            fill="url(#arrowGradient)" opacity="0.95" />
      
      {/* Upward arrow (green) */}
      <path d="M 115 50 L 125 35 L 120 42 L 120 55 L 115 55 Z" 
            fill="url(#greenGradient)" opacity="0.9" />
      <polygon points="125,35 130,42 120,42" fill="url(#greenGradient)" opacity="0.9" />
    </svg>
  );
}