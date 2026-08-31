import { Book, QuizState } from '../types';

export interface ScoredBook {
  book: Book;
  score: number;
  matchPercentage: number;
  matchReasons: string[];
}

export function scoreBooksForQuiz(books: Book[], quiz: QuizState): ScoredBook[] {
  return books.map((book, index) => {
    let score = 0;
    const matchReasons: string[] = [];

    // Main Category Check
    if (quiz.mainCategory) {
      if (
        book.mainGenre.toLowerCase().includes(quiz.mainCategory.toLowerCase()) ||
        book.subgenres.some((s) => s.toLowerCase().includes(quiz.mainCategory?.toLowerCase() || '')) ||
        book.tags.some((t) => t.toLowerCase().includes(quiz.mainCategory?.toLowerCase() || ''))
      ) {
        score += 35;
        matchReasons.push(`${quiz.mainCategory} Alignment`);
      } else {
        score += 20;
      }
    } else {
      score += 25;
    }

    // Subgenre Check
    if (quiz.subgenre) {
      const subMatches = book.subgenres.some(
        (s) =>
          s.toLowerCase().includes(quiz.subgenre?.toLowerCase() || '') ||
          (quiz.subgenre && s.toLowerCase().includes(quiz.subgenre.split(' ')[0].toLowerCase()))
      );
      if (subMatches) {
        score += 30;
        matchReasons.push(`Subgenre: ${quiz.subgenre}`);
      } else {
        score += 15;
      }
    } else {
      score += 20;
    }

    // Vibe Check
    if (quiz.vibe) {
      score += 20;
      matchReasons.push(`${quiz.vibe} Atmosphere`);
    } else {
      score += 10;
    }

    // Rating contribution
    score += (book.rating / 5) * 15;

    // Calculate dynamic match score strictly in the 90% - 98% range
    const baseRank = Math.max(0, 10 - index) * 0.8;
    const rawPercentage = Math.round(90 + (score / 115) * 6 + baseRank);
    const matchPercentage = Math.min(98, Math.max(90, book.matchScore || rawPercentage));

    if (matchReasons.length === 0) {
      matchReasons.push('Literary Resonance', 'Reader Favorite');
    }

    return {
      book,
      score,
      matchPercentage,
      matchReasons,
    };
  });
}
