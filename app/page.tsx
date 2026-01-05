'use client';

import { useState } from 'react';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const quickQuestions = [
    "How can I build a daily routine?",
    "How do I manage my time better?",
    "How can I stay consistent with habits?",
    "How do I stop procrastinating?",
    "How can I improve my communication skills?",
    "How do I gain confidence in myself?",
    "How can I deal with stress in a healthy way?",
    "How do I set realistic goals and achieve them?",
    "How can I improve my focus while studying?",
    "How do I prepare for an interview?",
    "How can I write a good resume?",
    "How do I choose a career path?",
    "How can I improve my English speaking?",
    "How do I handle conflicts with friends/family?",
    "How can I build better boundaries?",
    "How do I stay motivated when things feel hard?",
    "How can I be more productive without burnout?",
    "What are some good money-saving habits?",
    "How do I learn a new skill faster?",
    "What should I do when I feel stuck in life?",
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsSearching(true);
      // TODO: Implement API call here
      setTimeout(() => {
        setIsSearching(false);
        console.log('Search query:', searchQuery);
      }, 1000);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setSearchQuery(question);
    // TODO: Implement API call here
    console.log('Quick question selected:', question);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="flex min-h-screen flex-col items-center px-6 py-16 sm:px-12 md:py-24">
        
        {/* Header Section */}
        <div className="text-center mb-12 mt-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-slate-900 mb-4">
            <span className="text-slate-900">Ask</span>{' '}
            <span className="text-blue-600">aishwarya-didi</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            Get personalized answers and helpful guidance
            <br />
            curated just for you.
          </p>
        </div>

        {/* Search Section */}
        <div className="w-full max-w-4xl mb-12">
          <div className="bg-white rounded-2xl shadow-sm hover:shadow-md p-8 border border-slate-200 transition-shadow">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder="Ask anything..."
                  className="w-full pl-12 pr-4 py-4 text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300 transition-all"
                />
                <svg 
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <button
                onClick={handleSearch}
                disabled={isSearching || !searchQuery.trim()}
                className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md flex items-center justify-center gap-2"
              >
                {isSearching ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Searching...
                  </>
                ) : (
                  <>
                    Search
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Questions Section */}
        <div className="w-full max-w-5xl">
          <h2 className="text-2xl font-semibold text-slate-900 text-center mb-8">
            Try a quick question
          </h2>
          
          <div className="flex flex-wrap justify-center gap-3">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleQuickQuestion(question)}
                className="group px-5 py-3 bg-white text-slate-700 rounded-full border border-slate-200 hover:border-blue-200 hover:bg-blue-50 hover:text-slate-900 transition-colors shadow-sm hover:shadow-md text-sm font-medium flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {question}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-auto pt-16 text-center text-slate-500 text-sm">
          <p>© 2026 Ask-aishwarya-didi. Designed with care.</p>
        </footer>
      </main>
    </div>
  );
}
