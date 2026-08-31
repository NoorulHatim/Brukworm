export type MainGenre =
  | 'Romance'
  | 'Thriller & Mystery'
  | 'Fantasy & Sci-Fi'
  | 'Literary & Contemporary Fiction'
  | 'Historical Fiction'
  | 'Non-Fiction & Biography'
  | 'Young Adult'
  | 'Horror';

export type VibeOption =
  | 'Tear-Jerker'
  | 'Fast-Paced & Gripping'
  | 'Cozy & Heartwarming'
  | 'Mind-Bending';

export type PopularityOption =
  | 'Viral Bestseller'
  | 'Underrated Hidden Gem';

export interface SubgenreDefinition {
  id: string;
  name: string;
  description: string;
  exemplar?: string;
  searchKeywords: string;
}

export type ScreenType =
  | 'landing'
  | 'quiz-category'
  | 'quiz-subgenre'
  | 'quiz-vibe'
  | 'quiz-discovery'
  | 'results'
  | 'detail';

export interface QuizState {
  mainCategory: MainGenre | null;
  subgenre: string | null;
  vibe: VibeOption | null;
  popularity: PopularityOption | null;
}

export interface Book {
  id: string;
  workKey?: string;
  title: string;
  author: string;
  coverUrl: string;
  coverId?: number;
  mainGenre: string;
  subgenres: string[];
  vibe?: string;
  popularity?: string;
  summary: string;
  snippet: string;
  rating: number;
  reviewCount: number;
  pageCount: number;
  publicationYear: number | string;
  firstPublishYear?: number | string;
  matchScore?: number;
  editionCount?: number;
  quote?: string;
  tags: string[];
  openLibraryUrl?: string;
  buyLinks: {
    amazon: string;
    barnesAndNoble: string;
    library: string;
  };
}

export interface SearchState {
  mode: 'quiz' | 'direct';
  query: string;
  displayTitle: string;
  page: number;
  totalFound: number;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
}
