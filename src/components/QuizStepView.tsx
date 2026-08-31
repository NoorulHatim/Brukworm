import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Heart,
  BookOpen,
  TrendingUp,
  Gem,
  Check,
  Zap,
  Coffee,
  Skull,
  Compass,
  Smile,
  Frown,
  Brain,
  Feather,
  Bookmark,
  Hourglass,
  Flame,
  ShieldAlert,
} from 'lucide-react';
import {
  MainGenre,
  VibeOption,
  PopularityOption,
  ScreenType,
  SubgenreDefinition,
} from '../types';
import { SUBGENRES_BY_CATEGORY } from '../data/books';

interface QuizStepViewProps {
  currentScreen: ScreenType;
  selectedMainCategory: MainGenre | null;
  selectedSubgenre: string | null;
  selectedVibe: VibeOption | null;
  selectedPopularity: PopularityOption | null;
  onSelectMainCategory: (cat: MainGenre) => void;
  onSelectSubgenre: (sub: string) => void;
  onSelectVibe: (vibe: VibeOption) => void;
  onSelectPopularity: (pop: PopularityOption) => void;
  onNext: () => void;
  onBack: () => void;
  onSubmit: () => void;
}

export const QuizStepView: React.FC<QuizStepViewProps> = ({
  currentScreen,
  selectedMainCategory,
  selectedSubgenre,
  selectedVibe,
  selectedPopularity,
  onSelectMainCategory,
  onSelectSubgenre,
  onSelectVibe,
  onSelectPopularity,
  onNext,
  onBack,
  onSubmit,
}) => {
  let stepNumber = 1;
  let questionTitle = '';
  let questionSubtitle = '';
  let isLastStep = false;
  let canProceed = false;

  if (currentScreen === 'quiz-category') {
    stepNumber = 1;
    questionTitle = 'Which major realm calls to you today?';
    questionSubtitle = 'Select your primary genre to unlock tailored subgenres and themes';
    canProceed = Boolean(selectedMainCategory);
  } else if (currentScreen === 'quiz-subgenre') {
    stepNumber = 2;
    questionTitle = `What kind of ${selectedMainCategory || 'story'} are you craving?`;
    questionSubtitle = 'Choose the specific dynamic sub-style that matches your current reading mood';
    canProceed = Boolean(selectedSubgenre);
  } else if (currentScreen === 'quiz-vibe') {
    stepNumber = 3;
    questionTitle = 'What type of experience are you looking for?';
    questionSubtitle = 'Tune the emotional resonance, pacing, and atmosphere';
    canProceed = Boolean(selectedVibe);
  } else if (currentScreen === 'quiz-discovery') {
    stepNumber = 4;
    questionTitle = 'Select your discovery preference';
    questionSubtitle = 'Do you want a viral BookTok sensation or an overlooked hidden gem?';
    isLastStep = true;
    canProceed = Boolean(selectedPopularity);
  }

  // 1. Main Category List (8 major genres)
  const mainCategories: {
    name: MainGenre;
    icon: React.ReactNode;
    desc: string;
  }[] = [
    {
      name: 'Romance',
      icon: <Heart className="w-5 h-5 text-[#8A3324]" />,
      desc: 'Swoon-worthy banter, slow-burn tension, and unforgettable love stories.',
    },
    {
      name: 'Thriller & Mystery',
      icon: <ShieldAlert className="w-5 h-5 text-[#7E2D2D]" />,
      desc: 'Twisted whodunits, unreliable narrators, and heart-pounding suspense.',
    },
    {
      name: 'Fantasy & Sci-Fi',
      icon: <Flame className="w-5 h-5 text-[#996B1E]" />,
      desc: 'Dragon war colleges, magical universities, and deep space exploration.',
    },
    {
      name: 'Literary & Contemporary Fiction',
      icon: <BookOpen className="w-5 h-5 text-[#2D5A43]" />,
      desc: 'Character-driven human warmth, artistic passion, and profound life journeys.',
    },
    {
      name: 'Historical Fiction',
      icon: <Hourglass className="w-5 h-5 text-[#6D4C3D]" />,
      desc: 'Intergenerational family sagas, wartime resistance, and vintage glamour.',
    },
    {
      name: 'Non-Fiction & Biography',
      icon: <Feather className="w-5 h-5 text-[#2E5568]" />,
      desc: 'Triumphant memoirs, narrative journalism, and habit mastery.',
    },
    {
      name: 'Young Adult',
      icon: <Sparkles className="w-5 h-5 text-[#885A89]" />,
      desc: 'High-stakes magical heists, first loves, and found family quests.',
    },
    {
      name: 'Horror',
      icon: <Skull className="w-5 h-5 text-[#4A3B32]" />,
      desc: 'Gothic mansions, sinister fungal curses, and creeping psychological dread.',
    },
  ];

  // 2. Dynamic Subgenres for chosen Category
  const dynamicSubgenres: SubgenreDefinition[] =
    selectedMainCategory && SUBGENRES_BY_CATEGORY[selectedMainCategory]
      ? SUBGENRES_BY_CATEGORY[selectedMainCategory]
      : [];

  // 3. Vibe Options
  const vibeOptions: {
    value: VibeOption;
    title: string;
    desc: string;
    icon: React.ReactNode;
    colorClass: string;
  }[] = [
    {
      value: 'Tear-Jerker',
      title: 'Tear-Jerker',
      desc: 'Heartbreaking, deeply moving, and guaranteed to leave you weeping tears of bittersweet joy.',
      icon: <Frown className="w-6 h-6 text-[#7E2D2D]" />,
      colorClass: 'border-[#7E2D2D]/30 bg-[#FBF3F0]',
    },
    {
      value: 'Fast-Paced & Gripping',
      title: 'Fast-Paced & Gripping',
      desc: 'Relentless page-turners with high stakes, shocking cliffhangers, and unstoppable momentum.',
      icon: <Zap className="w-6 h-6 text-[#996B1E]" />,
      colorClass: 'border-[#996B1E]/30 bg-[#FAF6EE]',
    },
    {
      value: 'Cozy & Heartwarming',
      title: 'Cozy & Heartwarming',
      desc: 'A warm blanket in book form: endearing characters, uplifting comfort, and gentle laughs.',
      icon: <Coffee className="w-6 h-6 text-[#2D5A43]" />,
      colorClass: 'border-[#2D5A43]/30 bg-[#F2F7F4]',
    },
    {
      value: 'Mind-Bending',
      title: 'Mind-Bending',
      desc: 'Surreal mysteries, intricate magical systems, labyrinthine plots, and jaw-dropping twists.',
      icon: <Brain className="w-6 h-6 text-[#584475]" />,
      colorClass: 'border-[#584475]/30 bg-[#F5F2F9]',
    },
  ];

  // 4. Discovery Options
  const popularityOptions: {
    value: PopularityOption;
    title: string;
    badge: string;
    desc: string;
    icon: React.ReactNode;
  }[] = [
    {
      value: 'Viral Bestseller',
      title: 'Viral BookTok / Acclaimed Bestseller',
      badge: 'Crowd Favorite',
      desc: 'The celebrated books everyone is reading and raving about across book clubs, BookTok, and bestsellers lists.',
      icon: <TrendingUp className="w-7 h-7 text-[#2D5A43]" />,
    },
    {
      value: 'Underrated Hidden Gem',
      title: 'Underrated Hidden Gem',
      badge: 'Curator’s Selection',
      desc: 'Overlooked treasures and cult favorites waiting to be discovered by readers seeking something distinct and rare.',
      icon: <Gem className="w-7 h-7 text-[#7E2D2D]" />,
    },
  ];

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center py-6 sm:py-10 px-4 sm:px-8">
      <motion.div
        key={currentScreen}
        initial={{ opacity: 0, x: 22 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -22 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="max-w-4xl w-full flex flex-col"
      >
        {/* Step Indicator Bookmark */}
        <div className="flex items-center justify-between mb-3 font-sans-ui">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#2D5A43] bg-[#EAE2D2] border border-[#D5C9B3] px-3 py-1 rounded-full">
              Question {stepNumber} of 4
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-2 rounded-full transition-all duration-300 ${
                  step === stepNumber
                    ? 'w-8 bg-[#2D5A43]'
                    : step < stepNumber
                    ? 'w-4 bg-[#2D5A43]/60'
                    : 'w-3 bg-[#DCD2C0]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question Title & Subtitle */}
        <div className="mb-6 text-left">
          <h2
            id={`quiz-step-${stepNumber}-title`}
            className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#2A221C] leading-tight mb-1.5"
          >
            {questionTitle}
          </h2>
          <p className="font-serif italic text-sm sm:text-base text-[#6B5A4B]">
            {questionSubtitle}
          </p>
        </div>

        {/* Options Grid (Tactile Cards) */}
        <div className="w-full mb-6 font-sans-ui">
          {/* STEP 1: MAIN GENRE (8 Categories) */}
          {currentScreen === 'quiz-category' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {mainCategories.map((cat, idx) => {
                const isSelected = selectedMainCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    id={`category-option-${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    onClick={() => onSelectMainCategory(cat.name)}
                    className={`relative text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[140px] book-shadow ${
                      isSelected
                        ? 'border-[#2D5A43] bg-[#F2F7F4] ring-2 ring-[#2D5A43] shadow-md -translate-y-1'
                        : 'border-[#DDD2C0] bg-[#FAF7F0] hover:border-[#B8A690] hover:bg-[#FDFBF7] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-[#2D5A43] bg-[#2D5A43]/15'
                            : 'border-[#D9CDBC] bg-[#EFE8DC]'
                        }`}
                      >
                        {cat.icon}
                      </div>
                      <span className="text-[10px] font-bold text-[#8C7A68] bg-[#EAE2D2] px-2 py-0.5 rounded-md border border-[#D5C9B3]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div>
                      <span
                        className={`font-serif text-base font-bold block leading-snug mb-1 ${
                          isSelected ? 'text-[#2D5A43]' : 'text-[#2C241E]'
                        }`}
                      >
                        {cat.name}
                      </span>
                      <p className="text-[11px] text-[#6B5A4B] leading-relaxed line-clamp-2">
                        {cat.desc}
                      </p>
                    </div>

                    {isSelected && (
                      <div className="absolute top-3.5 right-3.5 w-5 h-5 rounded-full bg-[#2D5A43] flex items-center justify-center text-white shadow-xs">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 2: DYNAMIC SUBGENRES */}
          {currentScreen === 'quiz-subgenre' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {dynamicSubgenres.map((sub, idx) => {
                const isSelected = selectedSubgenre === sub.name;
                return (
                  <button
                    key={sub.id}
                    id={`subgenre-option-${sub.id}`}
                    onClick={() => onSelectSubgenre(sub.name)}
                    className={`relative text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[170px] book-shadow ${
                      isSelected
                        ? 'border-[#2D5A43] bg-[#F2F7F4] ring-2 ring-[#2D5A43] shadow-md -translate-y-1'
                        : 'border-[#DDD2C0] bg-[#FAF7F0] hover:border-[#B8A690] hover:bg-[#FDFBF7] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#2D5A43] bg-[#EAE2D2] px-2.5 py-0.5 rounded-md border border-[#D5C9B3]">
                        Subgenre 0{idx + 1}
                      </span>
                      {isSelected ? (
                        <div className="w-5 h-5 rounded-full bg-[#2D5A43] flex items-center justify-center text-white shadow-xs">
                          <Check className="w-3 h-3" />
                        </div>
                      ) : (
                        <Bookmark className="w-4 h-4 text-[#A89886]" />
                      )}
                    </div>

                    <div className="my-2">
                      <span
                        className={`font-serif text-lg font-bold block mb-1.5 ${
                          isSelected ? 'text-[#2D5A43]' : 'text-[#2C241E]'
                        }`}
                      >
                        {sub.name}
                      </span>
                      <p className="text-xs text-[#6B5A4B] leading-relaxed mb-2">
                        {sub.description}
                      </p>
                    </div>

                    {sub.exemplar && (
                      <div className="pt-2 border-t border-[#E3D9C9] text-[11px] font-serif italic text-[#806E5D]">
                        {sub.exemplar}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 3: VIBE & EXPERIENCE */}
          {currentScreen === 'quiz-vibe' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {vibeOptions.map((vibe, idx) => {
                const isSelected = selectedVibe === vibe.value;
                return (
                  <button
                    key={vibe.value}
                    id={`vibe-option-${vibe.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    onClick={() => onSelectVibe(vibe.value)}
                    className={`relative text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between min-h-[190px] book-shadow ${
                      isSelected
                        ? 'border-[#2D5A43] bg-[#F2F7F4] ring-2 ring-[#2D5A43] shadow-md -translate-y-1'
                        : 'border-[#DDD2C0] bg-[#FAF7F0] hover:border-[#B8A690] hover:bg-[#FDFBF7] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-3">
                      <div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-[#2D5A43] bg-[#2D5A43]/15'
                            : 'border-[#D9CDBC] bg-[#EFE8DC]'
                        }`}
                      >
                        {vibe.icon}
                      </div>
                      <span className="text-[10px] font-bold text-[#8C7A68] bg-[#EAE2D2] px-2 py-0.5 rounded-md border border-[#D5C9B3]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div>
                      <span
                        className={`font-serif text-lg font-bold block mb-1.5 ${
                          isSelected ? 'text-[#2D5A43]' : 'text-[#2C241E]'
                        }`}
                      >
                        {vibe.title}
                      </span>
                      <p className="text-xs text-[#6B5A4B] leading-relaxed">
                        {vibe.desc}
                      </p>
                    </div>

                    {isSelected && (
                      <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-[#2D5A43] flex items-center justify-center text-white shadow-xs">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* STEP 4: DISCOVERY (Viral vs Hidden Gem) */}
          {currentScreen === 'quiz-discovery' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {popularityOptions.map((pop) => {
                const isSelected = selectedPopularity === pop.value;
                return (
                  <button
                    key={pop.value}
                    id={`popularity-option-${pop.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    onClick={() => onSelectPopularity(pop.value)}
                    className={`relative text-left p-6 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between min-h-[220px] book-shadow ${
                      isSelected
                        ? 'border-[#2D5A43] bg-[#F2F7F4] ring-2 ring-[#2D5A43] shadow-lg -translate-y-1'
                        : 'border-[#DDD2C0] bg-[#FAF7F0] hover:border-[#B8A690] hover:bg-[#FDFBF7] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-4">
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'border-[#2D5A43] bg-[#2D5A43]/15'
                            : 'border-[#D9CDBC] bg-[#EFE8DC]'
                        }`}
                      >
                        {pop.icon}
                      </div>
                      <span className="text-[11px] font-bold text-[#6D5A47] bg-[#EAE2D2] px-3 py-1 rounded-full border border-[#D5C9B3]">
                        {pop.badge}
                      </span>
                    </div>

                    <div>
                      <span
                        className={`font-serif text-xl font-bold block mb-2 ${
                          isSelected ? 'text-[#2D5A43]' : 'text-[#2C241E]'
                        }`}
                      >
                        {pop.title}
                      </span>
                      <p className="text-xs sm:text-sm text-[#6B5A4B] leading-relaxed">
                        {pop.desc}
                      </p>
                    </div>

                    {isSelected && (
                      <div className="absolute top-5 right-5 w-6 h-6 rounded-full bg-[#2D5A43] flex items-center justify-center text-white shadow-xs">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Wizard Footer Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E3D9C9] font-sans-ui">
          <button
            id="quiz-back-btn"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider font-bold text-[#6B5A4B] hover:text-[#2A221C] bg-[#EFE8DC] hover:bg-[#E5DCC9] border border-[#D7CCBA] rounded-xl transition-all cursor-pointer active:scale-95 shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          {!isLastStep ? (
            <button
              id="quiz-next-btn"
              onClick={onNext}
              disabled={!canProceed}
              className={`inline-flex items-center gap-2 px-6 py-2.5 text-xs uppercase tracking-wider font-bold rounded-xl transition-all cursor-pointer ${
                canProceed
                  ? 'bg-[#2D5A43] hover:bg-[#234A36] text-[#FAF7F0] shadow-md shadow-[#2D5A43]/20 hover:-translate-y-0.5 active:translate-y-0 border border-[#1E3F20]/40'
                  : 'bg-[#E3DC CE] text-[#A69888] border border-[#D5C9B3] cursor-not-allowed opacity-70'
              }`}
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              id="quiz-submit-btn"
              onClick={onSubmit}
              disabled={!canProceed}
              className={`inline-flex items-center gap-2 px-7 py-3 text-xs uppercase tracking-wider font-bold rounded-xl transition-all cursor-pointer ${
                canProceed
                  ? 'bg-[#2D5A43] hover:bg-[#234A36] text-[#FAF7F0] shadow-lg shadow-[#2D5A43]/25 hover:-translate-y-0.5 active:translate-y-0 border border-[#1E3F20]/50'
                  : 'bg-[#E3DC CE] text-[#A69888] border border-[#D5C9B3] cursor-not-allowed opacity-70'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#E7D6A7]" />
              <span>Reveal My Recommendations</span>
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};
