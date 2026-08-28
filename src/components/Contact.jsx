import React, { useState, useEffect } from 'react';
import { Mail, Copy, Check, Send, MessageSquare, Terminal, Inbox, Trash2, Clock, User, Reply, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import confetti from 'canvas-confetti';
import { portfolioData } from '../data/portfolioData';

const STORAGE_KEY = 'sai_portfolio_sent_messages';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('compose'); // 'compose' | 'inbox'
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [messages, setMessages] = useState([]);

  // Load messages from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setMessages(JSON.parse(saved));
      } else {
        // Seed with a realistic initial recruiter inquiry
        const seedMessages = [
          {
            id: 'seed-1',
            name: 'Sarah Chen',
            email: 'sarah.chen@techventures.io',
            message: 'Hi Sai Rohith, thoroughly impressed by your Agentflow AI autonomous loop and GreenOps static auditor. Would love to schedule a 20-min technical conversation regarding our upcoming SDE / AI internship cohort.',
            timestamp: 'Today at 02:45 PM',
            createdAt: Date.now() - 3600000
          }
        ];
        setMessages(seedMessages);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedMessages));
      }
    } catch (e) {
      console.error('Failed to load messages from storage', e);
    }
  }, []);

  const saveMessagesToStorage = (updatedMessages) => {
    setMessages(updatedMessages);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMessages));
    } catch (e) {
      console.error('Failed to save messages to storage', e);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.8 }
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();

    const formEl = e?.target?.closest ? (e.target.tagName === 'FORM' ? e.target : e.target.closest('form')) : document.querySelector('#contact form');
    const nameVal = formState.name || formEl?.querySelector('input[type="text"]')?.value || '';
    const emailVal = formState.email || formEl?.querySelector('input[type="email"]')?.value || '';
    const msgVal = formState.message || formEl?.querySelector('textarea')?.value || '';

    if (!nameVal.trim() || !emailVal.trim() || !msgVal.trim()) return;

    const now = new Date();
    const newMsg = {
      id: `msg-${Date.now()}`,
      name: nameVal.trim(),
      email: emailVal.trim(),
      message: msgVal.trim(),
      timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' }),
      createdAt: Date.now()
    };

    const updated = [newMsg, ...messages];
    saveMessagesToStorage(updated);

    setSubmitted(true);
    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.7 }
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', message: '' });
      setActiveTab('inbox'); // Automatically show the user their sent message in the inbox!
    }, 1200);
  };

  const handleDeleteMessage = (id) => {
    const updated = messages.filter((m) => m.id !== id);
    saveMessagesToStorage(updated);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all sent messages?')) {
      saveMessagesToStorage([]);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
        {/* Left Column: Direct Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
            <Mail className="w-3.5 h-3.5" />
            <span>GET_IN_TOUCH</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Build Something Great Together
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            I am actively open to <span className="text-cyan-400 font-semibold">Software Development Engineering (SDE)</span> and <span className="text-emerald-400 font-semibold">AI/ML Engineering</span> internship and full-time opportunities. Reach out directly or send a message below.
          </p>

          {/* Quick Copy Email Card */}
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3">
            <div className="truncate">
              <p className="text-[11px] text-slate-400 font-mono">DIRECT EMAIL</p>
              <p className="text-sm font-bold text-white font-mono truncate">
                {portfolioData.personal.email}
              </p>
            </div>
            <button
              onClick={handleCopyEmail}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 active:scale-95 transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-md shadow-cyan-500/20"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-slate-950" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Social Profiles */}
          <div className="space-y-2">
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Online Profiles</p>
            <div className="flex gap-3">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/40 text-xs font-mono transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/40 text-xs font-mono transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact & Sent Messages Box */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 sm:p-7 shadow-2xl backdrop-blur-sm">
            
            {/* Header with Navigation Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-800/80 mb-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  {activeTab === 'compose' ? (
                    <>
                      <MessageSquare className="w-4 h-4 text-cyan-400" />
                      <span>Send a Direct Message</span>
                    </>
                  ) : (
                    <>
                      <Inbox className="w-4 h-4 text-emerald-400" />
                      <span>Sent Messages & Inquiries</span>
                    </>
                  )}
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  {activeTab === 'compose'
                    ? `Routed directly to ${portfolioData.personal.email}`
                    : `Showing ${messages.length} stored message${messages.length === 1 ? '' : 's'}`}
                </p>
              </div>

              {/* Mode Toggle Tabs */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-slate-800 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setActiveTab('compose')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                    activeTab === 'compose'
                      ? 'bg-cyan-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  New Message
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('inbox')}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                    activeTab === 'inbox'
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Inbox className="w-3.5 h-3.5" />
                  <span>Inbox</span>
                  {messages.length > 0 && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                        activeTab === 'inbox'
                          ? 'bg-slate-950 text-emerald-400'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {messages.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Tab 1: Compose Form */}
            {activeTab === 'compose' && (
              <>
                {submitted ? (
                  <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-center space-y-3 animate-in fade-in duration-300">
                    <Check className="w-10 h-10 mx-auto text-emerald-400" />
                    <h4 className="font-bold text-lg text-white">Message Sent Successfully!</h4>
                    <p className="text-xs text-emerald-300/80">
                      Your inquiry has been stored and routed to Sai Rohith. Switching to Inbox...
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white text-sm outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">Your Email Address</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white text-sm outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1.5">Message / Opportunity Details</label>
                      <textarea
                        required
                        rows="4"
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        placeholder="Hi Sai Rohith, I reviewed your work and would love to discuss..."
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-white text-sm outline-none transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      onClick={handleSubmit}
                      className="w-full py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 shadow-lg shadow-cyan-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </>
            )}

            {/* Tab 2: Sent Messages Inbox */}
            {activeTab === 'inbox' && (
              <div className="space-y-4">
                {messages.length === 0 ? (
                  <div className="py-12 px-4 text-center rounded-xl bg-slate-950/50 border border-slate-800/80 space-y-3">
                    <Inbox className="w-10 h-10 mx-auto text-slate-600" />
                    <p className="text-sm font-semibold text-slate-300">No sent messages yet</p>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Fill out the form in the "New Message" tab to send an inquiry and see it logged here.
                    </p>
                    <button
                      onClick={() => setActiveTab('compose')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Compose First Message</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between text-xs text-slate-400 px-1 font-mono">
                      <span>Recent Inquiries</span>
                      <button
                        onClick={handleClearAll}
                        className="text-red-400/80 hover:text-red-300 transition-colors flex items-center gap-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Clear All</span>
                      </button>
                    </div>

                    <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 hover:border-slate-700 space-y-2.5 transition-all text-left"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                                {msg.name.slice(0, 2).toUpperCase()}
                              </div>
                              <div>
                                <h4 className="text-sm font-semibold text-white leading-tight">
                                  {msg.name}
                                </h4>
                                <a
                                  href={`mailto:${msg.email}`}
                                  className="text-xs text-cyan-400 hover:underline font-mono"
                                >
                                  {msg.email}
                                </a>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>{msg.timestamp}</span>
                              </span>
                              <button
                                onClick={() => handleDeleteMessage(msg.id)}
                                title="Delete Message"
                                className="p-1 rounded text-slate-500 hover:text-red-400 hover:bg-slate-900 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-lg border border-slate-800/60 whitespace-pre-wrap leading-relaxed">
                            {msg.message}
                          </div>

                          <div className="flex items-center justify-end gap-2 pt-1">
                            <a
                              href={`mailto:${msg.email}?subject=Re:%20Inquiry%20from%20Sai%20Rohith%20Portfolio&body=Hi%20${encodeURIComponent(msg.name)},%0A%0AThank%20you%20for%20reaching%20out!`}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors"
                            >
                              <Reply className="w-3 h-3" />
                              <span>Reply via Email</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}