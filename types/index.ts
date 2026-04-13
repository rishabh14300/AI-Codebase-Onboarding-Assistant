export interface Repository {
  id: string;
  name: string;
  owner: string;
  description: string;
  stars: number;
  language: string;
  lastIngestedAt?: string;
  stats?: {
    files: number;
    functions: number;
    dependencies: number;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ModuleInfo {
  name: string;
  path: string;
  type: 'file' | 'folder';
  description?: string;
  children?: ModuleInfo[];
}
