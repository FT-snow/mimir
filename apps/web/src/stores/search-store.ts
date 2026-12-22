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
  doi?: string | null;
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
    set({ query, page, results: [], totalResults: 0, isSearching: true, error: null });
    try {
      const data = await apiClient.get(`/api/search?q=${encodeURIComponent(query)}&page=${page}`);
      const results = data.results ?? [];
      const total = data.total ?? results.length;
      if (get().query !== query) return;
      set({ results, totalResults: total, query, page, isSearching: false });
    } catch {
      if (get().query !== query) return;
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
      if (get().query !== state.query) return;
      const seen = new Set(state.results.map((r) => r.id));
      const fresh = results.filter((r: SearchResult) => !seen.has(r.id));
      // A page with nothing new means the source has run out, whatever total it reported.
      const totalResults = fresh.length ? (data.total ?? state.totalResults) : state.results.length;
      set({ results: [...state.results, ...fresh], totalResults, page: nextPage, isSearching: false });
    } catch {
      set({ error: "Search failed", isSearching: false });
    }
  },
}));
