import { create } from 'zustand';

export interface Repository {
  id: string;
  name: string;
  owner: string;
  description: string;
  stars: number;
  language: string;
  lastIngestedAt?: string;
}

interface RepoState {
  repositories: Repository[];
  currentRepo: Repository | null;
  isLoading: boolean;
  setRepositories: (repos: Repository[]) => void;
  setCurrentRepo: (repo: Repository | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useRepoStore = create<RepoState>((set) => ({
  repositories: [],
  currentRepo: null,
  isLoading: false,
  setRepositories: (repos) => set({ repositories: repos }),
  setCurrentRepo: (repo) => set({ currentRepo: repo }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
