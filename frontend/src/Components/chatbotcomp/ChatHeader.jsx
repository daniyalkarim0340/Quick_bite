import React from "react";
import { X, Sparkles } from "lucide-react";

export default function ChatHeader({ logo, onClose }) {
  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-orange-950 p-4 text-white flex justify-between items-center shadow-lg overflow-hidden border-b border-white/5">
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-orange-500/20 rounded-full blur-3xl" />
      
      <div className="flex items-center gap-3 relative z-10">
        <div className="relative bg-white/95 rounded-full p-0.5 border border-white/20 flex items-center justify-center">
          <img src={logo} alt="Logo" className="h-9 w-9 rounded-full object-cover" />
          <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border border-white" />
          </span>
        </div>

        <div className="flex flex-col">
          <h3 className="font-bold text-[15px] tracking-wide flex items-center gap-1.5 text-orange-50">
            FoodBot AI
            <Sparkles size={13} className="text-amber-400 fill-amber-400 animate-pulse" />
          </h3>
          <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
            Online Concierge
          </p>
        </div>
      </div>

      <button onClick={onClose} className="relative z-10 text-slate-300 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-all">
        <X size={18} />
      </button>
    </div>
  );
}