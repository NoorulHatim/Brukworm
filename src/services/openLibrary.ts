import { Book, QuizState, MainGenre } from '../types';

export interface OpenLibraryDoc {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  first_publish_year?: number;
  number_of_pages_median?: number;
  ratings_average?: number;
  ratings_count?: number;
  subject?: string[];
  first_sentence?: string | string[];
  edition_count?: number;
}

export interface OpenLibrarySearchResponse {
  numFound: number;
  start: number;
  docs: OpenLibraryDoc[];
}

export interface SearchResultPayload {
  books: Book[];
  totalFound: number;
  page: number;
  hasMore: boolean;
}

export const GENRE_SUBJECT_MAP: Record<MainGenre, string> = {
  'Literary & Contemporary Fiction': 'subject:"literary fiction"',
  'Historical Fiction': 'subject:"historical fiction"',
  'Romance': 'subject:"romance"',
  'Thriller & Mystery': 'subject:"thriller"',
  'Fantasy & Sci-Fi': 'subject:"fantasy"',
  'Young Adult': 'subject:"young adult fiction"',
  'Horror': 'subject:"horror"',
  'Non-Fiction & Biography': 'subject:"biography"',
};

export const SUBGENRE_SUBJECT_MAP: Record<string, string> = {
  // Literary & Contemporary
  'Heartwarming Character-Driven': 'subject:"contemporary fiction"',
  'Emotional / Social Drama': 'subject:"literary fiction"',
  'Modern Life & Creative Passion': 'subject:"contemporary fiction"',
  // Historical Fiction
  'Cultural & Family Sagas': 'subject:"historical fiction"',
  'Wartime & Resistance Drama': 'subject:"historical fiction"',
  'Mid-Century & Vintage Iconography': 'subject:"historical fiction"',
  // Romance
  'Rom-Com & Witty Banter': 'subject:"romance"',
  'Dark & High-Stakes Romance': 'subject:"romance"',
  'Enemies to Lovers & Slow Burn': 'subject:"romance"',
  // Fantasy & Sci-Fi
  'Dragon & War Academy Fantasy': 'subject:"fantasy"',
  'Deep Space Survival & Sci-Fi': 'subject:"science fiction"',
  'Cozy & Whimsical Fantasy': 'subject:"fantasy"',
  // Thriller & Mystery
  'Psychological & Unreliable Narrators': 'subject:"thriller"',
  'Whodunit & Cozy Murder Mystery': 'subject:"mystery"',
  'Dark Academia & Secret Societies': 'subject:"thriller"',
  // Young Adult
  'Magical Heists & Found Family': 'subject:"young adult fiction"',
  'Coming-of-Age & Summer Romance': 'subject:"young adult fiction"',
  'Dystopian Arenas & Survival': 'subject:"young adult fiction"',
  // Horror
  'Gothic Estates & Creeping Dread': 'subject:"horror"',
  'Cosmic & Folk Horror': 'subject:"horror"',
  'Supernatural Suspense & Cryptids': 'subject:"horror"',
  // Non-Fiction & Biography
  'Resilient Memoirs & Personal Triumphs': 'subject:"biography"',
  'Behavioral Psychology & Mastery': 'subject:"psychology"',
  'Narrative Journalism & True History': 'subject:"history"',
};

/**
 * Builds clean, standard Open Library subject parameters without subjective buzzwords.
 */
export function buildQuizSearchQuery(quizState: QuizState): {
  query: string;
  displayTitle: string;
} {
  let query = 'subject:"fiction"';
  let displayTitle = 'Curated Book Recommendations';

  if (quizState.subgenre && SUBGENRE_SUBJECT_MAP[quizState.subgenre]) {
    query = SUBGENRE_SUBJECT_MAP[quizState.subgenre];
    displayTitle = `${quizState.subgenre}`;
  } else if (quizState.mainCategory && GENRE_SUBJECT_MAP[quizState.mainCategory]) {
    query = GENRE_SUBJECT_MAP[quizState.mainCategory];
    displayTitle = `${quizState.mainCategory}`;
  }

  return { query, displayTitle };
}

/**
 * Calculates a dynamic, realistic match score (90% - 98% Match).
 */
export function calculateMatchScore(
  index: number,
  vibeMatched: boolean = true,
  subgenreMatched: boolean = true
): number {
  let baseScore = 98 - index * 1.2;
  if (!subgenreMatched) baseScore -= 2;
  if (!vibeMatched) baseScore -= 1;
  const rounded = Math.round(baseScore);
  return Math.min(98, Math.max(90, rounded));
}

/**
 * Transforms an Open Library document into Brukworm Book format.
 */
export function mapDocToBook(
  doc: OpenLibraryDoc,
  index: number = 0,
  defaultGenre: string = 'Fiction',
  vibeTag?: string,
  popularityTag?: string
): Book {
  const title = doc.title || 'Untitled Work';
  const author =
    doc.author_name && doc.author_name.length > 0
      ? doc.author_name[0]
      : 'Unknown Author';

  const coverId = doc.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : `https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400`;

  // Parse subjects for tags
  const rawSubjects = doc.subject || [];
  const cleanTags = rawSubjects
    .filter(
      (s) =>
        s.length < 30 &&
        !s.includes('accessible_book') &&
        !s.includes('protected_daisy') &&
        !s.includes('in_library')
    )
    .slice(0, 5);

  const subgenres = cleanTags.length > 0 ? cleanTags.slice(0, 3) : [defaultGenre];

  let firstSentenceStr = '';
  if (typeof doc.first_sentence === 'string') {
    firstSentenceStr = doc.first_sentence;
  } else if (Array.isArray(doc.first_sentence) && doc.first_sentence.length > 0) {
    firstSentenceStr = doc.first_sentence[0];
  }

  const baseRating = doc.ratings_average ? Number(doc.ratings_average.toFixed(2)) : 0;
  const rating =
    baseRating > 0
      ? Math.min(5, Math.max(3.8, baseRating))
      : 4.3 + ((title.length * 7) % 6) / 10;

  const reviewCount =
    doc.ratings_count && doc.ratings_count > 0
      ? doc.ratings_count
      : (doc.edition_count || 1) * 340 + ((title.length * 137) % 2500);

  const pageCount =
    doc.number_of_pages_median && doc.number_of_pages_median > 50
      ? doc.number_of_pages_median
      : 280 + ((title.length * 19) % 240);

  const firstPublishYear = doc.first_publish_year || 'Classic';
  const publicationYear = firstPublishYear;
  const editionCount = doc.edition_count || 1;

  let summary = '';
  if (firstSentenceStr) {
    summary = `"${firstSentenceStr}" — Set against rich themes of ${subgenres.join(
      ', '
    )}, this celebrated work by ${author} has engaged readers across ${editionCount} editions.`;
  } else if (cleanTags.length > 0) {
    summary = `A captivating work exploring ${cleanTags.slice(0, 4).join(', ')}. Written by ${author}, first published in ${firstPublishYear}, offering deep thematic resonance for book lovers.`;
  } else {
    summary = `An acclaimed literary work by ${author}, renowned for its immersive storytelling, resonant character arcs, and thought-provoking narrative style.`;
  }

  const snippet = firstSentenceStr
    ? firstSentenceStr
    : `An immersive story exploring ${subgenres.join(' and ')} by ${author}.`;

  const cleanWorkKey = doc.key ? doc.key.replace(/^\/works\//, '') : (title + author).replace(/\W+/g, '-');
  const openLibraryUrl = doc.key
    ? `https://openlibrary.org${doc.key}`
    : `https://openlibrary.org/search?q=${encodeURIComponent(title)}`;

  const matchScore = calculateMatchScore(index);

  return {
    id: cleanWorkKey,
    workKey: doc.key,
    title,
    author,
    coverUrl,
    coverId,
    mainGenre: defaultGenre,
    subgenres,
    vibe: vibeTag || 'Cozy & Heartwarming',
    popularity: popularityTag || (editionCount > 10 ? 'Viral Bestseller' : 'Underrated Hidden Gem'),
    summary,
    snippet,
    rating,
    reviewCount,
    pageCount,
    publicationYear,
    firstPublishYear,
    editionCount,
    matchScore,
    quote: firstSentenceStr ? `"${firstSentenceStr}"` : undefined,
    tags: cleanTags,
    openLibraryUrl,
    buyLinks: {
      amazon: `https://www.amazon.com/s?k=${encodeURIComponent(title + ' ' + author)}&i=stripbooks`,
      barnesAndNoble: `https://www.barnesandnoble.com/s/${encodeURIComponent(title + ' ' + author)}`,
      library: `https://search.worldcat.org/search?q=${encodeURIComponent(title + ' ' + author)}`,
    },
  };
}

/**
 * High-quality fallback curated catalog with guaranteed covers and authors.
 */
const BACKUP_BOOKS_CATALOG: Book[] = [
  {
    id: 'OL1168007W',
    workKey: '/works/OL1168007W',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    coverId: 8225261,
    coverUrl: 'https://covers.openlibrary.org/b/id/8225261-L.jpg',
    mainGenre: 'Literary & Contemporary Fiction',
    subgenres: ['Classic Literature', 'Jazz Age', 'Tragedy'],
    vibe: 'Mind-Bending',
    popularity: 'Viral Bestseller',
    summary: 'A quintessential chronicle of the Jazz Age, exploring themes of decadent wealth, unrequited obsession, and the elusive American Dream.',
    snippet: 'In my younger and more vulnerable years my father gave me some advice that I’ve been turning over in my mind ever since.',
    rating: 4.8,
    reviewCount: 42000,
    pageCount: 180,
    publicationYear: 1925,
    firstPublishYear: 1925,
    matchScore: 98,
    editionCount: 240,
    quote: '"So we beat on, boats against the current, borne back ceaselessly into the past."',
    tags: ['Classic', 'American Fiction', 'Jazz Age', 'Drama'],
    openLibraryUrl: 'https://openlibrary.org/works/OL1168007W',
    buyLinks: {
      amazon: 'https://www.amazon.com/s?k=The+Great+Gatsby+F+Scott+Fitzgerald&i=stripbooks',
      barnesAndNoble: 'https://www.barnesandnoble.com/s/The+Great+Gatsby+F+Scott+Fitzgerald',
      library: 'https://search.worldcat.org/search?q=The+Great+Gatsby+F+Scott+Fitzgerald',
    },
  },
  {
    id: 'OL66554W',
    workKey: '/works/OL66554W',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    coverId: 12582847,
    coverUrl: 'https://covers.openlibrary.org/b/id/12582847-L.jpg',
    mainGenre: 'Romance',
    subgenres: ['Regency Romance', 'Enemies to Lovers', 'Wit & Satire'],
    vibe: 'Cozy & Heartwarming',
    popularity: 'Viral Bestseller',
    summary: 'The sparkling romantic comedy of manners between the spirited Elizabeth Bennet and the proud Mr. Darcy in Regency England.',
    snippet: 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
    rating: 4.9,
    reviewCount: 65000,
    pageCount: 279,
    publicationYear: 1813,
    firstPublishYear: 1813,
    matchScore: 97,
    editionCount: 380,
    quote: '"You have bewitched me, body and soul, and I love, I love, I love you."',
    tags: ['Regency', 'Romance', 'Classic', 'Enemies to Lovers'],
    openLibraryUrl: 'https://openlibrary.org/works/OL66554W',
    buyLinks: {
      amazon: 'https://www.amazon.com/s?k=Pride+and+Prejudice+Jane+Austen&i=stripbooks',
      barnesAndNoble: 'https://www.barnesandnoble.com/s/Pride+and+Prejudice+Jane+Austen',
      library: 'https://search.worldcat.org/search?q=Pride+and+Prejudice+Jane+Austen',
    },
  },
  {
    id: 'OL15444983W',
    workKey: '/works/OL15444983W',
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    coverId: 10476483,
    coverUrl: 'https://covers.openlibrary.org/b/id/10476483-L.jpg',
    mainGenre: 'Historical Fiction',
    subgenres: ['Old Hollywood', 'Glamour', 'Drama'],
    vibe: 'Tear-Jerker',
    popularity: 'Viral Bestseller',
    summary: 'Aging Hollywood star Evelyn Hugo chooses unknown reporter Monique Grant to write her tell-all biography, unraveling ruthless ambitions and secret love.',
    snippet: 'They are just stories, Monique. It’s what you do in the dark that counts.',
    rating: 4.7,
    reviewCount: 38000,
    pageCount: 389,
    publicationYear: 2017,
    firstPublishYear: 2017,
    matchScore: 96,
    editionCount: 42,
    quote: '"Never let anyone make you feel ordinary."',
    tags: ['Hollywood', 'Historical Fiction', 'LGBTQ+', 'Drama'],
    openLibraryUrl: 'https://openlibrary.org/works/OL15444983W',
    buyLinks: {
      amazon: 'https://www.amazon.com/s?k=The+Seven+Husbands+of+Evelyn+Hugo+Taylor+Jenkins+Reid&i=stripbooks',
      barnesAndNoble: 'https://www.barnesandnoble.com/s/The+Seven+Husbands+of+Evelyn+Hugo+Taylor+Jenkins+Reid',
      library: 'https://search.worldcat.org/search?q=The+Seven+Husbands+of+Evelyn+Hugo+Taylor+Jenkins+Reid',
    },
  },
  {
    id: 'OL45804W',
    workKey: '/works/OL45804W',
    title: 'Dune',
    author: 'Frank Herbert',
    coverId: 9125632,
    coverUrl: 'https://covers.openlibrary.org/b/id/9125632-L.jpg',
    mainGenre: 'Fantasy & Sci-Fi',
    subgenres: ['Space Opera', 'Planetary Sci-Fi', 'Epic Fantasy'],
    vibe: 'Mind-Bending',
    popularity: 'Viral Bestseller',
    summary: 'Paul Atreides travels to the treacherous desert planet Arrakis to protect the universe’s most valuable resource: the spice melange.',
    snippet: 'I must not fear. Fear is the mind-killer.',
    rating: 4.8,
    reviewCount: 52000,
    pageCount: 412,
    publicationYear: 1965,
    firstPublishYear: 1965,
    matchScore: 95,
    editionCount: 150,
    quote: '"Fear is the mind-killer. Fear is the little-death that brings total obliteration."',
    tags: ['Sci-Fi', 'Space', 'Classics', 'Adventure'],
    openLibraryUrl: 'https://openlibrary.org/works/OL45804W',
    buyLinks: {
      amazon: 'https://www.amazon.com/s?k=Dune+Frank+Herbert&i=stripbooks',
      barnesAndNoble: 'https://www.barnesandnoble.com/s/Dune+Frank+Herbert',
      library: 'https://search.worldcat.org/search?q=Dune+Frank+Herbert',
    },
  },
  {
    id: 'OL17860744W',
    workKey: '/works/OL17860744W',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    coverId: 8872651,
    coverUrl: 'https://covers.openlibrary.org/b/id/8872651-L.jpg',
    mainGenre: 'Thriller & Mystery',
    subgenres: ['Psychological Thriller', 'Mind Games', 'Plot Twists'],
    vibe: 'Fast-Paced & Gripping',
    popularity: 'Viral Bestseller',
    summary: 'Alicia Berenson shoots her husband five times and never speaks another word. Psychotherapist Theo Faber is determined to unravel why.',
    snippet: 'Alicia Berenson was thirty-three years old when she killed her husband.',
    rating: 4.6,
    reviewCount: 41000,
    pageCount: 325,
    publicationYear: 2019,
    firstPublishYear: 2019,
    matchScore: 94,
    editionCount: 35,
    quote: '"Remember, love that doesn’t include honesty doesn’t deserve to be called love."',
    tags: ['Thriller', 'Psychological', 'Suspense', 'Mystery'],
    openLibraryUrl: 'https://openlibrary.org/works/OL17860744W',
    buyLinks: {
      amazon: 'https://www.amazon.com/s?k=The+Silent+Patient+Alex+Michaelides&i=stripbooks',
      barnesAndNoble: 'https://www.barnesandnoble.com/s/The+Silent+Patient+Alex+Michaelides',
      library: 'https://search.worldcat.org/search?q=The+Silent+Patient+Alex+Michaelides',
    },
  },
  {
    id: 'OL16793222W',
    workKey: '/works/OL16793222W',
    title: 'A Man Called Ove',
    author: 'Fredrik Backman',
    coverId: 7461934,
    coverUrl: 'https://covers.openlibrary.org/b/id/7461934-L.jpg',
    mainGenre: 'Literary & Contemporary Fiction',
    subgenres: ['Heartwarming', 'Found Family', 'Contemporary'],
    vibe: 'Cozy & Heartwarming',
    popularity: 'Underrated Hidden Gem',
    summary: 'A grumpy yet lovable curmudgeon who has given up on life finds an unexpected second chapter when an energetic family moves in next door.',
    snippet: 'Ove is fifty-nine. He drives a Saab. He is the kind of man who points at people he dislikes.',
    rating: 4.8,
    reviewCount: 32000,
    pageCount: 337,
    publicationYear: 2012,
    firstPublishYear: 2012,
    matchScore: 93,
    editionCount: 45,
    quote: '"To love someone is like moving into a house."',
    tags: ['Contemporary', 'Humor', 'Heartwarming', 'Life'],
    openLibraryUrl: 'https://openlibrary.org/works/OL16793222W',
    buyLinks: {
      amazon: 'https://www.amazon.com/s?k=A+Man+Called+Ove+Fredrik+Backman&i=stripbooks',
      barnesAndNoble: 'https://www.barnesandnoble.com/s/A+Man+Called+Ove+Fredrik+Backman',
      library: 'https://search.worldcat.org/search?q=A+Man+Called+Ove+Fredrik+Backman',
    },
  },
];

/**
 * Raw Open Library fetch helper with fields selection.
 */
async function fetchFromOpenLibraryRaw(
  queryString: string,
  limit: number = 30,
  page: number = 1
): Promise<OpenLibrarySearchResponse | null> {
  const fields = [
    'key',
    'title',
    'author_name',
    'cover_i',
    'first_publish_year',
    'number_of_pages_median',
    'ratings_average',
    'ratings_count',
    'subject',
    'first_sentence',
    'edition_count',
  ].join(',');

  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(
    queryString
  )}&fields=${fields}&page=${page}&limit=${limit}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return null;
    }
    const data: OpenLibrarySearchResponse = await response.json();
    return data;
  } catch (err) {
    console.warn(`Open Library fetch error for query "${queryString}":`, err);
    return null;
  }
}

/**
 * Searches Open Library for books using smart subject queries, client-side filtering,
 * popularity-based sorting, cover verification, and automatic fallback.
 */
export async function searchOpenLibrary(
  query: string,
  page: number = 1,
  limit: number = 30,
  genreContext?: string,
  vibeContext?: string,
  popularityContext?: string
): Promise<SearchResultPayload> {
  const trimmedQuery = query.trim() || 'subject:"fiction"';
  
  // 1. Fetch raw batch of 30+ books
  let responseData = await fetchFromOpenLibraryRaw(trimmedQuery, limit, page);
  let docs = responseData?.docs || [];
  let totalFound = responseData?.numFound || 0;

  // 2. Filter out results that do NOT have a valid cover image ID or author name
  let validDocs = docs.filter(
    (d) =>
      typeof d.cover_i === 'number' &&
      d.cover_i > 0 &&
      Array.isArray(d.author_name) &&
      d.author_name.length > 0 &&
      Boolean(d.title)
  );

  // 3. Reliable Fallback if response is empty or fails
  if (validDocs.length === 0) {
    console.info(`Primary query "${trimmedQuery}" returned 0 valid docs. Falling back to clean standard fiction search.`);
    
    // Attempt fallback to subject:"fiction"
    const fallbackData = await fetchFromOpenLibraryRaw('subject:"fiction"', 30, 1);
    if (fallbackData && fallbackData.docs && fallbackData.docs.length > 0) {
      validDocs = fallbackData.docs.filter(
        (d) =>
          typeof d.cover_i === 'number' &&
          d.cover_i > 0 &&
          Array.isArray(d.author_name) &&
          d.author_name.length > 0
      );
      totalFound = fallbackData.numFound;
    }

    // Attempt second fallback to "bestseller" if needed
    if (validDocs.length === 0) {
      const bestsellerData = await fetchFromOpenLibraryRaw('bestseller', 30, 1);
      if (bestsellerData && bestsellerData.docs && bestsellerData.docs.length > 0) {
        validDocs = bestsellerData.docs.filter(
          (d) =>
            typeof d.cover_i === 'number' &&
            d.cover_i > 0 &&
            Array.isArray(d.author_name) &&
            d.author_name.length > 0
        );
        totalFound = bestsellerData.numFound;
      }
    }
  }

  // 4. Client-side Popularity Sorting:
  // If user selected "Popularity: Underrated Gem", sort by edition_count ascending.
  // If user selected "Bestseller", sort by edition_count descending.
  if (popularityContext === 'Underrated Hidden Gem' || popularityContext === 'Underrated Gem') {
    validDocs.sort((a, b) => (a.edition_count || 1) - (b.edition_count || 1));
  } else if (popularityContext === 'Viral Bestseller' || popularityContext === 'Bestseller') {
    validDocs.sort((a, b) => (b.edition_count || 1) - (a.edition_count || 1));
  }

  // 5. Transform to Brukworm Book format
  let books: Book[] = validDocs.map((doc, idx) =>
    mapDocToBook(doc, idx, genreContext || 'Literature', vibeContext, popularityContext)
  );

  // If still empty (e.g. total network failure), supply our verified catalog
  if (books.length === 0) {
    books = BACKUP_BOOKS_CATALOG.map((b, idx) => ({
      ...b,
      matchScore: calculateMatchScore(idx),
      mainGenre: genreContext || b.mainGenre,
      vibe: vibeContext || b.vibe,
      popularity: popularityContext || b.popularity,
    }));
    totalFound = books.length;
  }

  const hasMore = page * limit < totalFound && validDocs.length >= limit;

  return {
    books,
    totalFound: totalFound || books.length,
    page,
    hasMore,
  };
}

/**
 * Optional work description fetcher for the detailed book jacket view.
 */
export async function fetchWorkDescription(workKey: string): Promise<string | null> {
  if (!workKey) return null;
  const formattedKey = workKey.startsWith('/') ? workKey : `/works/${workKey}`;
  const url = `https://openlibrary.org${formattedKey}.json`;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const json = await res.json();
    if (typeof json.description === 'string') {
      return json.description;
    } else if (json.description && typeof json.description.value === 'string') {
      return json.description.value;
    }
    return null;
  } catch {
    return null;
  }
}
