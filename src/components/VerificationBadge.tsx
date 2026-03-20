import { ShieldCheck } from "lucide-react";

export function VerificationBadge({ disclaimer }: { disclaimer: string }) {
  return (
    <div className="max-w-5xl mx-auto mt-8 bg-zinc-900 text-white px-8 py-6 flex flex-col md:flex-row items-start md:items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-both rounded-sm shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-transparent"></div>
      <div className="text-green-400 bg-green-500/20 p-4 rounded-full shrink-0 z-10 border border-green-500/30">
        <ShieldCheck className="w-8 h-8" />
      </div>
      <div className="z-10">
        <p className="text-sm font-black text-white uppercase tracking-[0.4em] mb-2 flex items-center gap-3">
          Zero-Persistence Verified
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
        </p>
        <p className="text-lg text-zinc-400 leading-relaxed font-medium">
          <strong className="text-zinc-200">{disclaimer}</strong> No personal data was intrinsically parsed or stored during this operation.
        </p>
      </div>
    </div>
  );
}
