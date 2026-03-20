"use client";

import { motion } from "framer-motion";

export function ProcessingState() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-12 animate-in fade-in duration-500">
      <div className="relative w-40 h-40 flex items-center justify-center group">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute inset-0 border-4 border-t-zinc-900 border-zinc-200 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-6 bg-red-100/50 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.8, 1], opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut", delay: 0.1 }}
          className="absolute inset-12 bg-red-600 rounded-full shadow-[0_0_40px_rgba(220,38,38,0.8)]"
        />
      </div>
      <div className="text-center">
        <h3 className="text-4xl font-black text-zinc-900 mb-4 tracking-tighter uppercase drop-shadow-sm">Synthesizing Actions</h3>
        <p className="text-sm bg-zinc-900 text-white inline-block px-4 py-2 rounded-sm font-black tracking-[0.4em] uppercase shadow-lg">Model: gemini-2.5-flash</p>
      </div>
    </div>
  );
}
