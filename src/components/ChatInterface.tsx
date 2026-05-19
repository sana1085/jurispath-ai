import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, AlertTriangle, ShieldCheck, Download, ExternalLink } from 'lucide-react';
import Markdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.ok) throw new Error('Failed to get legal guidance');

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.content }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'An unexpected error occurred. Please try again or consult a legal professional.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 relative overflow-hidden">
      {/* Disclaimer Bar */}
      <div className="bg-white border-b border-slate-200 p-4 z-10 shadow-sm">
        <div className="bg-red-50 border-l-4 border-red-500 p-3 rounded-r text-[13px] leading-relaxed text-red-900 shadow-sm">
          <strong>Disclaimer:</strong> <em>JurisPath AI provides procedural navigation information based on Pakistani law. This is not formal legal advice and does not create an attorney-client relationship. For representation, consult a licensed advocate.</em>
        </div>
      </div>

      {messages.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none opacity-[0.05]">
           <ScaleIconLarge />
        </div>
      )}

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 scroll-smooth scrollbar-hide"
      >
        {messages.length === 0 && (
          <div className="max-w-2xl mx-auto space-y-8 pt-12">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4 text-slate-800 tracking-tight">How can we assist you?</h2>
              <p className="text-slate-500">Select a category or describe your legal issue to begin the navigation journey.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <QuickCaseCard 
                title="Tenancy Dispute" 
                description="Late rent, eviction notices, or repair maintenance issues."
                onClick={() => setInput("I have a dispute with my landlord regarding rent increase in Karachi.")}
              />
              <QuickCaseCard 
                title="Family Matters" 
                description="Guidance on nikah-nama, child custody, or divorce procedures."
                onClick={() => setInput("What is the procedure for obtaining a Khula in Lahore?")}
              />
            </div>
            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center gap-3 text-emerald-800 text-xs font-medium">
              <ShieldCheck size={18} className="text-emerald-500" />
              <span>PECA (2016) Compliant: Your data is processed securely. Do not share CNIC details.</span>
            </div>
          </div>
        )}
        
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[90%] md:max-w-3xl flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-7 h-7 rounded flex items-center justify-center flex-shrink-0 mt-1 shadow-sm ${
                  message.role === 'user' ? 'bg-slate-800' : 'bg-emerald-600'
                }`}>
                  {message.role === 'user' ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
                </div>
                
                <div className={`p-5 rounded-xl border shadow-sm ${
                  message.role === 'user' 
                    ? 'bg-slate-100 border-slate-200 text-slate-900 rounded-tr-none' 
                    : 'bg-white border-slate-200 text-slate-800 rounded-tl-none'
                }`}>
                  {message.role === 'assistant' ? (
                    <div className="markdown-body">
                      <Markdown>{message.content}</Markdown>
                    </div>
                  ) : (
                    <p className="text-[13px] font-medium leading-relaxed">{message.content}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex gap-3 items-center ml-10">
              <div className="flex gap-1.5 p-3 bg-white border border-slate-200 rounded-lg shadow-sm">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer / Input Area */}
      <footer className="bg-white border-t border-slate-200 px-6 py-4 flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-3">
          <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1.5 rounded-full text-[11px] font-bold transition-colors uppercase tracking-tight">Export PDF</button>
          <span className="text-slate-200 text-lg">|</span>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-1 relative">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about notice periods, filing fees, or specific statutes..."
            className="w-full bg-slate-100 border border-slate-200 rounded-full px-5 py-2.5 text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium"
            disabled={isLoading}
          />
          <button 
            type="submit"
            className={`absolute right-1.5 top-1.5 p-1.5 rounded-full transition-all ${
              input.trim() ? 'bg-emerald-600 text-white shadow-md' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
            disabled={!input.trim() || isLoading}
          >
            <Send size={14} />
          </button>
        </form>

        <div className="hidden lg:flex items-center gap-2 text-[11px] text-slate-400 font-bold uppercase tracking-tight">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          Operational
        </div>
      </footer>
    </div>
  );
};

const QuickCaseCard: React.FC<{ title: string; description: string; onClick: () => void }> = ({ title, description, onClick }) => (
  <button 
    onClick={onClick}
    className="bg-white border border-slate-200 p-4 rounded-lg text-left hover:border-emerald-500 hover:shadow-md transition-all group shadow-sm"
  >
    <div className="flex justify-between items-center mb-2">
      <h4 className="text-[13px] font-bold text-slate-800 group-hover:text-emerald-600 transition-colors uppercase tracking-tight">{title}</h4>
      <ExternalLink size={12} className="text-slate-300 group-hover:text-emerald-500 transition-colors" />
    </div>
    <p className="text-[11px] text-slate-500 leading-relaxed">{description}</p>
  </button>
);

const ScaleIconLarge = () => (
  <svg width="400" height="400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
    <path d="M7 21h10" />
    <path d="M12 3v18" />
    <path d="M3 7h18" />
  </svg>
);

export default ChatInterface;
