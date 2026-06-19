import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Bot } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";

type Message = {
  id: number;
  text: string;
  sender: "bot" | "user";
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hi there! Welcome to JDS Displays. How can I help you regarding your digital signage needs today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userText = input;
    const userMsg: Message = { id: Date.now(), text: userText, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Map current messages to the format expected by the API
      const apiMessages = [...messages, userMsg].map(m => ({
        role: m.sender,
        content: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages })
      });

      if (!res.ok) throw new Error("API response not ok");

      const data = await res.json();
      
      const botMsg: Message = { 
        id: Date.now() + 1, 
        text: data.text, 
        sender: "bot" 
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      const errorMsg: Message = { 
        id: Date.now() + 1, 
        text: "Sorry, I'm having trouble connecting right now. Please try again later.", 
        sender: "bot" 
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 cursor-pointer"
          >
            <div className="bg-blue-600 p-4 rounded-2xl flex items-center gap-3 relative overflow-hidden shadow-xl shadow-blue-600/20 hover:scale-105 transition-transform">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="pr-2">
                <div className="text-[10px] text-white/70 uppercase font-bold tracking-tighter leading-none mb-1">Online Now</div>
                <div className="text-sm font-bold text-white leading-none">Chat with SignBot</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 w-80 sm:w-96 h-[500px] bg-zinc-900 border border-zinc-800 rounded shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-blue-600 p-4 flex justify-between items-center text-white border-b border-blue-700">
              <div className="flex items-center gap-2 font-bold text-sm tracking-wide">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                SignBot Assistant
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-black/20 p-1 rounded text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0a0a0b]/50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] px-4 py-3 text-xs leading-relaxed whitespace-pre-wrap ${msg.sender === "user" ? "bg-blue-600 text-white rounded rounded-tr-none" : "bg-zinc-800 text-zinc-200 rounded rounded-tl-none border border-zinc-700"}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className={"max-w-[80%] px-4 py-3 text-xs leading-relaxed bg-zinc-800 text-zinc-400 rounded rounded-tl-none border border-zinc-700 flex gap-1 items-center"}>
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-4 border-t border-zinc-800 bg-zinc-900 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isTyping}
                placeholder={isTyping ? "SignBot is typing..." : "Type your message..."}
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
               />
              <button 
                type="submit"
                disabled={isTyping || !input.trim()}
                className="w-9 h-9 bg-blue-600 rounded flex items-center justify-center text-white hover:bg-blue-500 transition-colors flex-shrink-0 disabled:opacity-50 disabled:hover:bg-blue-600"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
