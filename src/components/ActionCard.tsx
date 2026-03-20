import { AlertCircle, CheckCircle2, XCircle, Activity, ExternalLink, ShieldAlert } from "lucide-react";
import { ActionPacket } from "@/app/actions/aether";

interface ActionCardProps {
  data: ActionPacket;
  verificationMismatch: boolean;
  isVerifying: boolean;
}

export function ActionCard({ data, verificationMismatch, isVerifying }: ActionCardProps) {
  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case "CRITICAL": return "bg-gradient-to-br from-red-600 via-red-700 to-red-950 text-white border-red-900";
      case "HIGH": return "bg-gradient-to-br from-orange-500 via-orange-600 to-red-700 text-white border-orange-800";
      case "MODERATE": return "bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 text-amber-950 border-amber-600";
      default: return "bg-gradient-to-br from-zinc-800 via-zinc-900 to-black text-white border-zinc-950";
    }
  };

  return (
    <div className={`w-full max-w-5xl mx-auto rounded-sm overflow-hidden animate-in fade-in zoom-in-95 duration-700 delay-100 border-4 relative ${verificationMismatch ? 'border-amber-400 shadow-[0_0_60px_rgba(251,191,36,0.6)]' : 'border-zinc-900 shadow-[0_30px_70px_rgba(24,24,27,0.4)]'}`}>
      
      {verificationMismatch && (
        <div className="bg-amber-400 text-amber-950 px-8 py-5 border-b-4 border-amber-500 flex items-center gap-5 font-black tracking-widest text-sm uppercase relative overflow-hidden">
          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          <ShieldAlert className="w-8 h-8 text-amber-950 shrink-0 z-10" />
          <p className="leading-snug z-10">AI Conflict Detected • Consult Human Professional Immediately</p>
        </div>
      )}

      <div className={`px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 ${getSeverityStyle(data.severity)} relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="flex items-center gap-6 z-10">
          <div className={`p-4 rounded-full ${data.severity === 'MODERATE' ? 'bg-amber-950/20 text-amber-950' : 'bg-black/20 text-white'}`}>
            <Activity className={`w-10 h-10 ${(data.severity === 'CRITICAL' || data.severity === 'HIGH') && isVerifying ? 'animate-pulse' : ''}`} />
          </div>
          <div>
            <h2 className={`text-5xl font-black tracking-tighter uppercase drop-shadow-md ${data.severity === 'MODERATE' ? 'text-amber-950' : 'text-white'}`}>
              {data.severity} {data.crisis_type}
            </h2>
            <div className="flex items-center gap-3 mt-4">
              <span className={`font-mono text-[11px] font-black tracking-[0.3em] px-3 py-1.5 rounded-sm uppercase backdrop-blur-sm border ${data.severity === 'MODERATE' ? 'bg-amber-950/20 border-amber-900/30 text-amber-950' : 'bg-black/40 border-white/20 text-white'}`}>
                AETHER NODE
              </span>
              {isVerifying ? (
                 <span className="font-mono text-[11px] font-black tracking-[0.3em] bg-black/60 text-white px-3 py-1.5 rounded-sm uppercase flex items-center gap-2 backdrop-blur-sm border border-amber-400/50 shadow-[0_0_10px_rgba(251,191,36,0.5)]">
                   <span className="w-2 h-2 bg-amber-400 rounded-full animate-ping"></span> PRO VERIFYING
                 </span>
              ) : (
                 <span className={`font-mono text-[11px] font-black tracking-[0.3em] text-white px-3 py-1.5 rounded-sm uppercase backdrop-blur-sm ${verificationMismatch ? 'bg-red-500/90 border border-red-300' : 'bg-green-500/80 border border-green-300'}`}>
                   {verificationMismatch ? 'VERIFICATION FAILED' : 'VERIFIED'}
                 </span>
              )}
            </div>
          </div>
        </div>
        
        {data.live_action_link && (
          <a shrink-0="true" href={data.live_action_link} className={`z-10 ${data.severity === 'MODERATE' ? 'bg-amber-950 text-amber-400 hover:bg-black hover:text-amber-500' : 'bg-white text-zinc-900 hover:bg-zinc-100 hover:text-black'} hover:-translate-y-1 shadow-2xl px-10 py-6 font-black uppercase tracking-[0.3em] text-sm rounded-sm flex items-center gap-4 transition-all duration-300 active:scale-95 group`}>
            Launch Action
            <ExternalLink className="w-6 h-6 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 transition-transform" />
          </a>
        )}
      </div>

      <div className="p-10 md:p-16 bg-white/95 backdrop-blur-xl">
        <div className="mb-16 border-l-8 border-zinc-900 pl-8">
          <h3 className="text-sm font-black text-zinc-400 uppercase tracking-[0.4em] mb-4">Diagnostic Conclusion</h3>
          <p className="text-4xl md:text-6xl font-black text-zinc-900 tracking-tighter leading-[1.05]">{data.primary_issue}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          <div>
            <h3 className="text-sm font-black text-zinc-900 uppercase tracking-[0.2em] mb-8 flex items-center gap-4 border-b-4 border-zinc-900 pb-6">
              <span className="bg-green-100 p-2 rounded-full"><CheckCircle2 className="w-6 h-6 text-green-600" /></span> 
              Immediate Routine
            </h3>
            <ul className="space-y-10">
              {data.immediate_actions?.map((action, idx) => (
                <li key={idx} className="flex gap-6 items-start group">
                  <span className="flex-shrink-0 w-12 h-12 bg-zinc-900 text-white font-black rounded-sm flex items-center justify-center font-mono text-xl shadow-lg group-hover:-translate-y-1 transition-transform">
                    {idx + 1}
                  </span>
                  <span className="text-2xl text-zinc-800 leading-snug font-bold pt-1">
                    {action}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-12 bg-zinc-50 p-8 md:p-12 rounded-sm border-2 border-zinc-200/60 shadow-inner">
            <div>
              <h3 className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                <span className="bg-red-100 p-1.5 rounded-full"><XCircle className="w-5 h-5" /></span> Code Red Constraints
              </h3>
              <ul className="space-y-5">
                {data.what_to_avoid?.map((item, idx) => (
                  <li key={idx} className="flex gap-4 text-zinc-800 items-start">
                    <span className="text-red-500 font-black mt-1 text-2xl">×</span>
                    <span className="leading-relaxed font-bold text-xl">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-10 border-t-2 border-zinc-200">
              <h3 className="text-[10px] font-black text-orange-600 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                <span className="bg-orange-100 p-1.5 rounded-full"><AlertCircle className="w-5 h-5" /></span> Danger Indicators
              </h3>
              <ul className="space-y-5">
                {data.red_flags_to_watch?.map((item, idx) => (
                  <li key={idx} className="flex gap-4 text-zinc-800 items-start">
                    <span className="text-orange-500 font-black mt-0.5 text-3xl">!</span>
                    <span className="leading-relaxed font-bold text-xl">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
