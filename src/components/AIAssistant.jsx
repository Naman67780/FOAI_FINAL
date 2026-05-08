import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../hooks/useChat';
import { MessageSquare, X, Send, Trash2, Bot, User } from 'lucide-react';

export default function AIAssistant({ context, theme }) {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, input, setInput, loading, send, clear } = useChat();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen, loading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !loading) {
      send(input, context);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className={`mb-4 w-[320px] max-w-[90vw] rounded-2xl shadow-2xl border flex flex-col overflow-hidden animate-slide-up transition-all ${
          theme === 'light' ? 'bg-white border-cream-400' : 'bg-slate-900 border-slate-800'
        }`}>
          {/* Header */}
          <div className={`p-3 border-b flex items-center justify-between transition-all ${
            theme === 'light' ? 'bg-white border-cream-100' : 'bg-slate-900 border-slate-800'
          }`}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-coral-500 flex items-center justify-center text-white">
                <Bot className="w-4 h-4" />
              </div>
              <h3 className={`text-xs font-black uppercase tracking-tight ${theme === 'light' ? 'text-navy-900' : 'text-white'}`}>AI Assistant</h3>
            </div>
            <button 
              onClick={clear}
              className={`px-2 py-1 text-[9px] font-bold uppercase tracking-widest hover:text-coral-500 transition-colors flex items-center gap-1 ${
                theme === 'light' ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              <Trash2 className="w-2.5 h-2.5" />
              Clear
            </button>
          </div>

          {/* Messages Area */}
          <div className={`flex-1 h-[350px] overflow-y-auto p-4 space-y-4 custom-scrollbar transition-all ${
            theme === 'light' ? 'bg-cream-50/20' : 'bg-slate-950/20'
          }`}>
            {messages.map((msg, i) => (
              <div 
                key={i} 
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed transition-all ${
                    msg.role === 'user' 
                      ? (theme === 'light' ? 'bg-orange-100 text-orange-900 rounded-tr-none' : 'bg-orange-900/30 text-orange-200 rounded-tr-none border border-orange-900/50')
                      : (theme === 'light' ? 'bg-blue-100 text-blue-900 rounded-tl-none' : 'bg-blue-900/30 text-blue-200 rounded-tl-none border border-blue-900/50')
                  }`}
                >
                  {msg.text}
                </div>
                {msg.timestamp && (
                  <span className="text-[9px] text-slate-500 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex items-start">
                <div className={`p-3 rounded-2xl rounded-tl-none text-xs flex gap-1 ${
                  theme === 'light' ? 'bg-blue-100 text-blue-900' : 'bg-blue-900/30 text-blue-200 border border-blue-900/50'
                }`}>
                  <span className="w-1 h-1 bg-blue-400 rounded-full animate-bounce" />
                  <span className="w-1 h-1 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1 h-1 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSubmit} className={`p-4 border-t transition-all ${
            theme === 'light' ? 'bg-white border-cream-100' : 'bg-slate-900 border-slate-800'
          }`}>
            <div className={`flex items-center gap-2 border rounded-xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-coral-500/20 transition-all ${
              theme === 'light' ? 'bg-cream-50 border-cream-400' : 'bg-slate-950 border-slate-800'
            }`}>
              <input 
                type="text"
                placeholder="Ask from dashboard data only"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className={`flex-1 bg-transparent border-none outline-none text-xs placeholder:text-slate-500 ${
                  theme === 'light' ? 'text-navy-900' : 'text-cream-100'
                }`}
              />
              <button 
                type="submit"
                disabled={!input.trim() || loading}
                className="text-coral-500 disabled:text-slate-600 hover:scale-110 transition-transform"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all active:scale-90 ${
          isOpen ? 'bg-coral-500 text-white rotate-90' : 'bg-coral-500 text-white hover:bg-coral-600'
        }`}
      >
        {isOpen ? <X className="w-7 h-7" /> : <MessageSquare className="w-7 h-7" />}
      </button>
    </div>
  );
}
