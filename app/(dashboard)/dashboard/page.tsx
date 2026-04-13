import Link from "next/link";
import { FolderTree, Layers, GitBranch, Search, ChevronRight, Cpu } from "lucide-react";

export default function DashboardPage() {
  const repos = [
    { 
      name: "quantum-sim-dk", 
      desc: "High-performance processing unit for distributed quantum simulations and state management.",
      stars: "4.2k"
    },
    { 
      name: "neural-orch-layer", 
      desc: "RESTful orchestration layer for autonomous neural network nodes and cross-cluster communication.",
      stars: "1.8k"
    },
    { 
      name: "atlas-compiler", 
      desc: "Experimental LLVM-based compiler for the Atlas procedural generation language.",
      stars: "920"
    },
    { 
      name: "monastic-ui", 
      desc: "A monastic component library for building minimalist, high-density dashboard interfaces.",
      stars: "3.5k"
    },
    { 
      name: "vault-sync-pro", 
      desc: "Low-latency data synchronization between local obsidian vaults and encrypted cloud clusters.",
      stars: "1.2k"
    },
    { 
      name: "gravity-engine-sdk", 
      desc: "Base development kit for space-time manipulation physics in the Gravity Engine.",
      stars: "640"
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#09090b] text-[#fafafa] animate-in">
      <header className="h-16 monastic-header flex items-center px-8">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="text-white font-bold flex items-center gap-2">
            <Cpu className="h-4 w-4" />
            <span>Repository</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-[#71717a]">
            <Link href="#" className="hover:text-white transition-colors">File Tree</Link>
            <Link href="#" className="hover:text-white transition-colors">Modules</Link>
          </nav>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-[#52525b] group-focus-within:text-white transition-colors" />
            <input
              type="search"
              placeholder="Search..."
              className="pl-8 h-8 w-48 bg-[#18181b] border border-[#27272a] rounded-md text-xs placeholder-[#52525b] focus:outline-none focus:ring-1 focus:ring-white transition-all"
            />
          </div>
          <div className="h-8 w-8 rounded-full bg-[#18181b] border border-[#27272a] flex items-center justify-center text-xs font-bold text-[#a1a1aa] hover:border-white cursor-pointer transition-colors">
            JD
          </div>
        </div>
      </header>

      <main className="flex-1 p-12 max-w-6xl mx-auto w-full space-y-10">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">Select a repository</h1>
          <p className="text-sm text-[#71717a]">Choose a codebase to launch the brain engine.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((repo, i) => (
            <Link key={i} href={`/repo/${repo.name}/chat`}>
              <div className="monastic-card p-5 h-full flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#71717a] group-hover:text-white transition-colors">
                      Repo / {i + 1}
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#27272a] group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-lg font-bold group-hover:text-white">{repo.name}</h3>
                  <p className="text-sm text-[#71717a] leading-relaxed line-clamp-3">
                    {repo.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-4 text-[10px] font-bold text-[#3f3f46] uppercase tracking-widest group-hover:text-[#a1a1aa]">
                  <div className="flex items-center gap-1.5">
                    <GitBranch className="h-3 w-3" />
                    Main
                  </div>
                  <div>⭐ {repo.stars}</div>
                  <div className="ml-auto text-green-500/50 group-hover:text-green-500">Live</div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#18181b] pt-8 text-[10px] uppercase tracking-widest font-bold text-[#52525b]">
          <span>Displaying 6 of 142 repositories</span>
          <div className="flex gap-4">
            <button className="hover:text-white transition-colors">Previous</button>
            <button className="hover:text-white transition-colors">Next</button>
          </div>
        </div>
      </main>
    </div>
  );
}
