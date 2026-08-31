import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Star,
  ArrowRight,
  RotateCcw,
  Sparkles,
  TrendingUp,
  Gem,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Loader2,
  Search,
  BookMarked,
  Library,
  Feather,
} from 'lucide-react';
import { Book, QuizState } from '../types';
import { ScoredBook } from '../utils/recommendations';

interface ResultsViewProps {
  mode: 'quiz' | 'direct';
  displayTitle: string;
  searchQuery: string;
  quizState: QuizState;
  books: Book[];
  scoredBooks: ScoredBook[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  totalFound: number;
  onSelectBook: (book: Book) => void;
  onRetakeQuiz: () => void;
  onLoadMore: () => void;
  onDirectSearch: (q: string) => void;
}

// Fallback Book Cover Component for missing or broken Open Library covers
const BookCover: React.FC<{ book: Book }> = ({ book }) => {
  const [imgError, setImgError] = useState(false);

  if (!book.coverId || imgError) {
    // Elegant typographic cloth book cover
    const paletteIndex = Math.abs(book.title.length + book.author.length) % 4;
    const palettes = [
      { bg: 'bg-[#2D5A43]', border: 'border-[#1E3F20]', text: 'text-[#FAF7F0]', accent: 'text-[#E7D6A7]' },
      { bg: 'bg-[#6D4C3D]', border: 'border-[#4A3328]', text: 'text-[#FAF7F0]', accent: 'text-[#F3E2C8]' },
      { bg: 'bg-[#2E5568]', border: 'border-[#1B3644]', text: 'text-[#FAF7F0]', accent: 'text-[#D0E6F0]' },
      { bg: 'bg-[#584475]', border: 'border-[#3D2E54]', text: 'text-[#FAF7F0]', accent: 'text-[#E8DCFA]' },
    ];
    const p = palettes[paletteIndex];

    return (
      <div
        className={`w-full h-full ${p.bg} ${p.border} border p-4 flex flex-col justify-between text-center relative overflow-hidden book-spine-effect`}
      >
        <div className="flex items-center justify-between w-full opacity-60">
          <BookMarked className={`w-3.5 h-3.5 ${p.accent}`} />
          <span className="font-serif italic text-[9px] tracking-wider text-[#FAF7F0]">
            Open Library
          </span>
        </div>

        <div className="my-auto py-2">
          <p className={`font-serif font-bold text-xs sm:text-sm line-clamp-3 leading-snug ${p.text} drop-shadow-sm`}>
            {book.title}
          </p>
          <p className={`font-serif italic text-[10px] mt-1 line-clamp-1 ${p.accent}`}>
            {book.author}
          </p>
        </div>

        <div className="border-t border-[#FAF7F0]/20 pt-1 flex justify-center items-center">
          <span className="text-[8px] font-sans-ui uppercase tracking-widest text-[#FAF7F0]/80">
            {book.publicationYear}
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={book.coverUrl}
      alt={`${book.title} cover`}
      onError={() => setImgError(true)}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      referrerPolicy="no-referrer"
      loading="lazy"
    />
  );
};

export const ResultsView: React.FC<ResultsViewProps> = ({
  mode,
  displayTitle,
  searchQuery,
  quizState,
  books,
  scoredBooks,
  isLoading,
  isLoadingMore,
  hasMore,
  totalFound,
  onSelectBook,
  onRetakeQuiz,
  onLoadMore,
  onDirectSearch,
}) => {
  // 1. Initial Loading Screen ("Reading through the library...")
  if (isLoading) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center py-20 px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center flex flex-col items-center p-8 bg-[#FAF7F0] border border-[#E0D5C3] rounded-3xl book-shadow"
        >
          <div className="relative mb-6">
            <div className="w-16 h-16 rounded-2xl bg-[#2D5A43]/15 text-[#2D5A43] flex items-center justify-center border border-[#2D5A43]/30">
              <BookOpen className="w-8 h-8 animate-pulse" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full bg-[#FAF7F0] border border-[#D5C9B3] flex items-center justify-center">
              <Loader2 className="w-4 h-4 text-[#2D5A43] animate-spin" />
            </div>
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#2A221C] mb-2">
            Reading through the library...
          </h3>
          <p className="font-serif italic text-sm text-[#705F50] leading-relaxed mb-4">
            Curating and cataloging matching volumes from millions of Open Library works.
          </p>

          <div className="w-full bg-[#EFE8DC] h-1.5 rounded-full overflow-hidden">
            <div className="h-full bg-[#2D5A43] rounded-full animate-pulse w-3/4" />
          </div>
        </motion.div>
      </div>
    );
  }

  // 2. Empty State
  if (books.length === 0) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center py-16 px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg w-full text-center flex flex-col items-center p-8 sm:p-10 bg-[#FAF7F0] border border-[#E0D5C3] rounded-3xl book-shadow"
        >
          <div className="w-14 h-14 rounded-2xl bg-[#EFE9DC] text-[#7A6A59] flex items-center justify-center border border-[#D5C9B3] mb-4">
            <Search className="w-7 h-7" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#2A221C] mb-2">
            No Archives Found
          </h3>
          <p className="font-serif italic text-sm text-[#705F50] leading-relaxed mb-6">
            We couldn’t find matching books in the Open Library index for "{searchQuery}". Try a broader author or title search, or explore with the quiz.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 font-sans-ui">
            <button
              onClick={onRetakeQuiz}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#2D5A43] hover:bg-[#234A36] text-[#FAF7F0] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>
            <button
              onClick={() => onDirectSearch('Khaled Hosseini')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#EFE8DC] hover:bg-[#E5DCC9] text-[#4A3B2C] border border-[#D5C9B3] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
            >
              <span>Try "Khaled Hosseini"</span>
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-start py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-6xl w-full flex flex-col"
      >
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Criteria or Search Context */}
          <div className="lg:col-span-4 bg-[#FAF7F0] border border-[#E0D5C3] rounded-3xl p-5 sm:p-6 flex flex-col justify-between book-shadow">
            <div>
              {mode === 'quiz' ? (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <Bookmark className="w-4 h-4 text-[#2D5A43]" />
                    <span className="font-sans-ui text-[10px] uppercase tracking-widest text-[#2D5A43] font-bold">
                      Your Reading Profile
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2A221C] mb-5 leading-tight">
                    Curated Criteria
                  </h3>

                  <div className="space-y-3.5 mb-6 text-left font-sans-ui">
                    <div className="border-b border-[#E8DFC2]/80 pb-2.5">
                      <span className="text-[10px] uppercase tracking-widest text-[#806E5D] font-bold block mb-0.5">
                        Main Category
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#2A221C] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#2D5A43]" />
                        {quizState.mainCategory || 'Any Category'}
                      </span>
                    </div>

                    <div className="border-b border-[#E8DFC2]/80 pb-2.5">
                      <span className="text-[10px] uppercase tracking-widest text-[#806E5D] font-bold block mb-0.5">
                        Target Subgenre
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#2A221C]">
                        {quizState.subgenre || 'Any Subgenre'}
                      </span>
                    </div>

                    <div className="border-b border-[#E8DFC2]/80 pb-2.5">
                      <span className="text-[10px] uppercase tracking-widest text-[#806E5D] font-bold block mb-0.5">
                        Vibe & Pacing
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#2A221C] flex items-center gap-1.5">
                        {quizState.vibe || 'Any Vibe'}
                      </span>
                    </div>

                    <div className="border-b border-[#E8DFC2]/80 pb-2.5">
                      <span className="text-[10px] uppercase tracking-widest text-[#806E5D] font-bold block mb-0.5">
                        Discovery Type
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#2A221C]">
                        {quizState.popularity || 'Open Archives'}
                      </span>
                    </div>
                  </div>

                  <button
                    id="modify-taste-profile-btn"
                    onClick={onRetakeQuiz}
                    className="w-full flex items-center justify-center gap-2 border border-[#D5C9B3] hover:border-[#2D5A43] bg-[#EFE8DC] hover:bg-[#E5DCC9] text-[#4A3B2C] hover:text-[#2A221C] uppercase tracking-wider text-xs font-bold py-3 px-4 rounded-xl transition-all cursor-pointer font-sans-ui active:scale-95 shadow-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#2D5A43]" />
                    <span>Modify Quiz Answers</span>
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <Search className="w-4 h-4 text-[#2D5A43]" />
                    <span className="font-sans-ui text-[10px] uppercase tracking-widest text-[#2D5A43] font-bold">
                      Direct Library Search
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2A221C] mb-2 leading-tight">
                    "{searchQuery}"
                  </h3>
                  <p className="font-serif italic text-xs text-[#7A6A59] mb-5">
                    Found {totalFound.toLocaleString()} cataloged works in Open Library archives.
                  </p>

                  {/* Quick Filter Ideas */}
                  <div className="space-y-2 mb-6 font-sans-ui text-left">
                    <span className="text-[10px] uppercase tracking-widest text-[#806E5D] font-bold block">
                      Popular Discoveries
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'A Man Called Ove',
                        'Khaled Hosseini',
                        'Fourth Wing',
                        'Stephen King',
                        'The Nightingale',
                        'Jane Austen',
                      ].map((item) => (
                        <button
                          key={item}
                          onClick={() => onDirectSearch(item)}
                          className="text-[11px] font-semibold px-2.5 py-1 bg-[#EFE8DC] hover:bg-[#E4DAC7] text-[#3D3025] border border-[#DDD2BF] rounded-lg cursor-pointer transition-all active:scale-95"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    id="search-mode-quiz-btn"
                    onClick={onRetakeQuiz}
                    className="w-full flex items-center justify-center gap-2 border border-[#D5C9B3] hover:border-[#2D5A43] bg-[#EFE8DC] hover:bg-[#E5DCC9] text-[#4A3B2C] hover:text-[#2A221C] uppercase tracking-wider text-xs font-bold py-3 px-4 rounded-xl transition-all cursor-pointer font-sans-ui active:scale-95 shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#2D5A43]" />
                    <span>Try Recommendation Quiz</span>
                  </button>
                </>
              )}
            </div>

            {/* Open Library Badge */}
            <div className="mt-6 pt-4 border-t border-[#E8DFC2] flex items-center justify-between text-[11px] font-serif italic text-[#7A6A59]">
              <div className="flex items-center gap-1.5">
                <Library className="w-3.5 h-3.5 text-[#2D5A43]" />
                <span>Live Open Library API</span>
              </div>
              <span className="font-sans-ui text-[10px] font-bold uppercase text-[#8C7A68]">
                {books.length} / {totalFound} books
              </span>
            </div>
          </div>

          {/* Right Main Content: Books List */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Header */}
            <div className="flex items-end justify-between pb-3 border-b border-[#E3D9C9] mb-5">
              <div>
                <div className="inline-flex items-center gap-1.5 font-sans-ui text-[10px] uppercase tracking-widest text-[#2D5A43] font-bold mb-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#2D5A43]" />
                  <span>
                    {mode === 'quiz' ? 'Tailored Recommendations' : 'Live Archive Results'}
                  </span>
                </div>
                <h2
                  id="results-heading"
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#2A221C]"
                >
                  {displayTitle}
                </h2>
              </div>
              <span className="font-serif italic text-xs text-[#7A6B5D] hidden sm:inline">
                Showing {books.length} curated works
              </span>
            </div>

            {/* List of Books */}
            <div className="space-y-4 font-sans-ui">
              {books.map((book, index) => {
                const isViral = book.popularity === 'Viral Bestseller';
                const scoredMatch = scoredBooks[index];
                const matchPercentage = scoredMatch?.matchPercentage || 92 - index;

                return (
                  <motion.div
                    key={`${book.id}-${index}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(index * 0.05, 0.4) }}
                    onClick={() => onSelectBook(book)}
                    id={`book-card-${book.id}`}
                    className="group bg-[#FAF7F0] border border-[#E0D5C3] hover:border-[#2D5A43] rounded-2xl sm:rounded-3xl transition-all flex flex-col sm:flex-row cursor-pointer text-left overflow-hidden book-shadow book-shadow-hover hover:-translate-y-0.5"
                  >
                    {/* Book Cover with Physical Spine Effect */}
                    <div className="w-full sm:w-36 md:w-40 h-48 sm:h-auto shrink-0 bg-[#EFE9DC] flex items-center justify-center border-b sm:border-b-0 sm:border-r border-[#E0D5C3] relative overflow-hidden">
                      <BookCover book={book} />
                      {/* Match Badge Ribbon (for Quiz mode) */}
                      {mode === 'quiz' && (
                        <div className="absolute top-2.5 left-2.5 bg-[#FAF7F0]/95 backdrop-blur-sm border border-[#2D5A43]/40 text-[#2D5A43] text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                          <CheckCircle2 className="w-3 h-3 text-[#2D5A43]" />
                          <span>{matchPercentage}% Match</span>
                        </div>
                      )}
                    </div>

                    {/* Book Metadata & Synopsis */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Chips Row */}
                        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                          {mode === 'quiz' && (
                            <span className="bg-[#2D5A43]/10 text-[#2D5A43] text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border border-[#2D5A43]/20">
                              {matchPercentage}% Match
                            </span>
                          )}

                          <span
                            className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border flex items-center gap-1 ${
                              isViral
                                ? 'bg-[#2E5568]/10 text-[#2E5568] border-[#2E5568]/20'
                                : 'bg-[#7E2D2D]/10 text-[#7E2D2D] border-[#7E2D2D]/20'
                            }`}
                          >
                            {isViral ? (
                              <>
                                <TrendingUp className="w-3 h-3" />
                                <span>Bestseller</span>
                              </>
                            ) : (
                              <>
                                <Gem className="w-3 h-3" />
                                <span>Archival Gem</span>
                              </>
                            )}
                          </span>

                          <span className="bg-[#EAE3D2] text-[#5A4B3D] text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border border-[#D5C9B3]">
                            {book.publicationYear}
                          </span>
                        </div>

                        {/* Title & Author */}
                        <h3 className="text-lg sm:text-xl font-serif font-bold text-[#2A221C] group-hover:text-[#2D5A43] transition-colors leading-snug">
                          {book.title}
                        </h3>
                        <p className="font-serif italic text-xs text-[#705F50] mt-0.5 mb-2">
                          by <span className="font-sans-ui not-italic font-bold text-[#2C241E]">{book.author}</span>
                        </p>

                        {/* Star Rating & Pages */}
                        <div className="flex items-center gap-2 mb-2.5">
                          <div className="flex items-center text-[#B87A1E]">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-3 h-3 ${
                                  s <= Math.round(book.rating)
                                    ? 'fill-[#B87A1E] text-[#B87A1E]'
                                    : 'text-[#DCD2C0]'
                                }`}
                              />
                            ))}
                            <span className="text-xs font-bold ml-1 text-[#2A221C]">
                              {book.rating.toFixed(1)}
                            </span>
                          </div>
                          <span className="text-[10px] text-[#806E5D]">
                            ({(book.reviewCount > 999 ? `${(book.reviewCount / 1000).toFixed(0)}k` : book.reviewCount)} reviews)
                          </span>
                          <span className="text-[#C4B7A4]">•</span>
                          <span className="text-[10px] text-[#806E5D]">
                            ~{book.pageCount} pages
                          </span>
                        </div>

                        {/* Subgenres / Subject Tags */}
                        {book.subgenres.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1 mb-2.5">
                            {book.subgenres.slice(0, 3).map((sub) => (
                              <span
                                key={sub}
                                className="text-[9px] font-semibold px-2 py-0.5 rounded-md bg-[#EFE8DC] text-[#4A3B2C] border border-[#DDD2BF]"
                              >
                                ✦ {sub}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Snippet */}
                        <p className="font-serif text-xs text-[#5A4B3D] leading-relaxed line-clamp-2 italic">
                          "{book.snippet}"
                        </p>
                      </div>
                    </div>

                    {/* View Details Action */}
                    <div className="w-full sm:w-16 md:w-20 border-t sm:border-t-0 sm:border-l border-[#E0D5C3] flex items-center justify-center p-2.5 sm:p-3 group-hover:bg-[#2D5A43] group-hover:text-[#FAF7F0] text-[#2D5A43] transition-colors bg-[#F5EFE4] sm:bg-transparent">
                      <div className="flex sm:flex-col items-center gap-1 text-[9px] font-bold uppercase tracking-widest sm:[writing-mode:vertical-lr] sm:rotate-180">
                        <span>Read Jacket</span>
                        <ArrowRight className="w-3.5 h-3.5 sm:rotate-90" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Load More Recommendations Button */}
            <div className="mt-8 pt-4 border-t border-[#E3D9C9] flex flex-col items-center font-sans-ui">
              {hasMore ? (
                <button
                  id="load-more-recommendations-btn"
                  onClick={onLoadMore}
                  disabled={isLoadingMore}
                  className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#FAF7F0] hover:bg-[#2D5A43] text-[#2A221C] hover:text-[#FAF7F0] border border-[#D5C9B3] hover:border-[#1E3F20] font-bold text-xs uppercase tracking-wider rounded-2xl transition-all cursor-pointer shadow-sm hover:shadow-md active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isLoadingMore ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#2D5A43] group-hover:text-[#FAF7F0]" />
                      <span>Fetching Next 10 Volumes...</span>
                    </>
                  ) : (
                    <>
                      <BookOpen className="w-4 h-4 text-[#2D5A43] group-hover:text-[#E7D6A7] transition-colors" />
                      <span>Load More Recommendations</span>
                    </>
                  )}
                </button>
              ) : (
                <div className="text-center p-4 bg-[#FAF7F0] border border-[#E0D5C3] rounded-2xl max-w-md">
                  <Feather className="w-4 h-4 text-[#2D5A43] mx-auto mb-1" />
                  <p className="font-serif italic text-xs text-[#705F50]">
                    You have browsed all matching volumes currently indexed for this search.
                  </p>
                </div>
              )}
              <span className="font-serif italic text-[11px] text-[#8C7A68] mt-2">
                Showing {books.length} of {totalFound.toLocaleString()} works from Open Library
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
