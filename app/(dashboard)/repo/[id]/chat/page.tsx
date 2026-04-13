"use client";

import { useState } from "react";
import { 
  Terminal, 
  Search, 
  Play, 
  BookOpen, 
  ExternalLink, 
  MessageSquare,
  Cpu,
  ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ChatPage() {
  const [messages] = useState([
    {
      role: "user",
      content: "Can you explain how the authentication middleware in auth_service.py validates JWT tokens?",
      timestamp: "12:04 PM"
    },
    {
      role: "assistant",
      content: "The `validate_token` function in `auth_service.py` performs a standard JWT validation using the `PyJWT` library. It decodes the token using the `SECRET_KEY` and checks for user activation status.",
      code: `def validate_token(token: str): 
    try: 
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"]) 
        # Check if user is active 
        if not payload.get("is_active"): 
            raise AuthError("Inactive user") 
        return payload 
    except JWTError as e: 
        raise AuthError(str(e))`,
      timestamp: "12:05 PM"
    }
  ]);

  return (
    <div className="flex-1 flex overflow-hidden bg-[#09090b] text-[#fafafa] animate-in">
      {/* Main Chat Flow */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 monastic-header flex items-center px-8 shrink-0">
          <div className="flex items-center gap-6">
            <h2 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
              <Cpu className="h-4 w-4 text-white" />
              CodeBrain - AI Dashboard
            </h2>
            <div className="h-4 w-px bg-[#18181b]" />
            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-[#71717a]">
              <span>Active Node: auth_service.py</span>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-4">
            <button className="text-[10px] font-bold uppercase tracking-widest bg-white text-black px-4 py-1.5 rounded hover:bg-[#e4e4e7] transition-colors">
              Deploy Changes
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 pb-32">
          {messages.map((msg, i) => (
            <div key={i} className="max-w-4xl space-y-4">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#52525b]">
                {msg.role === "user" ? "User Query" : "Neural Response"}
              </div>
              <div className={cn(
                "p-6 rounded-md border",
                msg.role === "user" ? "bg-[#111111] border-[#18181b]" : "bg-transparent border-transparent"
              )}>
                <p className="text-sm leading-relaxed monastic-text">{msg.content}</p>
                {msg.code && (
                  <div className="mt-6 rounded-md border border-[#18181b] bg-[#000000] overflow-hidden">
                    <div className="h-9 bg-[#111111] px-4 flex items-center justify-between border-b border-[#18181b]">
                      <span className="text-[10px] font-bold text-[#52525b] uppercase tracking-widest">python / auth_service.py</span>
                      <button className="text-[#52525b] hover:text-white"><ExternalLink className="h-3 w-3" /></button>
                    </div>
                    <pre className="p-4 text-xs font-mono leading-relaxed text-[#a1a1aa] overflow-x-auto">
                      <code>{msg.code}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          ))}

          <div className="max-w-4xl space-y-4 pt-12 border-t border-[#18181b]">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#52525b]">Related Queries</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="text-left p-4 monastic-card text-xs monastic-text hover:text-white flex items-center justify-between">
                Explain the error handling policy?
                <ArrowUpRight className="h-3 w-3" />
              </button>
              <button className="text-left p-4 monastic-card text-xs monastic-text hover:text-white flex items-center justify-between">
                Where is SECRET_KEY defined?
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="absolute bottom-10 left-8 right-[320px] max-w-4xl">
          <div className="relative group">
            <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <div className="relative flex items-center border border-[#18181b] bg-[#0a0a0a]/90 backdrop-blur-xl rounded-lg p-2 focus-within:border-white transition-all shadow-2xl">
              <input
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-3 px-4 placeholder-[#3f3f46]"
                placeholder="Query nodes or modules..."
              />
              <button className="h-10 w-10 flex items-center justify-center rounded bg-white text-black hover:bg-[#e4e4e7] transition-all">
                <Play className="h-4 w-4 fill-current" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar: Module Summary */}
      <aside className="w-[300px] border-l border-[#18181b] bg-[#0a0a0a] flex flex-col shrink-0">
        <div className="p-6 border-b border-[#18181b] space-y-6">
          <div className="space-y-2">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#52525b]">Context Overview</h3>
            <h2 className="text-lg font-bold text-white tracking-tight">Module Summary</h2>
          </div>
          <p className="text-xs text-[#71717a] leading-relaxed">
            This module manages user lifecycle events and JWT authentication strategies. It is a critical path for all inbound API requests.
          </p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <section className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#52525b]">Active Reference</h4>
            <div className="monastic-card p-4 space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#71717a]" />
                <span className="text-xs font-bold">auth_service.py</span>
              </div>
              <div className="h-1 w-full bg-[#18181b] rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-white" />
              </div>
              <span className="text-[10px] text-[#52525b]">Analyzed: 84%</span>
            </div>
          </section>

          <section className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#52525b]">Primary Nodes</h4>
            <div className="space-y-2">
              {["validate_token", "create_session", "hash_password"].map(node => (
                <div key={node} className="text-xs monastic-text hover:text-white cursor-pointer transition-colors flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#3f3f46]" />
                  {node}
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="p-6 border-t border-[#18181b] text-[10px] font-bold uppercase tracking-widest text-[#52525b]">
          Engine Status: Stable
        </div>
      </aside>
    </div>
  );
}
