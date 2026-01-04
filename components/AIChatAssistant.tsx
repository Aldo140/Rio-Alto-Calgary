
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2, Utensils } from 'lucide-react';
import { getAssistantResponse } from '../services/geminiService';
import { Message } from '../types';

const AIChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '¡Hola! Welcome to Rio Alto. I am Héctor’s kitchen assistant. Are you hungry for some authentic Mexican food today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const result = await getAssistantResponse(userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: result.text }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[150]">
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`p-3.5 md:p-4 rounded-full shadow-2xl transition-all duration-500 flex items-center justify-center ${
          isOpen ? 'bg-red-800 text-white rotate-90' : 'bg-slate-900 text-white hover:scale-110 active:scale-90'
        }`}
      >
        {isOpen ? <X size={24} className="md:w-7 md:h-7" /> : <Utensils size={24} className="md:w-7 md:h-7" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-4 md:absolute md:inset-auto md:bottom-20 md:right-0 md:w-[380px] md:h-[550px] bg-white rounded-2xl md:rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-100 flex flex-col overflow-hidden animate-fade-up">
          {/* Header */}
          <div className="bg-red-800 p-5 md:p-6 text-white shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full shrink-0">
                <Utensils size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg md:text-xl font-serif leading-none truncate">Kitchen Chat</h3>
                <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/60 mt-1.5 md:mt-2">Hector's Assistant</p>
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="ml-auto p-1 hover:bg-white/10 rounded-full md:hidden"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-4 bg-slate-50/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] md:max-w-[85%] px-4 py-2.5 md:px-5 md:py-3 rounded-xl md:rounded-2xl text-xs md:text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-red-800 text-white rounded-tr-none' 
                    : 'bg-white text-slate-800 rounded-tl-none shadow-sm border border-slate-100'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-2.5 md:px-5 md:py-3 rounded-xl md:rounded-2xl rounded-tl-none flex items-center gap-2 border border-slate-100 shadow-sm">
                  <Loader2 className="w-3 h-3 md:w-4 md:h-4 animate-spin text-red-800" />
                  <span className="text-[10px] md:text-xs text-slate-400">Hector is thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 md:p-4 bg-white border-t border-slate-100 flex gap-2 shrink-0">
            <input 
              type="text" 
              className="flex-1 px-4 py-2.5 md:px-5 md:py-3 bg-slate-50 rounded-full text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-red-800/20"
              placeholder="Ask about Birria Tacos..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="p-2.5 md:p-3 bg-red-800 text-white rounded-full disabled:opacity-50 transition-all hover:scale-105 active:scale-95 shrink-0"
            >
              {/* Fix: Removed invalid md:size prop and replaced with responsive Tailwind classes */}
              <Send className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fade-up 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default AIChatAssistant;
