import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Star,
  ExternalLink,
  ShoppingCart,
  Library,
  BookOpen,
  Calendar,
  Clock,
  Quote,
  Check,
  Share2,
  TrendingUp,
  Gem,
  Bookmark,
  BookMarked,
} from 'lucide-react';
import { Book } from '../types';
import { fetchWorkDescription } from '../services/openLibrary';

interface BookDetailViewProps {
  book: Book;
  onBackToResults: () => void;
  onStartOver: () => void;
}

export const BookDetailView: React.FC<BookDetailViewProps> = ({
  book,
  onBackToResults,
  onStartOver,
}) => {
  const [copied, setCopied] = useState(false);
  const [extendedDescription, setExtendedDescription] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (book.workKey) {
      fetchWorkDescription(book.workKey).then((desc) => {
        if (isMounted && desc) {
          setExtendedDescription(desc);
        }
      });
    }
    return () => {
      isMounted = false;
    };
  }, [book.workKey]);

  const handleShare = () => {
    const textToCopy = `I found "${book.title}" by ${book.author} on Brukworm! (${book.mainGenre}, ${book.subgenres.join(', ')})`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const isViral = book.popularity === 'Viral Bestseller';

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-start py-8 sm:py-10 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-5xl w-full flex flex-col"
      >
        {/* Navigation Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E3D9C9] mb-6 font-sans-ui">
          <button
            id="back-to-results-btn"
            onClick={onBackToResults}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-widest font-bold text-[#2A221C] bg-[#FAF7F0] hover:bg-[#F2ECE0] border border-[#D9CEBC] rounded-2xl transition-all cursor-pointer active:scale-95 shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Matches</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              id="share-book-btn"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs uppercase tracking-widest font-bold text-[#6B5A4B] hover:text-[#2A221C] bg-[#FAF7F0] hover:bg-[#F2ECE0] border border-[#D9CEBC] rounded-2xl transition-all cursor-pointer active:scale-95 shadow-xs"
              title="Copy book recommendation"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2D5A43]" />
                  <span className="text-[#2D5A43]">Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </>
              )}
            </button>

            <button
              id="detail-start-over-btn"
              onClick={onStartOver}
              className="text-xs uppercase tracking-widest font-bold text-[#2D5A43] hover:underline px-2 py-2 cursor-pointer"
            >
              New Search
            </button>
          </div>
        </div>

        {/* Main Book Detail / Dust Jacket Container */}
        <div className="bg-[#FAF7F0] border border-[#E0D5C3] rounded-3xl p-6 sm:p-10 text-left book-shadow">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Tactile Book Cover */}
            <div className="md:col-span-4 flex flex-col items-center sm:items-start font-sans-ui">
              <div className="relative w-52 sm:w-60 aspect-[2/3] rounded-2xl overflow-hidden border border-[#D5C9B3] bg-[#EFE8DC] shadow-xl book-spine-effect group">
                {!book.coverId || imgError ? (
                  <div className="w-full h-full bg-[#2D5A43] border border-[#1E3F20] p-6 flex flex-col justify-between text-center relative overflow-hidden">
                    <div className="flex items-center justify-between w-full opacity-60 text-[#E7D6A7]">
                      <BookMarked className="w-4 h-4" />
                      <span className="font-serif italic text-[10px]">Open Library</span>
                    </div>
                    <div className="my-auto py-3">
                      <h3 className="font-serif font-bold text-base text-[#FAF7F0] leading-snug drop-shadow-sm">
                        {book.title}
                      </h3>
                      <p className="font-serif italic text-xs text-[#E7D6A7] mt-1.5">
                        {book.author}
                      </p>
                    </div>
                    <div className="border-t border-[#FAF7F0]/20 pt-2 text-[10px] uppercase tracking-widest text-[#FAF7F0]/80">
                      {book.publicationYear}
                    </div>
                  </div>
                ) : (
                  <img
                    src={book.coverUrl}
                    alt={`${book.title} cover`}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>

              {/* Quick Specs Grid */}
              <div className="w-full mt-6 grid grid-cols-2 gap-2.5 text-left">
                <div className="p-3 bg-[#F2ECE0] border border-[#DDD2BE] rounded-2xl">
                  <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#7A6A59] font-bold mb-1">
                    <BookOpen className="w-3 h-3 text-[#2D5A43]" />
                    <span>Length</span>
                  </div>
                  <p className="text-xs font-bold text-[#2A221C]">
                    ~{book.pageCount} pages
                  </p>
                </div>

                <div className="p-3 bg-[#F2ECE0] border border-[#DDD2BE] rounded-2xl">
                  <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#7A6A59] font-bold mb-1">
                    <Calendar className="w-3 h-3 text-[#2D5A43]" />
                    <span>Published</span>
                  </div>
                  <p className="text-xs font-bold text-[#2A221C]">
                    {book.publicationYear}
                  </p>
                </div>

                <div className="p-3 bg-[#F2ECE0] border border-[#DDD2BE] rounded-2xl">
                  <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#7A6A59] font-bold mb-1">
                    <Clock className="w-3 h-3 text-[#2D5A43]" />
                    <span>Atmosphere</span>
                  </div>
                  <p className="text-xs font-bold text-[#2A221C] line-clamp-1">
                    {book.vibe}
                  </p>
                </div>

                <div className="p-3 bg-[#F2ECE0] border border-[#DDD2BE] rounded-2xl">
                  <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#7A6A59] font-bold mb-1">
                    <Star className="w-3 h-3 text-[#B87A1E]" />
                    <span>Rating</span>
                  </div>
                  <p className="text-xs font-bold text-[#2A221C]">
                    {book.rating.toFixed(1)} / 5.0
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Book Content & Description */}
            <div className="md:col-span-8 flex flex-col justify-between h-full">
              <div>
                {/* Badges Row */}
                <div className="flex flex-wrap items-center gap-2 mb-3 font-sans-ui">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-[#2D5A43]/10 text-[#2D5A43] border border-[#2D5A43]/30 rounded-lg">
                    {book.mainGenre}
                  </span>

                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-lg border flex items-center gap-1.5 ${
                      isViral
                        ? 'bg-[#2E5568]/10 text-[#2E5568] border-[#2E5568]/30'
                        : 'bg-[#7E2D2D]/10 text-[#7E2D2D] border-[#7E2D2D]/30'
                    }`}
                  >
                    {isViral ? (
                      <>
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>Viral Bestseller</span>
                      </>
                    ) : (
                      <>
                        <Gem className="w-3.5 h-3.5" />
                        <span>Archival Discovery</span>
                      </>
                    )}
                  </span>

                  {book.openLibraryUrl && (
                    <a
                      href={book.openLibraryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border border-[#DDD2BE] bg-[#F2ECE0] hover:bg-[#EAE2D2] text-[#5A4B3D] flex items-center gap-1 transition-colors"
                      title="View Open Library Record"
                    >
                      <Library className="w-3 h-3 text-[#2D5A43]" />
                      <span>Open Library Work</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                    </a>
                  )}
                </div>

                {/* Title */}
                <h1
                  id="book-detail-title"
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A221C] leading-tight mb-2"
                >
                  {book.title}
                </h1>

                {/* Author */}
                <p
                  id="book-detail-author"
                  className="font-serif italic text-lg text-[#6B5A4B] mb-4"
                >
                  by <span className="font-sans-ui not-italic font-bold text-[#2A221C]">{book.author}</span>
                </p>

                {/* Star Rating Bar */}
                <div className="flex items-center gap-3 p-3.5 bg-[#F2ECE0] border border-[#DDD2BE] rounded-2xl mb-6 font-sans-ui">
                  <div className="flex items-center gap-1 text-[#B87A1E]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= Math.round(book.rating)
                            ? 'text-[#B87A1E] fill-[#B87A1E]'
                            : 'text-[#D5C9B3]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-[#2A221C]">
                    {book.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-[#7A6A59]">
                    ({book.reviewCount.toLocaleString()} cataloged readers & reviews)
                  </span>
                </div>

                {/* Subgenres & Themes Section */}
                <div className="mb-6 font-sans-ui">
                  <h2 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A6A59] mb-2">
                    Subject & Thematic Tags
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {book.subgenres.map((sub) => (
                      <span
                        key={sub}
                        className="text-xs font-semibold px-3 py-1 bg-[#EAE2D2] text-[#3D3025] border border-[#D5C9B3] rounded-lg"
                      >
                        ✦ {sub}
                      </span>
                    ))}
                    {book.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-3 py-1 bg-[#F2ECE0] text-[#6B5A4B] border border-[#DDD2BE] rounded-lg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Full Book Jacket Synopsis */}
                <div className="mb-6">
                  <h2 className="font-sans-ui text-[10px] uppercase tracking-[0.2em] font-bold text-[#7A6A59] mb-2">
                    Book Jacket Overview
                  </h2>
                  <p
                    id="book-detail-summary"
                    className="font-serif text-base sm:text-lg text-[#3D322A] leading-relaxed whitespace-pre-line"
                  >
                    {extendedDescription || book.summary}
                  </p>
                </div>

                {/* Notable Quote or Opening Sentence */}
                {book.quote && (
                  <div className="mb-8 p-5 bg-[#F2ECE0] border-l-4 border-[#2D5A43] rounded-r-2xl text-[#3D322A] italic relative">
                    <Quote className="w-6 h-6 text-[#2D5A43]/25 absolute top-3 right-3" />
                    <p className="font-serif text-sm sm:text-base leading-relaxed pr-6">
                      {book.quote}
                    </p>
                  </div>
                )}
              </div>

              {/* Purchase and Library Links */}
              <div className="pt-6 border-t border-[#E3D9C9] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 font-sans-ui">
                {/* Amazon */}
                <a
                  id="buy-amazon-btn"
                  href={book.buyLinks.amazon}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#2D5A43] hover:bg-[#234A36] text-[#FAF7F0] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md active:scale-95 text-center border border-[#1E3F20]/40"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Amazon</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>

                {/* Barnes & Noble */}
                <a
                  id="buy-barnes-noble-btn"
                  href={book.buyLinks.barnesAndNoble}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#FAF7F0] hover:bg-[#F2ECE0] text-[#2A221C] border border-[#D9CEBC] hover:border-[#BFAFA0] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer active:scale-95 text-center shadow-xs"
                >
                  <BookOpen className="w-4 h-4 text-[#8A3324]" />
                  <span>Barnes & Noble</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>

                {/* Local Library / WorldCat */}
                <a
                  id="find-library-btn"
                  href={book.buyLinks.library}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#FAF7F0] hover:bg-[#F2ECE0] text-[#2D5A43] border border-[#D9CEBC] hover:border-[#2D5A43] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer active:scale-95 text-center shadow-xs"
                >
                  <Library className="w-4 h-4 text-[#2D5A43]" />
                  <span>Find at Local Library</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
