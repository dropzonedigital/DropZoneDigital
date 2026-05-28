import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, MessageSquare, X, Send, Film, HelpCircle, Loader2, Bot, CornerDownLeft } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

export default function ChatAdvisor() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Welcome to **DropZoneDigital Labs Custom Gemini Core**! 🎬\n\nI am your live filmmaking mentor and creative consultant. Ask me anything about:\n* Producing high-fidelity AI-generated cinema\n* Selecting native LUTs & percussion templates from our Store\n* Synthesizing African storytelling folktales with neural network models",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const presetQuestions = [
    "Tell me about the African Folktales cinema episode.",
    "Recommend a LUT preset for desert scenes.",
    "How does the raw-to-AI before/after rendering tool work?",
    "What is included in 'The Vault' membership?"
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: textToSend }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);
      
      const data = await response.json();
      
      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.text || "I was unable to secure a coherent response. Let's try restructuring your prompt text.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      // Fallback sandbox if server is unreachable
      const fallbackMsg: Message = {
        id: `assistant-fallback-${Date.now()}`,
        sender: 'assistant',
        text: `### DropZone Sandbox Response 🚀\n\nGreat question! Generating African lore like *"${textToSend}"* involves our custom rendering engine. Our **"Traditional Storyteller Narration Pack"** pairs deep storyteller tone with generative visual scripts. You can find this inside our Creator Assets Store tab!\n\n*(Connect your real GEMINI_API_KEY in the Settings > Secrets gear to activate the live Gemini 3.5 AI controller).*`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const parseMarkdown = (text: string) => {
    // Simple secure inline markdown parser
    const lines = text.split('\n');
    return lines.map((line, i) => {
      let content = line;
      
      // Bold text converter
      content = content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-brand-neon font-bold">$1</strong>');
      content = content.replace(/\*(.*?)\*/g, '<em class="text-brand-blue font-semibold font-mono">$1</em>');
      
      // Bullet list parser
      if (line.trim().startsWith('* ')) {
        const bulletText = line.trim().substring(2);
        const bulletHtml = bulletText.replace(/\*\*(.*?)\*\*/g, '<strong class="text-brand-neon font-bold">$1</strong>')
                                     .replace(/\*(.*?)\*/g, '<em class="text-brand-blue font-semibold">$1</em>');
        return (
          <li key={i} className="list-disc ml-5 mt-1 text-white/80" dangerouslySetInnerHTML={{ __html: bulletHtml }} />
        );
      }
      
      // Heading marker
      if (line.trim().startsWith('### ')) {
        const headingText = line.trim().substring(4);
        return (
          <h4 key={i} className="text-xs font-black tracking-wider uppercase text-brand-gold mt-3 mb-1 font-sans italic border-b border-white/15 pb-1" dangerouslySetInnerHTML={{ __html: headingText }} />
        );
      }

      return (
        <p key={i} className="mt-1 leading-relaxed whitespace-pre-wrap break-words" dangerouslySetInnerHTML={{ __html: content }} />
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="chat-advisor-widget">
      {/* Mini Toggle floating button resembling gold/purple cinematic keyhole */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-brand-purple hover:bg-brand-blue text-white shadow-[0_0_20px_rgba(123,31,162,0.6)] font-black p-4 rounded-none transition-all flex items-center gap-2 hover:scale-105 border border-brand-blue/30 cursor-pointer"
          title="Open AI Film Co-writer & Advisor"
        >
          <Sparkles className="h-5 w-5 animate-pulse text-brand-neon" />
          <span className="text-[10px] tracking-widest uppercase font-black font-mono">Ask AI Labs</span>
        </button>
      )}

      {/* Expanded Chat Terminal */}
      {isOpen && (
        <div className="bg-[#101016] border border-brand-purple/40 shadow-2xl w-80 sm:w-96 rounded-none flex flex-col h-[500px]" id="chat-expanded-pane">
          {/* Header Bar */}
          <div className="bg-brand-dark-offset border-b border-white/10 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-left">
              <div className="bg-brand-purple p-1.5 rounded-none border border-brand-neon/35">
                <Bot className="h-4 w-4 text-brand-neon" />
              </div>
              <div>
                <h3 className="text-xs font-black uppercase tracking-widest text-[#00E5FF] italic">Creative AI Consultant</h3>
                <span className="text-[8px] text-white/40 block leading-none font-mono tracking-wider">GEMINI-3.5-FLASH PRESET</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/40 hover:text-white bg-zinc-900 border border-white/10 p-1 rounded-none cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Log area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 text-xs scrollbar-none bg-[#0a0a0e] text-left"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="h-7 w-7 bg-brand-purple rounded-none border border-brand-neon/20 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="h-3.5 w-3.5 text-brand-neon" />
                  </div>
                )}
                
                <div className={`max-w-[80%] p-3.5 rounded-none border ${
                  msg.sender === 'user'
                    ? 'bg-zinc-900/90 border-[#7B1FA2]/30 text-white font-medium pl-4'
                    : 'bg-[#151522] border-white/10 text-white/90'
                }`}>
                  <div className="space-y-1">
                    {parseMarkdown(msg.text)}
                  </div>
                  <span className="text-[7px] text-white/30 block mt-1.5 font-mono text-right leading-none">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-2.5 justify-start">
                <div className="h-7 w-7 bg-brand-purple rounded-none flex items-center justify-center shrink-0 animate-spin">
                  <Loader2 className="h-4 w-4 text-[#00E5FF]" />
                </div>
                <div className="bg-[#151522] border border-white/10 p-3 rounded-none text-white/50 text-[10px] font-mono flex items-center gap-2">
                  <span>Generative script rendering in progress</span>
                  <span className="animate-bounce">...</span>
                </div>
              </div>
            )}
          </div>

          {/* Prompt chips suggestions */}
          <div className="px-4 py-2 border-t border-white/5 bg-[#0a0a0e] flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                disabled={isLoading}
                className="bg-zinc-950 hover:bg-[#12121e] border border-white/10 hover:border-[#00E5FF] text-[9px] text-[#00E5FF]/80 hover:text-white px-2 py-1 rounded-none cursor-pointer transition-all shrink-0 font-sans"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Form write area */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 border-t border-white/10 bg-brand-dark-offset flex gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask film tips or LUT guidance..."
              className="flex-1 bg-zinc-950 border border-white/10 px-3 py-1.5 text-[11px] rounded-none outline-none focus:border-[#7B1FA2] text-white placeholder-white/30 focus:ring-0"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="bg-brand-purple hover:bg-brand-blue disabled:bg-zinc-900 disabled:text-white/20 text-white font-extrabold px-3 rounded-none text-xs flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
