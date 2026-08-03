import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Flame, Sparkles, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Aichatbot from "../api/ai.chatbot";
import chatinglogo from "../assets/aichatbotui/logo.png";
import ChatHeader from "../Components/chatbotcomp/ChatHeader";
import ChatBody from "../Components/chatbotcomp/ChatBody";
import ChatInput from "../Components/chatbotcomp/ChatInput";



export default function FoodBotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Welcome to **Karakoram Khaana**! I'm your food concierge — ask for dishes, deals, or paste a tracking ID like **ORD-1739123456789** to check your order.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const suggestions = [
    {
      label: "Today's Deals",
      icon: <Flame size={13} className="text-orange-500" />,
      prompt: "What deals and offers do you have active right now?",
    },
    {
      label: "Best-Rated Food",
      icon: <Sparkles size={13} className="text-amber-500" />,
      prompt: "What are your top-rated and most popular dishes?",
    },
    {
      label: "Track My Order",
      icon: <MapPin size={13} className="text-blue-500" />,
      prompt: "I want to track my order. What tracking ID do you need?",
    },
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const executeMessageSend = async (userPrompt) => {
    if (!userPrompt.trim() || isLoading) return;

    const userMessage = { role: "user", content: userPrompt };
    const updatedHistory = [...messages, userMessage];

    setMessages(updatedHistory);
    setInput("");
    setIsLoading(true);

    try {
      const data = await Aichatbot.sendMessage(updatedHistory);
      setMessages((prev) => [...prev, { role: "assistant", content: data.response }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "⚠️ *Oops! My kitchen gears got stuck. Please try sending that again!*",
        },
      ]);
      console.error("Chat error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    executeMessageSend(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute bottom-20 right-0 w-[calc(100vw-3rem)] sm:w-[390px] h-[620px] max-h-[85vh] bg-white rounded-[28px] shadow-[0_24px_60px_-15px_rgba(249,115,22,0.18)] border border-slate-100 flex flex-col overflow-hidden"
          >
            {/* Component 1: Header */}
            <ChatHeader logo={chatinglogo} onClose={() => setIsOpen(false)} />

            {/* Component 2: Chat Area & Suggestions */}
            <ChatBody
              messages={messages}
              isLoading={isLoading}
              suggestions={suggestions}
              onSelectSuggestion={executeMessageSend}
              logo={chatinglogo}
              messagesEndRef={messagesEndRef}
            />

            {/* Component 3: Input Form */}
            <ChatInput
              input={input}
              setInput={setInput}
              onSubmit={handleSend}
              isLoading={isLoading}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-3 bg-gradient-to-tr from-slate-900 via-slate-950 to-orange-950 text-white px-6 py-4 rounded-full shadow-lg border border-white/5 hover:scale-105 transition-all"
        >
          <MessageSquare size={22} />
          <span className="font-semibold text-[14px]">Ask FoodBot</span>
        </button>
      )}
    </div>
  );
}