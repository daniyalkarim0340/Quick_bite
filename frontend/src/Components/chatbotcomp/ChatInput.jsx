import React from "react";
import { Send } from "lucide-react";

export default function ChatInput({ input, setInput, onSubmit, isLoading }) {
  return (
    <div className="p-4 bg-white border-t border-slate-100">
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-full p-1.5 pr-2 focus-within:ring-2 focus-within:ring-orange-500/10 focus-within:border-orange-500 transition-all shadow-inner"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for a dish, deal, or order ID..."
          disabled={isLoading}
          className="flex-1 px-4 py-2 text-[14px] bg-transparent focus:outline-none disabled:opacity-50 text-slate-800 placeholder:text-slate-400 font-medium"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="p-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-all disabled:opacity-30 disabled:scale-100 hover:scale-105 active:scale-95 shadow-md flex items-center justify-center"
        >
          <Send size={16} className="ml-0.5" />
        </button>
      </form>
    </div>
  );
}