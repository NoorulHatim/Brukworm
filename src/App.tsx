import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { LandingView } from './components/LandingView';
import { QuizStepView } from './components/QuizStepView';
import { ResultsView } from './components/ResultsView';
import { BookDetailView } from './components/BookDetailView';
import {
  ScreenType,
  QuizState,
  MainGenre,
  VibeOption,
  PopularityOption,
  Book,
} from './types';
import { SUBGENRES_BY_CATEGORY } from './data/subgenres';
import { scoreBooksForQuiz } from './utils/recommendations';
import {
  buildQuizSearchQuery,
  searchOpenLibrary,
} from './services/openLibrary';

export default function App() {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('landing');

  // Branching Quiz Choices State
  const [quizState, setQuizState] = useState<QuizState>({
    mainCategory: null,
    subgenre: null,
    vibe: null,
    popularity: null,
  });

  // Search & API State
  const [searchMode, setSearchMode] = useState<'quiz' | 'direct'>('quiz');
  const [currentQuery, setCurrentQuery] = useState<string>('');
  const [displayTitle, setDisplayTitle] = useState<string>('Tailored Recommendations');
  const [books, setBooks] = useState<Book[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalFound, setTotalFound] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Selected Book for Detail View
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // Dynamically score books for the quiz
  const scoredBooks = useMemo(() => {
    return scoreBooksForQuiz(books, quizState);
  }, [books, quizState]);

  // Handlers for Quiz Selection
  const handleSelectMainCategory = useCallback((mainCategory: MainGenre) => {
    setQuizState((prev) => {
      const isDifferent = prev.mainCategory !== mainCategory;
      return {
        ...prev,
        mainCategory,
        subgenre: isDifferent ? null : prev.subgenre,
      };
    });
  }, []);

  const handleSelectSubgenre = useCallback((subgenre: string) => {
    setQuizState((prev) => ({ ...prev, subgenre }));
  }, []);

  const handleSelectVibe = useCallback((vibe: VibeOption) => {
    setQuizState((prev) => ({ ...prev, vibe }));
  }, []);

  const handleSelectPopularity = useCallback((popularity: PopularityOption) => {
    setQuizState((prev) => ({ ...prev, popularity }));
  }, []);

  // Fetch initial books for a query
  const executeSearch = useCallback(
    async (
      query: string,
      title: string,
      mode: 'quiz' | 'direct',
      quizContext?: QuizState
    ) => {
      setIsLoading(true);
      setApiError(null);
      setCurrentQuery(query);
      setDisplayTitle(title);
      setSearchMode(mode);
      setCurrentPage(1);
      setCurrentScreen('results');

      try {
        const payload = await searchOpenLibrary(
          query,
          1,
          30,
          quizContext?.mainCategory || undefined,
          quizContext?.vibe || undefined,
          quizContext?.popularity || undefined
        );

        setBooks(payload.books);
        setTotalFound(payload.totalFound);
        setHasMore(payload.hasMore);
      } catch (err: any) {
        console.error('Error fetching from Open Library:', err);
        setApiError(err.message || 'Failed to fetch book archives.');
        setBooks([]);
        setHasMore(false);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Load next 10 books (Load More)
  const handleLoadMore = useCallback(async () => {
    if (isLoadingMore || !hasMore || !currentQuery) return;
    setIsLoadingMore(true);

    const nextPage = currentPage + 1;
    try {
      const payload = await searchOpenLibrary(
        currentQuery,
        nextPage,
        30,
        quizState.mainCategory || undefined,
        quizState.vibe || undefined,
        quizState.popularity || undefined
      );

      setBooks((prev) => [...prev, ...payload.books]);
      setCurrentPage(nextPage);
      setHasMore(payload.hasMore);
      setTotalFound(payload.totalFound);
    } catch (err) {
      console.error('Error loading more books:', err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMore, currentQuery, currentPage, quizState]);

  // Screen Transitions
  const handleStartQuiz = () => {
    setCurrentScreen('quiz-category');
  };

  const handleNextFromCategory = () => {
    if (quizState.mainCategory) {
      setCurrentScreen('quiz-subgenre');
    }
  };

  const handleNextFromSubgenre = () => {
    if (quizState.subgenre) {
      setCurrentScreen('quiz-vibe');
    }
  };

  const handleNextFromVibe = () => {
    if (quizState.vibe) {
      setCurrentScreen('quiz-discovery');
    }
  };

  const handleSubmitQuiz = useCallback(() => {
    const { query, displayTitle: title } = buildQuizSearchQuery(quizState);
    executeSearch(query, title, 'quiz', quizState);
  }, [quizState, executeSearch]);

  const handleDirectSearch = useCallback(
    (query: string) => {
      executeSearch(query, `Results for "${query}"`, 'direct');
    },
    [executeSearch]
  );

  const handleBack = () => {
    if (currentScreen === 'quiz-category') {
      setCurrentScreen('landing');
    } else if (currentScreen === 'quiz-subgenre') {
      setCurrentScreen('quiz-category');
    } else if (currentScreen === 'quiz-vibe') {
      setCurrentScreen('quiz-subgenre');
    } else if (currentScreen === 'quiz-discovery') {
      setCurrentScreen('quiz-vibe');
    }
  };

  const handleSelectBook = (book: Book) => {
    setSelectedBook(book);
    setCurrentScreen('detail');
  };

  const handleBackToResults = () => {
    setCurrentScreen('results');
  };

  const handleRetakeQuiz = () => {
    setCurrentScreen('quiz-category');
  };

  const handleResetAll = () => {
    setQuizState({
      mainCategory: null,
      subgenre: null,
      vibe: null,
      popularity: null,
    });
    setSelectedBook(null);
    setCurrentScreen('landing');
    setCurrentQuery('');
    setBooks([]);
  };

  // Keyboard shortcut listener for swift single-screen wizard interaction
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return;
      }

      if (currentScreen === 'quiz-category') {
        const categories: MainGenre[] = [
          'Romance',
          'Thriller & Mystery',
          'Fantasy & Sci-Fi',
          'Literary & Contemporary Fiction',
          'Historical Fiction',
          'Non-Fiction & Biography',
          'Young Adult',
          'Horror',
        ];
        if (['1', '2', '3', '4', '5', '6', '7', '8'].includes(e.key)) {
          const idx = parseInt(e.key, 10) - 1;
          if (categories[idx]) {
            handleSelectMainCategory(categories[idx]);
          }
        } else if (e.key === 'Enter' && quizState.mainCategory) {
          handleNextFromCategory();
        }
      } else if (currentScreen === 'quiz-subgenre' && quizState.mainCategory) {
        const subs = SUBGENRES_BY_CATEGORY[quizState.mainCategory] || [];
        if (['1', '2', '3', '4'].includes(e.key)) {
          const idx = parseInt(e.key, 10) - 1;
          if (subs[idx]) {
            handleSelectSubgenre(subs[idx].name);
          }
        } else if (e.key === 'Enter' && quizState.subgenre) {
          handleNextFromSubgenre();
        }
      } else if (currentScreen === 'quiz-vibe') {
        const vibes: VibeOption[] = [
          'Tear-Jerker',
          'Fast-Paced & Gripping',
          'Cozy & Heartwarming',
          'Mind-Bending',
        ];
        if (['1', '2', '3', '4'].includes(e.key)) {
          const idx = parseInt(e.key, 10) - 1;
          if (vibes[idx]) {
            handleSelectVibe(vibes[idx]);
          }
        } else if (e.key === 'Enter' && quizState.vibe) {
          handleNextFromVibe();
        }
      } else if (currentScreen === 'quiz-discovery') {
        const pops: PopularityOption[] = [
          'Viral Bestseller',
          'Underrated Hidden Gem',
        ];
        if (['1', '2'].includes(e.key)) {
          const idx = parseInt(e.key, 10) - 1;
          if (pops[idx]) {
            handleSelectPopularity(pops[idx]);
          }
        } else if (e.key === 'Enter' && quizState.popularity) {
          handleSubmitQuiz();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentScreen,
    quizState,
    handleSelectMainCategory,
    handleSelectSubgenre,
    handleSelectVibe,
    handleSelectPopularity,
    handleSubmitQuiz,
  ]);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#2D2520] flex flex-col justify-between selection:bg-[#2D5A43]/20 selection:text-[#1E3F20]">
      {/* Warm Parchment Header with Direct Search */}
      <Navbar
        currentScreen={currentScreen}
        onReset={handleResetAll}
        onSearch={handleDirectSearch}
        onStartQuiz={handleStartQuiz}
        currentSearchQuery={searchMode === 'direct' ? currentQuery : ''}
      />

      {/* Main Single-Screen Wizard & Results Flow */}
      <main className="flex-1 flex flex-col justify-center w-full max-w-6xl mx-auto">
        {currentScreen === 'landing' && (
          <LandingView onStartQuiz={handleStartQuiz} />
        )}

        {(currentScreen === 'quiz-category' ||
          currentScreen === 'quiz-subgenre' ||
          currentScreen === 'quiz-vibe' ||
          currentScreen === 'quiz-discovery') && (
          <QuizStepView
            currentScreen={currentScreen}
            selectedMainCategory={quizState.mainCategory}
            selectedSubgenre={quizState.subgenre}
            selectedVibe={quizState.vibe}
            selectedPopularity={quizState.popularity}
            onSelectMainCategory={handleSelectMainCategory}
            onSelectSubgenre={handleSelectSubgenre}
            onSelectVibe={handleSelectVibe}
            onSelectPopularity={handleSelectPopularity}
            onNext={
              currentScreen === 'quiz-category'
                ? handleNextFromCategory
                : currentScreen === 'quiz-subgenre'
                ? handleNextFromSubgenre
                : handleNextFromVibe
            }
            onBack={handleBack}
            onSubmit={handleSubmitQuiz}
          />
        )}

        {currentScreen === 'results' && (
          <ResultsView
            mode={searchMode}
            displayTitle={displayTitle}
            searchQuery={currentQuery}
            quizState={quizState}
            books={books}
            scoredBooks={scoredBooks}
            isLoading={isLoading}
            isLoadingMore={isLoadingMore}
            hasMore={hasMore}
            totalFound={totalFound}
            onSelectBook={handleSelectBook}
            onRetakeQuiz={handleRetakeQuiz}
            onLoadMore={handleLoadMore}
            onDirectSearch={handleDirectSearch}
          />
        )}

        {currentScreen === 'detail' && selectedBook && (
          <BookDetailView
            book={selectedBook}
            onBackToResults={handleBackToResults}
            onStartOver={handleResetAll}
          />
        )}
      </main>

      {/* Cozy Library Parchment Footer */}
      <footer className="w-full border-t border-[#E3D9C9] bg-[#EFE9DC]/70 py-4 text-center text-xs font-sans-ui text-[#7A6B5D]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-serif italic">
            Brukworm — Unlimited book discovery powered by the Open Library
          </span>
          <span className="text-[#8C7B6C] text-[11px]">
            Press keys 1–8 to select · Enter to advance
          </span>
        </div>
      </footer>
    </div>
  );
}
