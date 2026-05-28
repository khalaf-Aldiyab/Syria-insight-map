import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Achievement {
  id: string;
  name: string;
  description: string;
  unlockedAt: string;
}

interface AppState {
  // Selected States
  selectedGovernorate: string | null;
  comparisonPair: [string | null, string | null];

  // User Data
  savedOpportunities: string[];
  bookmarkedGovernorates: string[];
  searchHistory: string[];
  recentComparisons: Array<[string, string]>;

  // Gamification
  points: number;
  level: number;
  badges: string[];
  exploredGovernorates: string[];
  achievements: Achievement[];

  // UI State
  heatmapMode: 'poverty' | 'opportunity';
  showAIAssistant: boolean;
  showCommunityPanel: boolean;
  theme: 'dark' | 'light';

  // Actions
  setSelectedGovernorate: (id: string | null) => void;
  toggleSaveOpportunity: (id: string) => void;
  toggleBookmarkGovernorate: (id: string) => void;
  addSearchHistory: (term: string) => void;
  setComparisonPair: (pair: [string | null, string | null]) => void;
  addComparison: (gov1: string, gov2: string) => void;

  // Gamification Actions
  addPoints: (points: number) => void;
  unlockBadge: (badgeId: string, name: string, description: string) => void;
  markGovernorateExplored: (id: string) => void;

  // UI Actions
  setHeatmapMode: (mode: 'poverty' | 'opportunity') => void;
  toggleAIAssistant: () => void;
  toggleCommunityPanel: () => void;
  toggleTheme: () => void;

  // Utility
  reset: () => void;
}

const initialState = {
  selectedGovernorate: null,
  comparisonPair: [null, null] as [string | null, string | null],
  savedOpportunities: [],
  bookmarkedGovernorates: [],
  searchHistory: [],
  recentComparisons: [],
  points: 0,
  level: 1,
  badges: [],
  exploredGovernorates: [],
  achievements: [],
  heatmapMode: 'opportunity' as const,
  showAIAssistant: false,
  showCommunityPanel: false,
  theme: 'dark' as const,
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...initialState,

      setSelectedGovernorate: (id) =>
        set({ selectedGovernorate: id }),

      toggleSaveOpportunity: (id) =>
        set((state) => ({
          savedOpportunities: state.savedOpportunities.includes(id)
            ? state.savedOpportunities.filter((opp) => opp !== id)
            : [...state.savedOpportunities, id],
        })),

      toggleBookmarkGovernorate: (id) =>
        set((state) => ({
          bookmarkedGovernorates: state.bookmarkedGovernorates.includes(id)
            ? state.bookmarkedGovernorates.filter((gov) => gov !== id)
            : [...state.bookmarkedGovernorates, id],
        })),

      addSearchHistory: (term) =>
        set((state) => {
          const filtered = state.searchHistory.filter((h) => h !== term);
          return {
            searchHistory: [term, ...filtered].slice(0, 10),
          };
        }),

      setComparisonPair: (pair) =>
        set({ comparisonPair: pair }),

      addComparison: (gov1, gov2) =>
        set((state) => {
          const comparison: [string, string] = [gov1, gov2];
          const filtered = state.recentComparisons.filter(
            ([a, b]) => !(a === gov1 && b === gov2) && !(a === gov2 && b === gov1)
          );
          return {
            recentComparisons: [comparison, ...filtered].slice(0, 5),
          };
        }),

      addPoints: (points) =>
        set((state) => {
          const newPoints = state.points + points;
          const newLevel = Math.floor(newPoints / 100) + 1;

          return {
            points: newPoints,
            level: newLevel,
          };
        }),

      unlockBadge: (badgeId, name, description) =>
        set((state) => {
          if (state.badges.includes(badgeId)) return {};

          const achievement: Achievement = {
            id: badgeId,
            name,
            description,
            unlockedAt: new Date().toISOString(),
          };

          return {
            badges: [...state.badges, badgeId],
            achievements: [...state.achievements, achievement],
          };
        }),

      markGovernorateExplored: (id) =>
        set((state) => {
          if (state.exploredGovernorates.includes(id)) return {};

          return {
            exploredGovernorates: [...state.exploredGovernorates, id],
            points: state.points + 50,
          };
        }),

      setHeatmapMode: (mode) =>
        set({ heatmapMode: mode }),

      toggleAIAssistant: () =>
        set((state) => ({
          showAIAssistant: !state.showAIAssistant,
        })),

      toggleCommunityPanel: () =>
        set((state) => ({
          showCommunityPanel: !state.showCommunityPanel,
        })),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),

      reset: () => set(initialState),
    }),
    {
      name: 'app-store',
      version: 1,
    }
  )
);
