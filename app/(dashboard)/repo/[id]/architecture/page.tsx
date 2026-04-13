import { Network, Maximize2, Download, ZoomIn, ZoomOut, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ArchitecturePage() {
  return (
    <div className="flex-1 flex flex-col bg-[#09090b] text-[#fafafa] animate-in overflow-hidden">
      <header className="h-16 monastic-header flex items-center px-8 shrink-0">
        <div className="flex items-center gap-6">
          <h2 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
            <Cpu className="h-4 w-4 text-white" />
            System Architecture
          </h2>
          <div className="h-4 w-px bg-[#18181b]" />
          <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[#71717a]">
            <span>Graph View / Distributed Clusters</span>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center border border-[#18181b] rounded-md bg-[#0a0a0a] h-9 px-1">
            <button className="p-1.5 hover:bg-[#18181b] rounded text-[#71717a] hover:text-white transition-colors">
              <ZoomOut className="h-4 w-4" />
            </button>
            <div className="px-3 text-[10px] font-bold border-x border-[#18181b] h-full flex items-center text-[#71717a]">
              100%
            </div>
            <button className="p-1.5 hover:bg-[#18181b] rounded text-[#71717a] hover:text-white transition-colors">
              <ZoomIn className="h-4 w-4" />
            </button>
          </div>
          <button className="p-2 border border-[#18181b] rounded-md bg-[#0a0a0a] hover:border-white text-[#71717a] hover:text-white transition-all">
            <Maximize2 className="h-4 w-4" />
          </button>
          <button className="p-2 border border-[#18181b] rounded-md bg-[#0a0a0a] hover:border-white text-[#71717a] hover:text-white transition-all">
            <Download className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 relative flex items-center justify-center bg-[radial-gradient(#18181b_1px,transparent_1px)] [background-size:32px_32px]">
        {/* Mock System Diagram */}
        <div className="w-full max-w-5xl aspect-video relative p-12">
          {/* Central Hub */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <SystemNode label="Orchestration Hub" type="primary" />
          </div>

          {/* Connected Nodes */}
          <div className="absolute top-1/4 left-1/4">
            <SystemNode label="Auth Node" type="secondary" />
          </div>
          <div className="absolute top-1/4 right-1/4">
            <SystemNode label="Storage Engine" type="secondary" />
          </div>
          <div className="absolute bottom-1/4 left-1/4">
            <SystemNode label="RAG Pipeline" type="secondary" />
          </div>
          <div className="absolute bottom-1/4 right-1/4">
            <SystemNode label="Compute Node" type="secondary" />
          </div>

          {/* Connection Lines (Visual effects) */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
            <div className="w-[80%] h-[80%] border border-dashed border-white/20 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute w-[60%] h-[60%] border border-white/10 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-8 left-8 p-5 monastic-card min-w-[200px] space-y-4 shadow-2xl">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#52525b]">System Legend</h3>
          <div className="space-y-2">
            <LegendItem color="bg-white" label="Critical Infrastructure" />
            <LegendItem color="bg-[#18181b]" label="Peripheral Service" />
            <LegendItem color="bg-green-500/50" label="Active Pipeline" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemNode({ label, type }: { label: string, type: 'primary' | 'secondary' }) {
  return (
    <div className={cn(
      "px-6 py-4 rounded-lg border transition-all cursor-pointer group hover:scale-110",
      type === 'primary' 
        ? "bg-white text-black border-white shadow-[0_0_30px_rgba(255,255,255,0.2)]" 
        : "bg-[#0a0a0a] border-[#18181b] text-[#a1a1aa] hover:border-white hover:text-white"
    )}>
      <div className="flex flex-col items-center gap-2">
        <Network className={cn("h-5 w-5", type === 'primary' ? "text-black" : "text-[#52525b] group-hover:text-white")} />
        <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
      </div>
    </div>
  );
}

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-bold text-[#71717a] uppercase tracking-widest">
      <div className={cn("w-2 h-2 rounded-full", color)} />
      {label}
    </div>
  );
}
