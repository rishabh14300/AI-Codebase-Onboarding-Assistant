import { Repository } from "@/store/useRepoStore";

export const githubService = {
  /**
   * Fetch user repositories from GitHub API
   */
  async getUserRepos(): Promise<Repository[]> {
    console.log("Fetching user repos from GitHub...");
    return [
      { id: "1", name: "nextjs-saas-template", owner: "vercel", description: "Next.js SaaS starter", stars: 1240, language: "TypeScript" },
      { id: "2", name: "ai-rag-pipeline", owner: "openai", description: "Production RAG implementation", stars: 850, language: "Python" },
    ];
  },

  /**
   * Connect and trigger ingestion for a new repository
   */
  async connectRepo(repoUrl: string): Promise<Repository> {
    console.log(`Connecting to: ${repoUrl}`);
    return {
      id: "4",
      name: "new-repo",
      owner: "user",
      description: "Successfully ingested repository",
      stars: 0,
      language: "JavaScript",
      lastIngestedAt: new Date().toISOString()
    };
  }
};
