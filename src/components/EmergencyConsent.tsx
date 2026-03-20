import { ShieldAlert } from "lucide-react";

interface EmergencyConsentProps {
  onConsent: () => void;
}

export function EmergencyConsent({ onConsent }: EmergencyConsentProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center max-w-2xl mx-auto mt-12 md:mt-24 bg-white/70 backdrop-blur-3xl border border-white/80 shadow-2xl shadow-zinc-200/50 rounded-sm animate-in zoom-in-95 duration-700">
      <div className="relative w-32 h-32 flex items-center justify-center mb-10 group">
        <div className="absolute inset-0 bg-red-100 rounded-full animate-ping opacity-75"></div>
        <div className="relative w-28 h-28 bg-red-50 text-red-600 rounded-full flex items-center justify-center z-10 border-8 border-white shadow-xl group-hover:scale-105 transition-transform">
          <ShieldAlert className="w-12 h-12" />
        </div>
      </div>
      <h2 className="text-5xl font-black mb-6 text-zinc-900 tracking-tighter uppercase drop-shadow-sm">Initiate Override</h2>
      <p className="text-zinc-500 mb-12 leading-relaxed text-xl font-medium px-4">
        AETHER acts as an experimental bridging endpoint. By proceeding, you engage absolute zero-persistence analysis.
      </p>
      <button 
        onClick={onConsent}
        className="relative w-full overflow-hidden bg-zinc-900 hover:bg-black text-white font-black py-7 px-8 rounded-sm shadow-2xl shadow-zinc-900/30 transition-all duration-300 hover:-translate-y-2 active:translate-y-0 text-xl tracking-[0.2em] uppercase flex items-center justify-center gap-5 group"
      >
        <span className="w-3 h-3 bg-red-600 rounded-full animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.8)]"></span>
        Engage Protocol
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
      </button>
    </div>
  );
}
