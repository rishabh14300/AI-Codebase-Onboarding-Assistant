import { Box, ExternalLink, ShieldCheck, Zap, Package, Info } from "lucide-react";

export default function DependenciesPage() {
  const dependencies = [
    { name: "next", version: "14.2.0", type: "Core Framework", status: "Secure", info: "The React framework for the web." },
    { name: "react", version: "18.2.0", type: "Library", status: "Secure", info: "The library for web and native user interfaces." },
    { name: "tailwindcss", version: "3.4.1", type: "Styling", status: "Outdated", info: "A utility-first CSS framework for rapid UI development." },
    { name: "zustand", version: "4.5.2", type: "State", status: "Secure", info: "A small, fast and scalable bearbones state-management solution." },
    { name: "@tanstack/react-query", version: "5.28.0", type: "Data Fetching", status: "New", info: "Powerful asynchronous state management for TS/JS." },
    { name: "lucide-react", version: "0.363.0", type: "Icons", status: "Secure", info: "Beautiful & consistent icon toolkit made by the community." },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-8 space-y-8 animate-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dependency Graph</h1>
          <p className="text-muted-foreground mt-1">
            Analyzing package dependencies and security vulnerabilities for <span className="text-foreground font-medium">nextjs-saas-template</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="h-9 px-4 rounded-md border bg-card hover:bg-muted text-xs font-medium flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-green-500" />
            Vulnerability Scan
          </button>
          <button className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Update All
          </button>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {dependencies.map((dep) => (
          <div key={dep.name} className="p-5 rounded-xl border bg-card hover:border-primary/50 transition-all flex flex-col gap-4 group">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <Package className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight">{dep.name}</h3>
                  <p className="text-[10px] text-muted-foreground">v{dep.version} • {dep.type}</p>
                </div>
              </div>
              <span className={cn(
                "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                dep.status === "Secure" ? "bg-green-500/10 text-green-500" : 
                dep.status === "Outdated" ? "bg-yellow-500/10 text-yellow-500" : "bg-blue-500/10 text-blue-500"
              )}>
                {dep.status}
              </span>
            </div>
            
            <p className="text-xs text-muted-foreground leading-relaxed italic">
              &quot;{dep.info}&quot;
            </p>

            <div className="flex items-center justify-between border-t pt-4">
              <button className="text-[10px] font-bold flex items-center gap-1 hover:text-primary transition-colors">
                <Info className="h-3 w-3" />
                Usage Details
              </button>
              <button className="text-muted-foreground hover:text-primary transition-colors">
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </section>

      <div className="p-8 rounded-2xl border bg-muted/30 flex flex-col items-center justify-center text-center space-y-4">
        <div className="p-4 rounded-full bg-primary/10 text-primary">
          <Box className="h-10 w-10" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold">Dependency Map View</h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            The visual dependency graph is being generated based on your `package-lock.json` and module imports.
          </p>
        </div>
        <button className="bg-primary text-primary-foreground h-9 px-6 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
          Generate Visual Map
        </button>
      </div>
    </div>
  );
}
