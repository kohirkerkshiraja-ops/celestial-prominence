import { Upload, Camera } from "lucide-react";
import { useState, useRef } from "react";

interface ChaosUploaderProps {
  onSubmit: (formData: FormData) => void;
  disabled: boolean;
}

export function ChaosUploader({ onSubmit, disabled }: ChaosUploaderProps) {
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && files.length === 0) return;

    const formData = new FormData();
    if (text.trim()) formData.append("textInput", text.trim());
    files.forEach(f => formData.append("files", f));
    onSubmit(formData);
  };

  const addFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="flex flex-col gap-3">
        <h2 className="text-4xl font-black text-zinc-900 tracking-tighter uppercase drop-shadow-sm">Chaos Ingress</h2>
        <p className="text-zinc-500 font-bold text-lg tracking-wide uppercase text-xs tracking-[0.2em]">Input massive unstructured reality into the node.</p>
      </div>

      <div className="relative group bg-white/80 backdrop-blur-2xl shadow-2xl border-2 border-zinc-200 focus-within:border-zinc-900 focus-within:shadow-[0_20px_50px_rgba(24,24,27,0.15)] transition-all duration-500 rounded-sm overflow-hidden hover:shadow-[0_15px_40px_rgba(24,24,27,0.08)]">
        <textarea
          disabled={disabled}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="[ DESCRIBE INCIDENT / PASTE LOGS ]"
          className="w-full min-h-[300px] p-10 text-3xl font-bold text-zinc-900 placeholder:text-zinc-300 placeholder:font-black placeholder:uppercase bg-transparent outline-none resize-none disabled:opacity-50 tracking-tight leading-snug"
        />
        <div className="absolute bottom-6 left-8 right-8 flex justify-between items-center bg-transparent mt-4 border-t-2 border-zinc-100 pt-6">
          <div className="flex gap-4 items-center flex-wrap">
            <button
              type="button"
              disabled={disabled}
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-4 bg-zinc-100 hover:bg-zinc-200 hover:shadow-md text-zinc-900 font-bold tracking-[0.2em] uppercase rounded-sm transition-all duration-300 flex items-center gap-3 text-xs border border-zinc-200 active:scale-95"
            >
              <Camera className="w-5 h-5" />
              Embed Media
            </button>
            <input 
              type="file" multiple className="hidden" 
              ref={fileInputRef} accept="image/*,video/*,audio/*" onChange={addFiles}
            />
            {files.length > 0 && (
              <span className="text-xs text-white font-black bg-zinc-900 px-5 py-3 rounded-sm tracking-[0.2em] uppercase shadow-lg animate-in zoom-in duration-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                {files.length} FILE{files.length > 1 ? 'S' : ''} SECURED
              </span>
            )}
          </div>
          <p className="text-xs text-red-600 font-black tracking-[0.3em] uppercase opacity-80 flex items-center gap-2 bg-red-50 px-4 py-2 rounded-sm border border-red-100">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-ping"></span>
            Zero-Persistence
          </p>
        </div>
      </div>
      
      <button
        type="submit"
        disabled={disabled || (!text.trim() && files.length === 0)}
        className="w-full sm:w-auto self-end bg-zinc-900 hover:bg-black text-white px-14 py-7 font-black rounded-sm disabled:opacity-40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(24,24,27,0.3)] shadow-xl active:scale-95 flex items-center justify-center gap-5 text-xl tracking-[0.2em] uppercase group"
      >
        <Upload className="w-6 h-6 group-hover:-translate-y-1.5 group-hover:text-red-400 transition-all duration-300" />
        Analyze Payload
      </button>
    </form>
  );
}
