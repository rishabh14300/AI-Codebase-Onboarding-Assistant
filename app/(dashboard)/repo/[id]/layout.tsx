"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Network, 
  Files, 
  Info, 
  Settings,
  ChevronLeft,
  Cpu
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", icon: Info, href: "/overview" },
  { label: "Chat", icon: MessageSquare, href: "/chat" },
  { label: "Architecture", icon: Network, href: "/architecture" },
  { label: "Modules", icon: Files, href: "/modules" },
  { label: "Dependencies", icon: LayoutDashboard, href: "/dependencies" },
];

export default function RepoLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { id: string };
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r flex flex-col bg-card">
        <div className="h-16 flex items-center px-6 border-b">
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <ChevronLeft className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
            <div className="flex items-center gap-2 font-bold text-lg">
              <Cpu className="h-5 w-5 text-primary" />
              <span>Back</span>
            </div>
          </Link>
        </div>
        
        <div className="p-4 space-y-2">
          <div className="px-2 py-4">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Codebase Brain
            </h2>
            <p className="font-medium text-sm truncate mt-1">nextjs-saas-template</p>
          </div>
          
          <nav className="space-y-1">
            {navItems.map((item) => {
              const href = `/repo/${params.id}${item.href}`;
              const isActive = pathname === href;
              return (
                <Link
                  key={item.href}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-smooth",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-sm" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        
        <div className="mt-auto p-4 border-t">
          <Link
            href="#"
            className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground rounded-md transition-smooth"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
