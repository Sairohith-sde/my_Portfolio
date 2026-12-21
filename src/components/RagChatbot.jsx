import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, User, RotateCcw, ChevronDown, ExternalLink, ArrowRight, Mic } from 'lucide-react';
import { buildKnowledgeBase, retrieveContext, generateRagResponse } from '../utils/ragEngine';

export default function RagChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'assistant',
      text: `Hi there! I'm **Sai Rohith's RAG AI Assistant**.\n\nI can answer technical questions about his **verified projects** (like **VocalRohith AI**, **Agentflow AI 5-Agent loop**, **GreenOps**, **Sahayak AI**), tech stack, and availability for SDE & AI roles.\n\nWhat would you like to explore?`,
      sources: [
        { title: 'VocalRohith AI', url: 'https://vocalrohithai.vercel.app/' },
        { title: 'Agentflow AI', url: 'https://agentflow-client.vercel.app/' },
        { title: 'GreenOps Code Auditor', url: 'https://greenops-code-auditor-eight.vercel.app/' }
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const knowledgeBase = useRef(buildKnowledgeBase());

  const quickPrompts = [
    '🎙️ How does VocalRohith Voice AI work?',
    'What are his top AI projects?',
    'Explain the 5-Agent loop in Agentflow',
    'How does GreenOps compute Carbon Penalty?',
    'Tell me about Sahayak AI & Ollama fallback',
    'What is his core tech stack?',
    'How do I contact Sai for an interview?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      inputRef.current?.focus();
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    // Retrieve relevant documents using client-side RAG engine
    setTimeout(() => {
      const retrieved = retrieveContext(query, knowledgeBase.current, 3);
      const ragResponse = generateRagResponse(query, retrieved);

      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: ragResponse.text,
        sources: ragResponse.sources,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: 'welcome',
        sender: 'assistant',
        text: `Chat reset. Ask me anything about Sai Rohith's technical work, architectures, or background!`,
        sources: [],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Helper to render inline markdown (bold, italic, links, inline code) safely
  const renderInlineMarkdown = (text) => {
    const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`|\*[^*]+\*)/g;
    const tokens = text.split(tokenRegex);

    return tokens.map((token, idx) => {
      if (!token) return null;
      if (token.startsWith('**') && token.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-cyan-200">
            {renderInlineMarkdown(token.slice(2, -2))}
          </strong>
        );
      }
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const isInternal = linkMatch[2].startsWith('#');
        return (
          <a
            key={idx}
            href={linkMatch[2]}
            target={isInternal ? '_self' : '_blank'}
            rel="noreferrer"
            className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300 font-medium inline-flex items-center gap-0.5"
          >
            <span>{linkMatch[1]}</span>
            {!isInternal && <ExternalLink className="w-3 h-3 inline ml-0.5 opacity-70" />}
          </a>
        );
      }
      if (token.startsWith('`') && token.endsWith('`')) {
        return (
          <code key={idx} className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300 font-mono text-[11px] border border-slate-700">
            {token.slice(1, -1)}
          </code>
        );
      }
      if (token.startsWith('*') && token.endsWith('*')) {
        return (
          <em key={idx} className="italic text-slate-300">
            {token.slice(1, -1)}
          </em>
        );
      }
      return <React.Fragment key={idx}>{token}</React.Fragment>;
    });
  };

  const formatMessageText = (text) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) {
        return <div key={idx} className="h-1.5" />;
      }
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-sm font-bold text-white mt-1 mb-1">
            {renderInlineMarkdown(trimmed.slice(4))}
          </h4>
        );
      }
      if (trimmed.startsWith('- ')) {
        return (
          <div key={idx} className="flex items-start gap-2 mt-1 pl-1">
            <span className="text-cyan-400 mt-[2px] text-[10px]">▸</span>
            <div className="flex-1">{renderInlineMarkdown(trimmed.slice(2))}</div>
          </div>
        );
      }
      return (
        <p key={idx} className={idx > 0 ? 'mt-1.5' : ''}>
          {renderInlineMarkdown(trimmed)}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Chat Launcher Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-cyan-500/40 text-white shadow-2xl shadow-cyan-500/20 hover:border-cyan-400 hover:scale-105 active:scale-95 transition-all duration-300"
            aria-label="Open AI Assistant"
          >
            {/* Ambient Pulse Ping */}
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-500" />
            </span>

            <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
              <Sparkles className="w-5 h-5" />
            </div>

            <div className="text-left hidden sm:block">
              <div className="text-xs font-bold font-mono tracking-wide flex items-center gap-1.5 text-slate-100">
                <span>Ask AI Assistant</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-mono">
                  RAG
                </span>
              </div>
              <div className="text-[11px] text-slate-400">Query Sai's portfolio & projects</div>
            </div>
          </button>
        )}
      </div>

      {/* Expandable Chat Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[440px] h-[580px] max-h-[85vh] flex flex-col rounded-2xl bg-slate-950/95 border border-cyan-500/30 shadow-2xl backdrop-blur-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="px-4 py-3.5 bg-slate-900/90 border-b border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold text-sm shadow-md">
                  <Bot className="w-5 h-5 text-slate-950" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-900" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white font-mono">Sai AI Assistant</h3>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Grounded RAG
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">Verified portfolio data retrieval</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={resetChat}
                title="Reset Conversation"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close Assistant"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Voice Twin Link Banner */}
          <a
            href="https://vocalrohithai.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1.5 bg-gradient-to-r from-purple-950/70 via-slate-900 to-cyan-950/70 border-b border-purple-500/30 flex items-center justify-between text-xs text-purple-300 hover:text-white transition group"
          >
            <span className="flex items-center gap-1.5 text-[11px] font-mono">
              <Mic className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Prefer speaking? Try <strong>VocalRohith Voice AI</strong></span>
            </span>
            <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-cyan-300" />
          </a>

          {/* Quick Prompt Suggestion Pills */}
          <div className="px-3 py-2 bg-slate-900/40 border-b border-slate-800/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-slate-800/80 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 border border-slate-700/60 hover:border-cyan-500/40 text-[11px] transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-tr-sm'
                      : 'bg-slate-900/90 text-slate-200 border border-slate-800 rounded-tl-sm shadow-md'
                  }`}
                >
                  <div className="whitespace-pre-line">{formatMessageText(msg.text)}</div>

                  {/* Grounded Source Citation Badges */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex flex-wrap gap-1.5 items-center">
                      <span className="text-[10px] text-slate-400 font-mono">SOURCES:</span>
                      {msg.sources.map((src, sIdx) => (
                        <a
                          key={sIdx}
                          href={src.url}
                          target={src.url.startsWith('#') ? '_self' : '_blank'}
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors"
                        >
                          <span>{src.title}</span>
                          {!src.url.startsWith('#') && <ExternalLink className="w-2.5 h-2.5" />}
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="mt-1 text-[10px] text-slate-400 text-right opacity-60 font-mono">
                    {msg.timestamp}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <Sparkles className="w-4 h-4 animate-spin" />
                </div>
                <div className="rounded-2xl px-4 py-3 bg-slate-900/90 border border-slate-800 rounded-tl-sm flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                  <span className="text-xs text-slate-400 font-mono ml-2">Retrieving knowledge chunks...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-slate-900/90 border-t border-slate-800/80">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about projects, 5-agent loop, stack, degree..."
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-cyan-500 focus:outline-none rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={!inputQuery.trim() || isTyping}
                className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:hover:bg-cyan-500 text-slate-950 transition-all font-semibold"
                aria-label="Send query"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-500 font-mono px-1">
              <span>Grounded in Sai Rohith's portfolio</span>
              <span>Zero Hallucinations</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}