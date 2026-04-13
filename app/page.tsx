import Link from "next/link";
import { Cpu, ShieldCheck, Lock } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#09090b] text-[#fafafa] font-sans selection:bg-[#3f3f46] selection:text-[#fafafa]">
      <header className="px-6 lg:px-8 h-16 flex items-center justify-between monastic-header">
        <Link className="flex items-center gap-2 font-bold text-lg" href="/">
          <Cpu className="h-5 w-5 text-white" />
          <span>CodeBrain</span>
        </Link>
        <nav className="flex gap-6 items-center">
          <Link className="text-sm text-[#a1a1aa] hover:text-white transition-colors" href="/login">
            Sign in
          </Link>
          <Link
            className="text-sm bg-white text-black px-4 py-1.5 rounded-md font-medium hover:bg-[#e4e4e7] transition-colors"
            href="/signup"
          >
            Get started
          </Link>
        </nav>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center -mt-16 bg-[radial-gradient(circle_at_center,_#111111_0%,_#09090b_100%)]">
        <div className="container px-4 md:px-6 max-w-2xl text-center space-y-8">
          <div className="space-y-4 animate-in">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-white">
              Understand any codebase in minutes
            </h1>
            <p className="text-[#a1a1aa] text-lg md:text-xl font-light">
              AI-powered documentation and analysis designed for modern engineering workflows.
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-6 pt-4">
            <Link
              href="/signup"
              className="inline-flex h-12 items-center justify-center rounded-md bg-white px-8 py-2 text-base font-semibold text-black transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(255,255,255,0.1)]"
            >
              Sign up today
            </Link>
            
            <div className="flex flex-col items-center gap-3 py-6 text-center max-w-md">
              <div className="flex items-center gap-2 text-[#71717a] text-xs uppercase tracking-widest font-bold">
                <ShieldCheck className="h-3.5 w-3.5" />
                Privacy First
              </div>
              <p className="text-sm text-[#71717a] leading-relaxed">
                We only request read access to your repositories. Your privacy and security are our priority. Combined with end-to-end encryption for all codebase embeddings.
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="h-16 flex items-center justify-center border-t border-[#18181b] px-6 text-[10px] text-[#52525b] uppercase tracking-[0.2em] font-bold">
        © 2026 CodeBrain — Built for elite engineers
      </footer>
    </div>
  );
}
