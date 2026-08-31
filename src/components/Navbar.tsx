import React, { useState, useEffect } from 'react';
import { BookOpen, RotateCcw, Search, X, Sparkles, Compass } from 'lucide-react';
import { ScreenType } from '../types';

interface NavbarProps {
  currentScreen: ScreenType;
  onReset: () => void;
  onSearch: (query: string) => void;
  onStartQuiz: () => void;
  currentSearchQuery?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onReset,
  onSearch,
  onStartQuiz,
  currentSearchQuery = '',
}) => {
  const [searchValue, setSearchValue] = useState(currentSearchQuery);

  useEffect(() => {
    setSearchValue(currentSearchQuery);
  }, [currentSearchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      onSearch(searchValue.trim());
    }
  };

  const handleClear = () => {
    setSearchValue('');
  };

  let activeStep = 0;
  let stepLabel = 'Curator';

  if (currentScreen === 'quiz-category') {
    activeStep = 1;
    stepLabel = 'Step 1 of 4: Category';
  } else if (currentScreen === 'quiz-subgenre') {
    activeStep = 2;
    stepLabel = 'Step 2 of 4: Subgenre';
  } else if (currentScreen === 'quiz-vibe') {
    activeStep = 3;
    stepLabel = 'Step 3 of 4: Vibe';
  } else if (currentScreen === 'quiz-discovery') {
    activeStep = 4;
    stepLabel = 'Step 4 of 4: Discovery';
  } else if (currentScreen === 'results' || currentScreen === 'detail') {
    activeStep = 5;
    stepLabel = 'Library Catalog';
  }

  const isQuizMode =
    currentScreen === 'quiz-category' ||
    currentScreen === 'quiz-subgenre' ||
    currentScreen === 'quiz-vibe' ||
    currentScreen === 'quiz-discovery';

  return (
    <header className="w-full border-b border-[#E3D9C9] bg-[#FAF7F0]/95 backdrop-blur-md px-4 sm:px-6 lg:px-10 py-3 sticky top-0 z-30 transition-all shadow-[0_1px_8px_rgba(40,30,20,0.04)]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        {/* Top Row / Brand Logo */}
        <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-4">
          <button
            id="nav-brand-logo-btn"
            onClick={onReset}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
            title="Return to Brukworm library"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#2D5A43] text-[#FAF7F0] flex items-center justify-center shadow-md shadow-[#2D5A43]/20 group-hover:scale-105 transition-transform border border-[#1E3F20]/40 shrink-0">
              <BookOpen className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-bold text-[#2A221C] tracking-tight group-hover:text-[#2D5A43] transition-colors leading-none">
                  Brukworm
                </span>
                <span className="font-sans-ui text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#EAE3D2] text-[#6E5A44] border border-[#DDD3BF]">
                  Open Library
                </span>
              </div>
              <p className="font-serif italic text-[11px] text-[#7A6B5D] mt-0.5">
                Taste & Trope Intelligence
              </p>
            </div>
          </button>

          {/* Mobile Start Over / Retake Quiz */}
          <div className="flex sm:hidden items-center gap-2">
            {isQuizMode && (
              <button
                id="nav-mobile-reset-btn"
                onClick={onReset}
                className="p-2 text-xs font-semibold text-[#5A4B3D] bg-[#EFE8DC] border border-[#D9CEBA] rounded-xl"
                title="Reset"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            {!isQuizMode && currentScreen !== 'landing' && (
              <button
                id="nav-mobile-quiz-btn"
                onClick={onStartQuiz}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-[#FAF7F0] bg-[#2D5A43] rounded-xl"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Quiz</span>
              </button>
            )}
          </div>
        </div>

        {/* Center: Prominent Search Bar (Search Any Book or Author...) */}
        <div className="w-full sm:flex-1 max-w-lg mx-auto sm:mx-4 font-sans-ui">
          <form onSubmit={handleSubmit} className="relative flex items-center w-full">
            <div className="relative w-full flex items-center">
              <Search className="w-4 h-4 text-[#7A6A59] absolute left-3.5 pointer-events-none" />
              <input
                id="header-book-search-input"
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search Any Book or Author..."
                title="Search Any Book or Author..."
                className="w-full pl-10 pr-24 py-2 text-xs sm:text-sm bg-[#F2ECE0] hover:bg-[#EFE7D8] focus:bg-[#FAF7F0] text-[#2A221C] placeholder:text-[#8C7A68] placeholder:italic placeholder:font-serif border border-[#D9CEBC] focus:border-[#2D5A43] focus:ring-2 focus:ring-[#2D5A43]/20 rounded-2xl outline-none transition-all shadow-inner"
              />
              {searchValue && (
                <button
                  type="button"
                  id="search-clear-btn"
                  onClick={handleClear}
                  className="absolute right-14 p-1 text-[#8C7A68] hover:text-[#2A221C] cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="submit"
                id="header-search-submit-btn"
                disabled={!searchValue.trim()}
                className="absolute right-1.5 px-3 py-1 bg-[#2D5A43] hover:bg-[#234A36] disabled:bg-[#D5C9B3] disabled:text-[#A69888] text-[#FAF7F0] text-[11px] font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-xs disabled:cursor-not-allowed"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {/* Right: Quiz Navigation Controls & Progress */}
        <div className="hidden sm:flex items-center gap-3 font-sans-ui shrink-0">
          {isQuizMode ? (
            <>
              {/* Cozy Step Bookmark Bar */}
              <div className="flex items-center gap-2.5 bg-[#EFE9DC] px-3 py-1.5 rounded-xl border border-[#DDD2BF] shadow-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B5A49]">
                  Quiz
                </span>
                <div className="flex gap-1 items-center">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeStep >= step
                          ? 'w-5 bg-[#2D5A43]'
                          : 'w-2 bg-[#D7CCBA]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#2D5A43] ml-0.5">
                  {stepLabel}
                </span>
              </div>

              {/* Start Over Button */}
              <button
                id="nav-start-over-btn"
                onClick={onReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#5A4B3D] hover:text-[#2A221C] bg-[#EFE8DC] hover:bg-[#E5DDCB] border border-[#D9CEBA] rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5 text-[#6B5A49]" />
                <span>Start Over</span>
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              {currentScreen === 'landing' ? (
                <button
                  id="nav-hero-quiz-btn"
                  onClick={onStartQuiz}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-[#FAF7F0] bg-[#2D5A43] hover:bg-[#234A36] rounded-xl border border-[#1E3F20]/40 shadow-xs cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#E7D6A7]" />
                  <span>Curator Quiz</span>
                </button>
              ) : (
                <button
                  id="nav-retake-quiz-btn"
                  onClick={onStartQuiz}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#3D3025] hover:text-[#2A221C] bg-[#EFE8DC] hover:bg-[#E5DCC9] border border-[#D7CCBA] rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <Compass className="w-3.5 h-3.5 text-[#2D5A43]" />
                  <span>Take Quiz</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
