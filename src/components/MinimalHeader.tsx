import { AlertTriangle } from "lucide-react";

export function MinimalHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between py-6 px-4 md:px-8 bg-white/80 backdrop-blur-xl border-b border-zinc-200/50 shadow-sm transition-all">
      <div className="flex items-center gap-4 group cursor-pointer hover:-translate-y-0.5 transition-transform">
        <div className="bg-zinc-900 p-2.5 rounded-sm text-white group-hover:bg-red-600 transition-colors duration-500 shadow-md">
          <AlertTriangle className="w-6 h-6 group-hover:animate-pulse" />
        </div>
        <h1 className="text-3xl font-black tracking-tighter text-zinc-900 uppercase drop-shadow-sm">A E T H E R</h1>
      </div>
      <div className="text-[10px] font-black tracking-[0.4em] text-zinc-400 uppercase border-2 border-zinc-100 px-4 py-2 rounded-full bg-white hidden sm:block shadow-sm">
        Universal Triage Node
      </div>
    </header>
  );
}
