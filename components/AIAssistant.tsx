'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Shield, Sparkles, Send, Loader2 } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Welcome to CertiGuard AI. I can help you understand our verification process or guide you through your first analysis.' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;
    
    const userMsg = inputValue.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://127.0.0.1:5000'}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      
      const data = await response.json();
      if (response.ok && data.reply) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: 'I encountered an error processing your request.' }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Could not connect to the assistant server.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPrompt(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-8 right-8 z-[60] flex flex-col items-end gap-4 pointer-events-none">
      
      {/* Mini Prompt Bubble */}
      <AnimatePresence>
        {showPrompt && !isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            className="pointer-events-auto glass py-4 px-6 rounded-2xl shadow-2xl border-brand-200/50 max-w-[240px] relative"
          >
            <button 
              onClick={() => setShowPrompt(false)}
              className="absolute -top-2 -right-2 w-5 h-5 bg-slate-900 text-white rounded-full flex items-center justify-center"
            >
              <X className="w-3 h-3" />
            </button>
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-brand-600 shrink-0 mt-1" />
              <p className="text-xs font-bold text-slate-800 leading-relaxed font-jakarta">
                &quot;Upload a certificate to begin intelligent verification.&quot;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-end gap-6">
        {/* Main Assistant Card */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="pointer-events-auto w-[350px] glass rounded-[2rem] shadow-2xl border-white overflow-hidden flex flex-col"
            >
              <div className="p-6 bg-brand-600 text-white">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 rounded-xl">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold font-jakarta text-sm">CertiGuard Assistant</h4>
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase opacity-80">Online Intelligence</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6 bg-slate-50/50 min-h-[300px] flex flex-col">
                <div className="space-y-4 flex-grow overflow-y-auto max-h-[300px] pr-2">
                   {messages.map((msg, idx) => (
                     <div key={idx} className={`p-4 rounded-2xl border shadow-sm ${
                       msg.role === 'user' 
                         ? 'bg-brand-50 border-brand-100 rounded-tr-sm self-end ml-8' 
                         : 'bg-white border-slate-100 rounded-tl-sm mr-8'
                     }`}>
                        <p className={`text-xs leading-relaxed ${
                          msg.role === 'user' ? 'text-brand-700 font-bold' : 'text-slate-700'
                        }`}>
                          {msg.content}
                        </p>
                     </div>
                   ))}
                   {isLoading && (
                     <div className="p-4 bg-white rounded-2xl rounded-tl-sm border border-slate-100 shadow-sm mr-8 w-16 flex justify-center items-center">
                        <Loader2 className="w-4 h-4 text-brand-500 animate-spin" />
                     </div>
                   )}
                   <div ref={messagesEndRef} />
                </div>

                <div className="mt-4 flex items-center gap-2 shrink-0">
                  <input 
                    type="text" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type your message..." 
                    className="flex-grow bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 transition-all font-medium"
                  />
                  <button 
                    onClick={handleSendMessage}
                    disabled={isLoading || !inputValue.trim()}
                    className="p-3 bg-brand-600 text-white rounded-xl hover:bg-brand-700 disabled:opacity-50 transition-all shadow-lg shadow-brand-500/20 shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle Button */}
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setShowPrompt(false);
          }}
          className="pointer-events-auto p-5 bg-brand-600 text-white rounded-full shadow-2xl shadow-brand-500/40 hover:bg-brand-700 hover:scale-110 active:scale-95 transition-all group"
        >
          {isOpen ? <X className="w-7 h-7" /> : <MessageSquare className="w-7 h-7" />}
          
          {/* Subtle Glow Ring */}
          {!isOpen && (
             <div className="absolute inset-0 rounded-full animate-pulse-slow ring-4 ring-brand-500/30" />
          )}
        </button>
      </div>
    </div>
  );
}
