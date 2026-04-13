import { 
  BarChart3, 
  Code, 
  FileCode, 
  GitBranch, 
  History, 
  Star,
  Terminal,
  Cpu
} from "lucide-react";

export default function RepoOverviewPage() {
  const stats = [
    { label: "Total Files", value: "248", icon: FileCode },
    { label: "Components", value: "42", icon: Code },
    { label: "Hooks", value: "18", icon: Terminal },
    { label: "Test Coverage", value: "84%", icon: BarChart3 },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-8 animate-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Project Overview</h1>
          <p className="text-muted-foreground mt-1">
            Analyzing architecture and core modules for <span className="text-foreground font-medium">nextjs-saas-template</span>
          </p>
        </div>
        <div className="flex gap-2">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1 text-sm font-medium">
              <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
              1.2k Stars
            </div>
            <div className="text-xs text-muted-foreground">Updated 2h ago</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 rounded-xl border bg-card space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <stat.icon className="h-4 w-4 text-primary" />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="p-6 rounded-xl border bg-card space-y-4">
            <h2 className="text-lg font-bold">Codebase Summary</h2>
            <div className="prose prose-invert max-w-none text-sm text-muted-foreground leading-relaxed">
              <p>
                This repository is a comprehensive Next.js SaaS starter template designed for high performance and scalability.
                It utilizes the App Router architecture, TypeScript for type safety, and Tailwind CSS for rapid UI development.
              </p>
              <ul className="list-disc pl-4 space-y-2 mt-4">
                <li>Feature-driven component structure in <code>/components/features</code></li>
                <li>Robust authentication logic using NextAuth.io</li>
                <li>Database orchestration with Prisma and PostgreSQL</li>
                <li>API route protection and server action patterns</li>
              </ul>
            </div>
          </section>

          <section className="p-6 rounded-xl border bg-card space-y-4">
            <h2 className="text-lg font-bold">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Zustand", "Radix UI"].map(tech => (
                <span key={tech} className="px-3 py-1 rounded-full bg-muted text-xs font-medium border">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="p-6 rounded-xl border bg-card space-y-4">
            <div className="flex items-center gap-2 font-bold uppercase text-xs text-muted-foreground tracking-widest">
              <Cpu className="h-4 w-4" />
              Ingestion Status
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span>Knowledge Graph</span>
                <span className="text-green-500 font-medium">Complete</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="w-full h-full bg-green-500" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Vector Embeddings</span>
                <span className="text-blue-500 font-medium">92%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="w-[92%] h-full bg-blue-500" />
              </div>
            </div>
          </section>

          <section className="p-6 rounded-xl border bg-card space-y-4">
            <h2 className="text-sm font-bold">Recent Commits</h2>
            <div className="space-y-4">
              {[
                { m: "feat: add dashboard analytics", t: "1h ago" },
                { m: "fix: solve layout overflow", t: "5h ago" },
                { m: "docs: update onboarding guide", t: "1d ago" },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-3">
                  <GitBranch className="h-4 w-4 mt-1 text-muted-foreground" />
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium truncate">{c.m}</p>
                    <p className="text-xs text-muted-foreground">{c.t}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
