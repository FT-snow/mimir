import { create } from "zustand";
import { apiClient } from "@/lib/api";

export type SearchFilters = {
  yearRange: [number, number];
  minCitations: number;
  field: string[];
  method: string[];
  dataset: string[];
};

export type SearchResult = {
  id: string;
  title: string;
  authors: string[];
  year: number;
  citationCount: number;
  field: string;
  abstract: string;
  doi?: string;
  relevanceScore: number;
};

type SearchState = {
  query: string;
  filters: SearchFilters;
  results: SearchResult[];
  isSearching: boolean;
  totalResults: number;
  page: number;
  error: string | null;
  setQuery: (query: string) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  setResults: (results: SearchResult[], total: number) => void;
  setIsSearching: (v: boolean) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
  searchPapers: (query: string, page?: number) => Promise<void>;
  loadMore: () => Promise<void>;
};

const defaultFilters: SearchFilters = {
  yearRange: [1900, 2026],
  minCitations: 0,
  field: [],
  method: [],
  dataset: [],
};

export const useSearchStore = create<SearchState>((set, get) => ({
  query: "",
  filters: defaultFilters,
  results: [],
  isSearching: false,
  totalResults: 0,
  page: 0,
  error: null,
  setQuery: (query) => set({ query, page: 0 }),
  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters }, page: 0 })),
  setResults: (results, total) => set({ results, totalResults: total }),
  setIsSearching: (isSearching) => set({ isSearching }),
  setPage: (page) => set({ page }),
  resetFilters: () => set({ filters: defaultFilters, page: 0 }),
  searchPapers: async (query: string, page = 0) => {
    set({ isSearching: true, error: null });
    try {
      const data = await apiClient.get(`/api/search?q=${encodeURIComponent(query)}&page=${page}`);
      const results = data.results ?? [];
      const total = data.total ?? results.length;
      set({ results, totalResults: total, query, page, isSearching: false });
    } catch (err) {
      set({ error: "Search failed", isSearching: false });
    }
  },
  loadMore: async () => {
    const state = get();
    if (!state.query || state.isSearching) return;
    const nextPage = state.page + 1;
    set({ isSearching: true, error: null });
    try {
      const data = await apiClient.get(`/api/search?q=${encodeURIComponent(state.query)}&page=${nextPage}`);
      const results = data.results ?? [];
      set({ results: [...state.results, ...results], totalResults: data.total ?? results.length, page: nextPage, isSearching: false });
    } catch (err) {
      set({ error: "Search failed", isSearching: false });
    }
  },
}));
