import { useState, useEffect, useCallback } from 'react';
import { sendToAI } from '../services/aiService';
import toast from 'react-hot-toast';

const CHAT_STORAGE_KEY = 'iss_chat_history';
const INITIAL_MSG = {
  role: 'assistant',
  text: "Hello. How can I help you with the ISS or News data?",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
};

export function useChat() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(CHAT_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [INITIAL_MSG];
  });
  
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
  }, [messages]);

  const send = useCallback(async (text, dashboardContext) => {
    const trimmed = (text || input).trim();
    if (!trimmed) return;

    const userMsg = { 
      role: 'user', 
      text: trimmed, 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await sendToAI(trimmed, dashboardContext);
      const aiMsg = { 
        role: 'assistant', 
        text: reply, 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      toast.error('AI assistant unavailable.');
    } finally {
      setLoading(false);
    }
  }, [input]);

  const clear = () => {
    setMessages([INITIAL_MSG]);
    localStorage.removeItem(CHAT_STORAGE_KEY);
  };

  return { messages, input, setInput, loading, send, clear };
}
