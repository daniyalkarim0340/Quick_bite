import React from "react";
import { motion } from "framer-motion";

export default function ChatBody({ messages, isLoading, suggestions, onSelectSuggestion, logo, messagesEndRef }) {
  // Simple inline Markdown parser
  const renderFormattedText = (text) => {
    return text.split("\n").map((line, idx) => {
      let formatted = line
        .replace(/\*\*(.*?)\*\*/g, "<strong class='font-semibold text-gray-900'>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em class='text-gray-600 italic'>$1</em>");

      if (line.trim().startsWith("*")) {
        return (
          <li
            key={idx}
            className="ml-5 list-disc mb-1.5 text-[14px] text-slate-700 marker:text-orange-500"
            dangerouslySetInnerHTML={{ __html: formatted.replace(/^\*\s*/, "") }}
          />
        );
      }
      return (
        <p key={idx} className="mb-2 text-[14px] text-slate-700 last:mb-0" dangerouslySetInnerHTML={{ __html: formatted }} />
      );
    });
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-gradient-to-b from-slate-50/70 to-white">
      {/* Scrollable Messages Area */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4">
        {messages.map((msg, index) => {
          const isUser = msg.role === "user";
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2.5 items-end ${isUser ? "justify-end" : "justify-start"}`}
            >
              {!isUser && (
                <img src={logo} alt="Bot" className="h-8 w-8 rounded-full border border-orange-100 object-cover mb-1" />
              )}
              <div
                className={`max-w-[78%] px-4 py-3 ${
                  isUser
                    ? "bg-gradient-to-tr from-orange-500 to-amber-500 text-white rounded-3xl rounded-tr-none text-[14px]"
                    : "bg-white border border-slate-100 rounded-3xl rounded-tl-none shadow-sm"
                }`}
              >
                {isUser ? <p>{msg.content}</p> : renderFormattedText(msg.content)}
              </div>
            </motion.div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex gap-2.5 items-end justify-start">
            <img src={logo} alt="Bot" className="h-8 w-8 rounded-full border border-orange-100 object-cover mb-1" />
            <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-2" />
      </div>

      {/* Starter Suggestions (Shown on first load) */}
      {messages.length === 1 && !isLoading && (
        <div className="px-4 pb-2 pt-2 bg-white flex flex-wrap gap-1.5 justify-center border-t border-slate-50">
          {suggestions.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onSelectSuggestion(item.prompt)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200/80 bg-slate-50 text-[12px] font-semibold text-slate-700 hover:bg-orange-50 hover:border-orange-200 transition-colors"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}