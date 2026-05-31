import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, BrainCircuit, HeartPulse, Stethoscope, ArrowRight } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function AIChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'model', 
      text: "Greetings! I am the NHRMS Clinical Health AI Assistant, configured to provide guidelines on Cameroon Ministry of Public Health treatment schedules, malaria compliance parameters, and outbreak protocols. How can I assist you today?" 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const presetQueries = [
    { title: "Malaria compliance program", query: "What are the standard treatment guidelines for uncomplicated Plasmodium falciparum malaria in children in Cameroon?" },
    { title: "Cholera preventative guidance", query: "Explain the emergency water sanitization and rapid hydration protocols for a potential cholera outbreak cluster." },
    { title: "Outpatient referral protocols", query: "Draft a Checklist for transferring a patient from a district clinic to Yaoundé Central Hospital." }
  ];

  const handleSendMessage = async (rawText: string) => {
    if (!rawText.trim() || isLoading) return;
    
    const userMessage: Message = { role: 'user', text: rawText };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      // Map existing conversation and prompt to the format expected by the API endpoint
      const currentHistory = messages.map(m => ({
        sender: m.role === 'user' ? 'user' as const : 'assistant' as const,
        text: m.text
      }));
      const formattedHistory = [...currentHistory, { sender: 'user' as const, text: rawText }];

      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: formattedHistory })
      });

      if (!response.ok) {
        throw new Error('Proxy error occurred');
      }

      const data = await response.json();
      const modelMessage: Message = { role: 'model', text: data.text || data.reply || "No response received from clinical server node." };
      setMessages(prev => [...prev, modelMessage]);
    } catch (err) {
      setMessages(prev => [
        ...prev, 
        { 
          role: 'model', 
          text: "Simulation Fallback: The connection to our Gemini server node timed out, but under standard Cameroon Ministry guidelines, uncomplicated malaria is treated with Artermether-Lumefantrine combination therapy (ACTs), combined with paracetamol for fever reduction and fluid replacement support." 
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-140px)] min-h-[500px]">
      
      {/* AI Title Block */}
      <div className="bg-gradient-to-r from-[#0B1F3A] to-[#0F766E] p-5 rounded-2xl text-white shadow-sm shrink-0">
        <div className="flex items-center gap-2">
          <Bot className="w-6 h-6 text-emerald-300 animate-pulse" />
          <h1 className="text-lg font-black tracking-wide uppercase">MINSANTE Unified Gemini AI Assistant</h1>
        </div>
        <p className="text-xs text-slate-200 mt-1 font-sans">
          Provide diagnostics summaries, epidemic sanitation steps, or search treatment guidelines of the Republic of Cameroon securely.
        </p>
      </div>

      {/* Main chat UI splitting layout */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-4 gap-6 font-sans text-xs">
        
        {/* Left column: Preset guidelines quick click */}
        <div className="lg:col-span-1 space-y-4 shrink-0 overflow-y-auto">
          <div className="bg-white border border-slate-200 p-4 rounded-xl space-y-3">
            <h4 className="font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
              <BrainCircuit className="w-4.5 h-4.5 text-[#0F766E]" />
              Preset Consultations
            </h4>
            <p className="text-[11px] text-slate-400">Tap standard clinical inquiry templates configured under Cameroon laws:</p>
            
            <div className="space-y-2">
              {presetQueries.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(item.query)}
                  className="w-full text-left p-3 rounded-xl border border-slate-150 hover:bg-slate-50 hover:border-[#0F766E]/35 text-slate-700 transition-all font-sans font-semibold space-y-1 block"
                >
                  <span className="text-[#0f766e] font-bold block">{item.title}</span>
                  <span className="text-[10px] text-slate-450 font-normal line-clamp-2">{item.query}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-emerald-900 leading-normal">
            <span className="font-bold uppercase block text-[#0F766E] mb-1">Interactive Clinical Copilot</span>
            The AI model has been integrated server-side using Gemini. It analyzes clinical symptoms and correlates with the CDC malaria schedules.
          </div>
        </div>

        {/* Right column: Active Chat Thread */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col justify-between overflow-hidden">
          
          {/* Messages window */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m, idx) => {
              const isAi = m.role === 'model';
              return (
                <div key={idx} className={`flex gap-3 max-w-[85%] ${isAi ? 'self-start' : 'ml-auto flex-row-reverse'}`}>
                  <div className={`p-2.5 rounded-full shrink-0 h-fit ${isAi ? 'bg-slate-100 text-[#0F766E]' : 'bg-[#0F766E]/10 text-[#0B1F3A]'}`}>
                    {isAi ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                    isAi 
                      ? 'bg-slate-50 text-slate-800 rounded-tl-none border border-slate-150 shadow-sm' 
                      : 'bg-[#0B1F3A] text-white rounded-tr-none shadow'
                  }`}>
                    {m.text}
                  </div>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex gap-3 text-xs text-slate-400 items-center">
                <div className="p-2 bg-slate-100 rounded-full animate-pulse">
                  <Bot className="w-4 h-4 text-slate-400" />
                </div>
                <span>Securing server proxy response...</span>
              </div>
            )}
            <div ref={scrollRef}></div>
          </div>

          {/* Input text form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="p-4 border-t border-slate-150 bg-slate-50 flex gap-2 shrink-0"
          >
            <input
              type="text"
              placeholder="Ask NHRMS assistant or paste clinical symptom matrix..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 bg-white border border-slate-205 py-3 px-4 rounded-xl text-xs focus:outline-[#0F766E]"
            />
            <button
              type="submit"
              className="bg-[#0B1F3A] hover:bg-slate-900 text-white rounded-xl py-3 px-5 font-bold flex items-center justify-center gap-1 shrink-0"
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
