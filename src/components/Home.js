import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Iridescence from './Iridescence';
import Login from './Login';
import Register from './Register';

export default function Home() {
  const navigate = useNavigate();
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'

  const handleGetStarted = () => {
    setShowAuth(true);
  };

  const handleBackToHome = () => {
    setShowAuth(false);
  };

  const switchToLogin = () => {
    setAuthMode('login');
  };

  const switchToRegister = () => {
    setAuthMode('register');
  };

  // Feature cards data with enhanced icons
  const features = [
    {
      title: "Smart Organization",
      description: "Organize your books with custom tags, genres, and personal ratings.",
      icon: (
        <div className="relative">
          <svg className="w-10 h-10 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
          </svg>
          <div className="absolute inset-0 bg-cyan-400 rounded-full blur-sm opacity-70 animate-pulse"></div>
        </div>
      ),
      color: "from-cyan-500 to-blue-600",
      borderColor: "border-cyan-400/50"
    },
    {
      title: "AI Recommendations",
      description: "Get personalized book recommendations powered by advanced AI algorithms.",
      icon: (
        <div className="relative">
          <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <div className="absolute inset-0 bg-purple-400 rounded-full blur-sm opacity-70 animate-pulse"></div>
        </div>
      ),
      color: "from-purple-500 to-pink-600",
      borderColor: "border-purple-400/50"
    },
    {
      title: "AI Book Generation",
      description: "Create unique book content and stories with our advanced AI generation tools.",
      icon: (
        <div className="relative">
          <svg className="w-10 h-10 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <div className="absolute inset-0 bg-pink-400 rounded-full blur-sm opacity-70 animate-pulse"></div>
        </div>
      ),
      color: "from-pink-500 to-rose-600",
      borderColor: "border-pink-400/50"
    }
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Cyberpunk iridescent background effect */}
      <Iridescence 
        color={[0.0, 1.0, 1.0]} 
        speed={0.5} 
        amplitude={0.2} 
        className="absolute inset-0 opacity-40"
      />
      <Iridescence 
        color={[1.0, 0.0, 0.8]} 
        speed={0.3} 
        amplitude={0.15} 
        className="absolute inset-0 opacity-30"
      />
      
      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center min-h-screen px-4 py-12">
        {!showAuth ? (
          // Landing page content
          <div className="w-full max-w-6xl mx-auto">
            {/* Header with logo */}
            <div className="flex justify-center mb-16">
              <div className="flex items-center space-x-3">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/50 border border-cyan-400/30">
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-white tracking-tight">
                    <span className="text-cyan-400">BOOK</span> <span className="text-purple-400">HAVEN</span>
                  </h1>
                  <p className="text-cyan-300 text-sm">Your Digital Library</p>
                </div>
              </div>
            </div>
            
            {/* Hero section */}
            <div className="text-center mb-20">
              <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight mb-6">
                <span className="block">Discover Your Next</span>
                <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mt-2">
                  Favorite Book
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12">
                Organize your collection, discover new reads, and create unique content 
                with our <span className="text-cyan-400">AI-powered</span> book management system.
              </p>
              
              {/* CTA Button */}
              <button
                onClick={handleGetStarted}
                className="px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-full text-xl shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 transform hover:-translate-y-1 transition-all duration-300 hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-4 focus:ring-cyan-500 focus:ring-opacity-50 relative overflow-hidden group"
              >
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-10 group-hover:opacity-0 transition-opacity duration-300"></div>
              </button>
            </div>
            
            {/* Features section */}
            <div>
              <h2 className="text-4xl font-bold text-center text-white mb-16">Core Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className={`bg-gray-900/60 backdrop-blur-lg rounded-2xl p-8 border ${feature.borderColor} shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 relative overflow-hidden group`}
                  >
                    {/* Cyberpunk corner accents */}
                    <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-cyan-400 rounded-tl-xl"></div>
                    <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-purple-400 rounded-br-xl"></div>
                    
                    <div className="relative z-10">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 shadow-lg`}>
                        {feature.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                      <p className="text-gray-300">{feature.description}</p>
                    </div>
                    
                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          // Authentication forms container
          <div className="w-full max-w-md">
            {/* Back button */}
            <button
              onClick={handleBackToHome}
              className="flex items-center text-cyan-300 hover:text-cyan-200 mb-6 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </button>
            
            {/* Auth forms container with tab navigation */}
            <div className="bg-gray-900/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-400/30 overflow-hidden relative">
              {/* Cyberpunk corner accents */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-cyan-400 rounded-tl-xl"></div>
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-purple-400 rounded-br-xl"></div>
              
              {/* Logo in auth form */}
              <div className="flex justify-center pt-8 relative z-10">
                <div className="flex items-center space-x-2">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center border border-cyan-400/30">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h1 className="text-2xl font-bold text-white">
                    <span className="text-cyan-400">BOOK</span> <span className="text-purple-400">HAVEN</span>
                  </h1>
                </div>
              </div>
              
              {/* Tab navigation */}
              <div className="flex border-b border-gray-700 mt-6 relative z-10">
                <button
                  onClick={switchToLogin}
                  className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
                    authMode === 'login'
                      ? 'text-white border-b-2 border-cyan-400'
                      : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  Login
                </button>
                <button
                  onClick={switchToRegister}
                  className={`flex-1 py-4 px-6 text-center font-medium transition-colors duration-200 ${
                    authMode === 'register'
                      ? 'text-white border-b-2 border-cyan-400'
                      : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  Register
                </button>
              </div>
              
              {/* Form content */}
              <div className="p-8 relative z-10">
                {authMode === 'login' ? (
                  <Login onSwitchToRegister={switchToRegister} />
                ) : (
                  <Register onSwitchToLogin={switchToLogin} />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent z-10"></div>
      
      {/* Cyberpunk grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
    </div>
  );
}