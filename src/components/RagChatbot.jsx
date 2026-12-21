import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowUp,
  ArrowRight,
  Sparkles,
  RotateCcw,
  ExternalLink,
  Mic,
} from 'lucide-react';
import { buildKnowledgeBase, retrieveContext, generateRagResponse } from '../utils/ragEngine';

const STARTER_PROMPTS = [
  'What Agentic Solutions can you build?',
  'How does VocalRohith Voice AI work?',
  'Explain the 5-Agent loop in Agentflow',
  'How do I start a project with Sai?',
];

export default function RagChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const knowledgeBase = useRef(buildKnowledgeBase());

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    const query = (textToSend ?? inputQuery).trim();
    if (!query || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const retrieved = retrieveContext(query, knowledgeBase.current, 3);
      const ragResponse = generateRagResponse(query, retrieved);

      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: ragResponse.text,
        sources: ragResponse.sources,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 380);
  };

  const resetChat = () => {
    setMessages([]);
    setInputQuery('');
    setIsTyping(false);
    inputRef.current?.focus();
  };

  const renderInlineMarkdown = (text) => {
    const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`|\*[^*]+\*)/g;
    return text.split(tokenRegex).map((token, idx) => {
      if (!token) return null;
      if (token.startsWith('**') && token.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold text-white">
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
            className="text-[#e8ff19] underline decoration-[#e8ff19]/40 underline-offset-2 hover:decoration-[#e8ff19] font-medium inline-flex items-center gap-0.5"
          >
            <span>{linkMatch[1]}</span>
            {!isInternal && <ExternalLink className="w-2.5 h-2.5 inline opacity-70" />}
          </a>
        );
      }
      if (token.startsWith('`') && token.endsWith('`')) {
        return (
          <code
            key={idx}
            className="px-1.5 py-0.5 rounded bg-white/[0.06] text-[#f9ffb3] font-mono text-[11px] border border-white/10"
          >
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
      if (!trimmed) return <div key={idx} className="h-2" />;
      if (trimmed.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-sm font-bold text-white tracking-tight mb-1.5">
            {renderInlineMarkdown(trimmed.slice(4))}
          </h4>
        );
      }
      if (trimmed.startsWith('- ')) {
        return (
          <div key={idx} className="flex items-start gap-2.5 mt-1.5">
            <span className="w-1 h-1 rounded-full bg-[#e8ff19] mt-2 shrink-0" />
            <div className="flex-1 text-slate-300">{renderInlineMarkdown(trimmed.slice(2))}</div>
          </div>
        );
      }
      return (
        <p key={idx} className={`${idx > 0 ? 'mt-1.5' : ''} text-slate-300`}>
          {renderInlineMarkdown(trimmed)}
        </p>
      );
    });
  };

  return (
    <>
      {/* Minimal Glass Launcher Pill */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.22 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open AI Assistant"
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 group flex items-center gap-2.5 pl-3 pr-4 py-2.5 rounded-full bg-[#0b0b0b]/92 backdrop-blur-xl border border-white/15 hover:border-[#e8ff19]/55 text-white shadow-[0_12px_40px_rgba(0,0,0,0.75)] hover:shadow-[0_12px_40px_rgba(232,255,25,0.16)] active:scale-95 transition-all cursor-pointer"
          >
            <span className="w-7 h-7 rounded-full bg-[#e8ff19]/15 border border-[#e8ff19]/35 flex items-center justify-center text-[#e8ff19] group-hover:bg-[#e8ff19] group-hover:text-black transition-colors">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-semibold tracking-tight text-slate-100 group-hover:text-white">
              Ask AI
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#e8ff19] opacity-90" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Command-Grade Floating Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Sai AI Assistant"
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[560px] max-h-[82vh] flex flex-col rounded-2xl bg-[#090909]/96 backdrop-blur-2xl border border-white/12 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.92)] overflow-hidden"
          >
            {/* Subtle top hairline glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-10 h-px bg-gradient-to-r from-transparent via-[#e8ff19]/55 to-transparent"
            />

            {/* Calm Minimal Header */}
            <div className="px-4 py-3.5 border-b border-white/8 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#e8ff19] text-black flex items-center justify-center shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-sm font-bold text-white tracking-tight">Sai AI</p>
                  <p className="text-[10px] font-mono text-slate-500">portfolio & agentic builds</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <a
                  href="https://vocalrohithai.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  title="Try VocalRohith Voice AI"
                  aria-label="Try VocalRohith Voice AI"
                  className="p-2 rounded-lg text-slate-400 hover:text-[#e8ff19] hover:bg-white/5 transition-colors"
                >
                  <Mic className="w-3.5 h-3.5" />
                </a>
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={resetChat}
                    title="New conversation"
                    aria-label="New conversation"
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  aria-label="Close assistant"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body: Editorial Empty State OR Conversation Feed */}
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5 text-left">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col justify-center space-y-6 px-1">
                  <div className="text-center space-y-2">
                    <div className="w-11 h-11 rounded-2xl bg-[#e8ff19]/10 border border-[#e8ff19]/25 text-[#e8ff19] flex items-center justify-center mx-auto mb-3">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      Ask about my{' '}
                      <span className="font-serif italic font-normal text-[#e8ff19] text-[1.18em]">
                        work.
                      </span>
                    </h3>
                    <p className="text-xs text-slate-400 max-w-[260px] mx-auto leading-relaxed">
                      Instant answers grounded in my live agentic systems, stack, and project specs.
                    </p>
                  </div>

                  <div className="space-y-2">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleSendMessage(prompt)}
                        className="group w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-[#e8ff19]/[0.07] border border-white/8 hover:border-[#e8ff19]/35 flex items-center justify-between gap-3 text-left text-xs text-slate-300 hover:text-white transition-all cursor-pointer"
                      >
                        <span>{prompt}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-[#e8ff19] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={msg.sender === 'user' ? 'flex justify-end' : 'flex items-start gap-2.5'}
                    >
                      {msg.sender === 'assistant' && (
                        <span className="w-5 h-5 rounded-md bg-[#e8ff19]/12 border border-[#e8ff19]/25 flex items-center justify-center text-[#e8ff19] shrink-0 mt-0.5">
                          <Sparkles className="w-2.5 h-2.5" />
                        </span>
                      )}

                      <div
                        className={
                          msg.sender === 'user'
                            ? 'max-w-[82%] px-3.5 py-2 rounded-2xl rounded-br-sm bg-[#e8ff19]/12 border border-[#e8ff19]/25 text-xs sm:text-[13px] text-white leading-relaxed'
                            : 'flex-1 min-w-0 text-xs sm:text-[13px] leading-relaxed'
                        }
                      >
                        <div>{formatMessageText(msg.text)}</div>

                        {msg.sources && msg.sources.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {msg.sources.map((src, sIdx) => (
                              <a
                                key={sIdx}
                                href={src.url}
                                target={src.url.startsWith('#') ? '_self' : '_blank'}
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.04] hover:bg-[#e8ff19]/12 text-slate-400 hover:text-[#e8ff19] border border-white/10 hover:border-[#e8ff19]/30 transition-colors"
                              >
                                <span>{src.title}</span>
                                {!src.url.startsWith('#') && <ExternalLink className="w-2.5 h-2.5" />}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && (
                    <div className="flex items-center gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-[#e8ff19]/12 border border-[#e8ff19]/25 flex items-center justify-center text-[#e8ff19] shrink-0">
                        <Sparkles className="w-2.5 h-2.5" />
                      </span>
                      <div className="flex items-center gap-1.5 py-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e8ff19]/80 animate-pulse" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e8ff19]/60 animate-pulse [animation-delay:160ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e8ff19]/40 animate-pulse [animation-delay:320ms]" />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Clean Integrated Composer */}
            <div className="p-3 border-t border-white/8 bg-[#060606]/80 shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2 rounded-xl bg-[#101010] border border-white/10 focus-within:border-[#e8ff19]/50 pl-3.5 pr-1.5 py-1.5 transition-colors"
              >
                <input
                  id="rag-chat-input"
                  name="ragQuery"
                  ref={inputRef}
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="Ask anything..."
                  className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!inputQuery.trim() || isTyping}
                  aria-label="Send message"
                  className="w-8 h-8 rounded-lg bg-[#e8ff19] hover:bg-[#f4ff80] disabled:bg-white/10 disabled:text-slate-500 text-black flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
                >
                  <ArrowUp className="w-4 h-4 stroke-[2.5]" />
                </button>
              </form>
              <div className="mt-2 px-1 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>Local RAG · live portfolio data</span>
                <span>Esc to close</span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
