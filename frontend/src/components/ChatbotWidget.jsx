import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Loader2, MessageSquareText, Send, ShieldAlert, Sparkles, X } from 'lucide-react';
import { streamChatMessage } from '../lib/api';

const SUGGESTED_PROMPTS = [
  'Tell me something about Chaitanya',
  'What did he build at FlyRank AI?',
  'Summarize his AI & RAG projects',
  'What are his certifications and CGPA?',
];

function renderFormattedText(text) {
  const parts = String(text || '').split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className="text-[#E2A856] underline underline-offset-2 hover:text-[#f1be75]"
        >
          {linkMatch[1]}
        </a>
      );
    }
    const boldMatch = part.match(/^\*\*([^*]+)\*\*$/);
    if (boldMatch) {
      return (
        <strong key={i} className="font-semibold text-slate-50">
          {boldMatch[1]}
        </strong>
      );
    }
    return part;
  });
}

export default function ChatbotWidget({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hi! I'm Chaitanya Arora's portfolio assistant. Ask me anything about Chaitanya's experience, projects, skills, education, or certifications.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  const submitQuestion = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const historyPayload = messages.slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [
      ...prev,
      { role: 'user', content: trimmed },
      { role: 'assistant', content: '', streaming: true },
    ]);
    setInput('');
    setLoading(true);
    setStatusText('Checking portfolio scope...');

    try {
      await streamChatMessage(trimmed, historyPayload, {
        onStatus: (status) => setStatusText(status),
        onToken: (token) => {
          setStatusText('');
          setMessages((prev) => {
            const copy = [...prev];
            const last = copy[copy.length - 1];
            if (last?.role === 'assistant') {
              copy[copy.length - 1] = {
                ...last,
                content: (last.content || '') + token,
              };
            }
            return copy;
          });
        },
        onDone: (meta) => {
          setMessages((prev) => {
            const copy = [...prev];
            const last = copy[copy.length - 1];
            if (last?.role === 'assistant') {
              copy[copy.length - 1] = {
                ...last,
                streaming: false,
                intent: meta?.intent,
              };
            }
            return copy;
          });
        },
        onError: (err) => {
          throw err;
        },
      });
    } catch (err) {
      setMessages((prev) => {
        const copy = [...prev];
        copy[copy.length - 1] = {
          role: 'assistant',
          content: err.message || 'Unable to reach portfolio assistant right now.',
          streaming: false,
        };
        return copy;
      });
    } finally {
      setLoading(false);
      setStatusText('');
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    submitQuestion(input);
  };

  return (
    <>
      {!isOpen && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={() => onToggle(true)}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#E2A856] hover:bg-[#ebb76d] text-[#080B11] font-semibold text-sm shadow-2xl shadow-black/50 cursor-pointer"
        >
          <MessageSquareText className="w-4 h-4" />
          <span>Ask Chaitanya AI</span>
        </motion.button>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] h-[560px] max-h-[82vh] rounded-2xl bg-[#0D111A]/95 backdrop-blur-xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3.5 bg-[#111724] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#E2A856]/15 border border-[#E2A856]/40 flex items-center justify-center text-[#E2A856]">
                  <Bot className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-100 leading-none">
                    Portfolio AI Assistant
                  </h3>
                  <span className="text-[10px] font-mono text-emerald-400">
                    Online · Streaming Q&amp;A
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-4 py-2 bg-[#080B11] border-b border-slate-800/70 flex items-center gap-2 text-[11px] text-slate-400">
              <ShieldAlert className="w-3.5 h-3.5 text-[#E2A856] shrink-0" />
              <span>Scoped strictly to Chaitanya Arora&apos;s portfolio &amp; verified records.</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-[#E2A856] text-[#080B11] font-medium rounded-br-sm'
                        : 'bg-[#141A27] border border-slate-800 text-slate-200 rounded-bl-sm'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      msg.content
                    ) : msg.content ? (
                      <>
                        {renderFormattedText(msg.content)}
                        {msg.streaming && (
                          <span className="inline-block w-1.5 h-3.5 ml-1 bg-[#E2A856] align-middle animate-pulse" />
                        )}
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-slate-400">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#E2A856]" />
                        <span>{statusText || 'Thinking...'}</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {SUGGESTED_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => submitQuestion(q)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-[#141A27] hover:bg-slate-800 border border-slate-800 text-slate-300 inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-2.5 h-2.5 text-[#E2A856]" />
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={handleFormSubmit}
              className="p-3 border-t border-slate-800 bg-[#0B0F17] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Chaitanya's experience, projects..."
                maxLength={600}
                className="flex-1 bg-[#141A27] border border-slate-800 focus:border-[#E2A856] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-2.5 rounded-xl bg-[#E2A856] hover:bg-[#ebb76d] disabled:opacity-40 text-[#080B11] transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
