"use client";

import { useState } from "react";
import { MinimalHeader } from "@/components/MinimalHeader";
import { EmergencyConsent } from "@/components/EmergencyConsent";
import { ChaosUploader } from "@/components/ChaosUploader";
import { ProcessingState } from "@/components/ProcessingState";
import { ActionCard } from "@/components/ActionCard";
import { VerificationBadge } from "@/components/VerificationBadge";
import { processEmergency, verifyEmergency, ActionPacket } from "@/app/actions/aether";
import { AlertCircle, RotateCcw } from "lucide-react";

export default function Home() {
  const [hasConsented, setHasConsented] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationMismatch, setVerificationMismatch] = useState(false);
  const [actionData, setActionData] = useState<ActionPacket | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConsent = () => setHasConsented(true);

  const handleSubmit = async (formData: FormData) => {
    setIsProcessing(true);
    setVerificationMismatch(false);
    setError(null);
    setActionData(null);

    const result = await processEmergency(formData);
    
    if (result.success && result.data) {
      setActionData(result.data as ActionPacket);
      setIsProcessing(false);
      
      // Safety Verification Loop for Critical instances
      if (result.data.severity === "CRITICAL" || result.data.severity === "HIGH") {
        setIsVerifying(true);
        const verifyResult = await verifyEmergency(formData);
        
        if (verifyResult.success && verifyResult.verifiedData) {
          const fundamentalMismatch = result.data.crisis_type !== verifyResult.verifiedData.crisis_type;
          const severityDowngrade = 
            (result.data.severity === "CRITICAL" || result.data.severity === "HIGH") && 
            (verifyResult.verifiedData.severity === "LOW" || verifyResult.verifiedData.severity === "MODERATE");

          if (fundamentalMismatch || severityDowngrade) {
            setVerificationMismatch(true);
          }
        } else {
          setVerificationMismatch(true);
        }
        setIsVerifying(false);
      }
    } else {
      setError(result.error || "An unknown error occurred.");
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setActionData(null);
    setError(null);
    setVerificationMismatch(false);
    setIsVerifying(false);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <MinimalHeader />
      
      <div className="flex-1 flex flex-col pt-16 pb-32 px-4 sm:px-8 lg:px-12 max-w-[1400px] mx-auto w-full">
        {!hasConsented ? (
          <EmergencyConsent onConsent={handleConsent} />
        ) : (
          <div className="w-full flex flex-col gap-12 mt-8">
            {!actionData && !isProcessing && (
              <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both">
                <ChaosUploader onSubmit={handleSubmit} disabled={isProcessing} />
              </div>
            )}
            
            {isProcessing && <ProcessingState />}

            {error && (
              <div className="mx-auto w-full max-w-2xl bg-red-50 border border-red-200 text-red-900 p-6 rounded-sm flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4">
                <AlertCircle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-lg mb-1">Processing Error</h3>
                  <p className="text-red-700 leading-relaxed font-medium">{error}</p>
                  <button 
                    onClick={() => setError(null)}
                    className="mt-6 text-sm font-bold uppercase tracking-widest text-red-600 hover:text-red-800 flex items-center gap-2 group"
                  >
                    <RotateCcw className="w-4 h-4 group-hover:-rotate-90 transition-transform" /> Try Again
                  </button>
                </div>
              </div>
            )}

            {actionData && !isProcessing && (
              <div className="w-full">
                <ActionCard 
                  data={actionData} 
                  verificationMismatch={verificationMismatch} 
                  isVerifying={isVerifying} 
                />
                <VerificationBadge disclaimer={actionData.disclaimer} />
                
                <div className="mt-20 text-center animate-in fade-in duration-1000 delay-500 fill-mode-both">
                  <button 
                    onClick={handleReset}
                    className="inline-flex items-center gap-3 text-zinc-400 hover:text-black font-bold uppercase tracking-[0.2em] text-sm transition-colors group"
                  >
                    <RotateCcw className="w-4 h-4 group-hover:-rotate-180 transition-transform duration-500" /> 
                    Reset Triage Node
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
