import React from 'react';
import { motion } from 'motion/react';
import { Compass, ArrowRight, BookOpen, Sparkles, Heart, Bookmark, Library } from 'lucide-react';

interface LandingViewProps {
  onStartQuiz: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStartQuiz }) => {
  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center py-10 sm:py-16 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="max-w-3xl w-full text-center flex flex-col items-center"
      >
        {/* Vintage Seal Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE8DB] border border-[#D9CDBC] text-[#5A4A3B] text-xs font-sans-ui font-semibold mb-6 shadow-xs">
          <Bookmark className="w-3.5 h-3.5 text-[#2D5A43]" />
          <span>Curated for Discerning Readers</span>
        </div>

        {/* Main Serif Hero Title */}
        <h1
          id="landing-hero-title"
          className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#2B231C] leading-[1.08] mb-5"
        >
          Brukworm
        </h1>

        {/* Serif Literary Subtitle */}
        <p
          id="landing-hero-subtitle"
          className="font-serif text-lg sm:text-xl text-[#6B5A4B] leading-relaxed max-w-xl mb-10 italic"
        >
          Never spend hours staring at your bookshelf in vain. Answer 4 quick questions and let our dynamic branching engine match you with your next literary obsession.
        </p>

        {/* Tactile Primary Button in Deep Library Green */}
        <button
          id="start-quiz-btn"
          onClick={onStartQuiz}
          className="group relative inline-flex items-center justify-center gap-3.5 px-9 py-4 bg-[#2D5A43] hover:bg-[#234A36] text-[#FAF7F0] font-sans-ui text-base font-bold rounded-2xl shadow-lg shadow-[#2D5A43]/20 hover:shadow-xl hover:shadow-[#2D5A43]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer border border-[#1E3F20]/50"
        >
          <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300 text-[#E7D6A7]" />
          <span>Find My Next Read</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#E7D6A7]" />
        </button>

        {/* Feature Cards Grid - Tactile Book Shelf Feel */}
        <div className="mt-14 pt-10 border-t border-[#E3D9C9] w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-left font-sans-ui">
          {/* Card 1 */}
          <div className="p-5 bg-[#FAF7F0] border border-[#E0D5C3] rounded-2xl book-shadow book-shadow-hover transition-all duration-200">
            <div className="w-9 h-9 rounded-xl bg-[#EBE3D3] border border-[#D5C9B3] flex items-center justify-center mb-3 text-[#2D5A43]">
              <Library className="w-4 h-4" />
            </div>
            <p className="font-serif text-sm font-bold text-[#2C241E] mb-1">
              Dynamic Subgenres
            </p>
            <p className="text-xs text-[#705F50] leading-relaxed">
              Branching paths for Character-Driven fiction, Dark Academia, Wartime Sagas, and High Fantasy.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-5 bg-[#FAF7F0] border border-[#E0D5C3] rounded-2xl book-shadow book-shadow-hover transition-all duration-200">
            <div className="w-9 h-9 rounded-xl bg-[#EBE3D3] border border-[#D5C9B3] flex items-center justify-center mb-3 text-[#7E2D2D]">
              <Heart className="w-4 h-4" />
            </div>
            <p className="font-serif text-sm font-bold text-[#2C241E] mb-1">
              Vibe Atmosphere
            </p>
            <p className="text-xs text-[#705F50] leading-relaxed">
              Tune for a tear-jerker sob fest, cozy comfort read, fast page-turner, or mind-bending puzzle.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-5 bg-[#FAF7F0] border border-[#E0D5C3] rounded-2xl book-shadow book-shadow-hover transition-all duration-200">
            <div className="w-9 h-9 rounded-xl bg-[#EBE3D3] border border-[#D5C9B3] flex items-center justify-center mb-3 text-[#996B1E]">
              <Sparkles className="w-4 h-4" />
            </div>
            <p className="font-serif text-sm font-bold text-[#2C241E] mb-1">
              Precision Match Scores
            </p>
            <p className="text-xs text-[#705F50] leading-relaxed">
              Calculates your top 3 curated books with verified reviews and local library lookup.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
