import { 
  Folder, 
  File, 
  ChevronRight, 
  ChevronDown, 
  Search,
  Filter,
  FileJson,
  FileCode,
  FileText,
  Clock,
  User as UserIcon,
  Cpu
} from "lucide-react";

export default function ModulesPage() {
  const fileTree = [
    { name: "app", type: "folder", isOpen: true, children: [
        { name: "api", type: "folder", isOpen: false, children: [] },
        { name: "layout.tsx", type: "file" },
        { name: "page.tsx", type: "file" },
    ]},
    { name: "components", type: "folder", isOpen: true, children: [
        { name: "ui", type: "folder", children: [] },
        { name: "features", type: "folder", children: [] },
    ]},
    { name: "lib", type: "folder", children: [] },
    { name: "package.json", type: "file" },
    { name: "tsconfig.json", type: "file" },
  ];

  return (
    <div className="flex-1 flex overflow-hidden animate-in">
      {/* File Explorer Sidebar */}
      <aside className="w-80 border-r flex flex-col bg-card/30">
        <div className="p-4 border-b space-y-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              placeholder="Filter modules..."
              className="pl-8 w-full h-9 rounded-md bg-muted border-none text-xs focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span>Explorer</span>
            <button className="hover:text-primary"><Filter className="h-3.5 w-3.5" /></button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2">
          {fileTree.map((item, idx) => (
            <TreeItem key={idx} item={item} depth={0} />
          ))}
        </div>
      </aside>

      {/* Module Detail Content */}
      <main className="flex-1 overflow-y-auto p-8 bg-background">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
              <FileCode className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">/app/layout.tsx</h1>
              <p className="text-sm text-muted-foreground">The root layout of the application defining base providers and fonts.</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <ModuleStat icon={Clock} label="Last Modified" value="2 hours ago" />
            <ModuleStat icon={UserIcon} label="Primary Owner" value="Vercel Bot" />
            <ModuleStat icon={FileText} label="Lines of Code" value="124" />
          </div>

          <section className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">AI Module Explanation</h2>
            <div className="p-6 rounded-xl border bg-card text-sm leading-relaxed text-muted-foreground space-y-3">
              <p>
                This file serves as the <strong>top-level entry point</strong> for the Next.js visual tree. It handles several critical responsibilities:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Initializes the <code>Inter</code> Google Font with Latin subsets.</li>
                <li>Applies the global design tokens through <code>@/styles/global.css</code>.</li>
                <li>Configures the <code>Metadata</code> for SEO including title and description.</li>
                <li>Wraps all children in the root <code>html</code> and <code>body</code> tags with dark-mode defaults.</li>
              </ul>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Dependencies</h2>
            <div className="grid grid-cols-2 gap-3">
              {["next/font/google", "@/styles/global.css", "@/lib/utils"].map(dep => (
                <div key={dep} className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:border-primary/50 cursor-pointer transition-colors group">
                  <span className="p-1.5 rounded bg-muted text-muted-foreground group-hover:text-primary">
                    <History className="h-3 w-3" />
                  </span>
                  <span className="text-xs font-mono">{dep}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function TreeItem({ item, depth }: { item: any, depth: number }) {
  return (
    <div className="space-y-0.5">
      <div 
        className={cn(
          "flex items-center gap-1.5 py-1 px-2 rounded-md hover:bg-muted cursor-pointer text-xs group",
          depth > 0 && "ml-4"
        )}
      >
        {item.type === "folder" ? (
          <>
            {item.isOpen ? <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" /> : <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />}
            <Folder className={cn("h-4 w-4", item.isOpen ? "text-primary" : "text-muted-foreground")} />
          </>
        ) : (
          <>
            <div className="w-3.5" />
            {item.name.endsWith(".json") ? <FileJson className="h-4 w-4 text-yellow-500" /> : <FileCode className="h-4 w-4 text-blue-500" />}
          </>
        )}
        <span className={cn(item.type === "folder" ? "font-medium" : "text-muted-foreground")}>{item.name}</span>
      </div>
      {item.isOpen && item.children?.map((child: any, idx: number) => (
        <TreeItem key={idx} item={child} depth={depth + 1} />
      ))}
    </div>
  );
}

function ModuleStat({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
  return (
    <div className="p-4 rounded-xl border bg-card/50 flex flex-col gap-1">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <div className="text-sm font-bold">{value}</div>
    </div>
  );
}
