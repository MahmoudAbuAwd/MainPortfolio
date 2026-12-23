'use client';

import { useState, useRef, useEffect, useCallback, memo } from 'react';
import type { Components } from 'react-markdown';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, X, ChevronDown, Trash2, CornerDownRight, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';
import { cn } from '@/lib/utils';

/* ─────────────────────────────────────────────────
   Types & constants
───────────────────────────────────────────────── */
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const INITIAL_MESSAGE: Message = {
  id: 'init',
  role: 'assistant',
  content: "Hi! I'm Mahmoud's AI assistant. What would you like to know?",
  timestamp: new Date(),
};

const QUICK_PROMPTS = [
  "What projects has he built?",
  "What are his technical skills?",
  "Tell me about his experience",
  "How can I contact him?",
];

const formatTime = (d: Date) =>
  d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

/* ─────────────────────────────────────────────────
   Markdown — all colours hardcoded, zero bleed.
   Component map + plugin arrays are hoisted to module scope so they
   keep a stable identity across renders (never recreated per token).
───────────────────────────────────────────────── */
const REMARK_PLUGINS = [remarkGfm];
const REHYPE_PLUGINS = [rehypeSanitize];

const MARKDOWN_COMPONENTS: Components = {
  p: ({ children }) => (
    <p className="mb-2 last:mb-0 text-[14px] leading-relaxed text-md-on-background">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mb-2 list-disc space-y-0.5 pl-4 text-[14px] text-md-on-background">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-2 list-decimal space-y-0.5 pl-4 text-[14px] text-md-on-background">{children}</ol>
  ),
  li: ({ children }) => <li className="text-[14px] text-md-on-background">{children}</li>,
  strong: ({ children }) => <strong className="font-bold text-md-on-background">{children}</strong>,
  em: ({ children }) => <em className="italic text-md-on-background">{children}</em>,
  a: ({ children, href }) => {
    const raw = typeof children === 'string' ? children : String(children ?? '');
    let label: string = raw;

    if (href?.startsWith('mailto:')) {
      label = 'Email';
    } else if (href && (raw === href || raw.startsWith('http'))) {
      try { label = new URL(href).hostname.replace(/^www\./, ''); } catch { label = raw; }
    }

    return (
      <a href={href} target="_blank" rel="noopener noreferrer"
        className="text-[14px] font-medium text-md-on-background underline decoration-accent decoration-2 underline-offset-2">
        {label}
      </a>
    );
  },
  code: ({ children, className }) =>
    className?.includes('language-') ? (
      <code className="my-2 block overflow-x-auto rounded-xl bg-md-surface-variant/60 p-2.5 font-mono text-xs text-md-on-background">
        {children}
      </code>
    ) : (
      <code className="rounded bg-md-surface px-1.5 py-0.5 font-mono text-xs text-md-on-background">
        {children}
      </code>
    ),
  pre: ({ children }) => (
    <pre className="my-2 overflow-x-auto rounded-xl bg-md-surface-variant/60 p-3 text-xs text-md-on-background">
      {children}
    </pre>
  ),
  h1: ({ children }) => <h1 className="mb-1.5 mt-3 text-sm font-bold text-md-on-background">{children}</h1>,
  h2: ({ children }) => <h2 className="mb-1 mt-2.5 text-sm font-bold text-md-on-background">{children}</h2>,
  h3: ({ children }) => <h3 className="mb-1 mt-2 text-xs font-bold text-md-on-background">{children}</h3>,
  blockquote: ({ children }) => (
    <blockquote className="my-2 border-l-4 border-accent pl-3 text-[14px] italic text-md-on-background">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-3 border-md-outline/40" />,
};

// memo: re-parses markdown only when `content` actually changes, so streaming
// one message never re-renders the markdown of every earlier message.
const BotMarkdown = memo(function BotMarkdown({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={REMARK_PLUGINS}
      rehypePlugins={REHYPE_PLUGINS}
      components={MARKDOWN_COMPONENTS}
    >
      {content}
    </ReactMarkdown>
  );
});

/* ─────────────────────────────────────────────────
   Animated typing dots
───────────────────────────────────────────────── */
function TypingDots() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-0.5">
      {[0, 160, 320].map((d) => (
        <span
          key={d}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-md-on-background/60"
          style={{ animationDelay: `${d}ms` }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────
   Single message row — memoized.
   Only the row whose `msg` object changed (the streaming one) re-renders;
   earlier rows keep their identity and skip re-rendering on every token.
───────────────────────────────────────────────── */
const MessageRow = memo(function MessageRow({
  msg,
  showCursor,
}: {
  msg: Message;
  showCursor: boolean;
}) {
  return (
    <div
      className={cn(
        'flex gap-2.5 animate-in fade-in-0 slide-in-from-bottom-3 duration-300',
        msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Bot mini-avatar */}
      {msg.role === 'assistant' && (
        <div className="mt-1 h-7 w-7 shrink-0 overflow-hidden rounded-full ring-2 ring-md-outline">
          <img src="/ai-avatar.jpg" alt="AI" className="h-full w-full object-cover" />
        </div>
      )}

      <div className={cn('flex max-w-[85%] flex-col gap-1 sm:max-w-[78%]', msg.role === 'user' && 'items-end')}>
        {/* User bubble */}
        {msg.role === 'user' ? (
          <div className="rounded-2xl rounded-tr-md bg-md-on-background px-3.5 py-2">
            <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-md-on-primary">
              {msg.content}
            </p>
          </div>
        ) : (
          /* Bot bubble */
          <div className="rounded-2xl rounded-tl-md bg-md-surface-variant/50 px-3.5 py-2.5">
            {msg.content === '' ? (
              <TypingDots />
            ) : (
              <>
                <BotMarkdown content={msg.content} />
                {showCursor && (
                  <span className="ml-0.5 inline-block h-3.5 w-[3px] animate-pulse rounded-sm bg-md-on-background align-middle" />
                )}
              </>
            )}
          </div>
        )}

        <span className="px-1 text-[11px] text-md-on-surface-variant">{formatTime(msg.timestamp)}</span>
      </div>
    </div>
  );
});

/* ─────────────────────────────────────────────────
   Main component
───────────────────────────────────────────────── */
export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [followUps, setFollowUps] = useState<string[]>([]);
  const [isLoadingFollowUps, setIsLoadingFollowUps] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const streamingIdRef = useRef<string | null>(null);

  // Streaming perf: coalesce token updates into a single React commit per
  // animation frame (~60fps) instead of one commit per token.
  const rafRef = useRef<number | null>(null);
  const pendingContentRef = useRef<string>('');

  // Auto-scroll only while the user is parked at the bottom. If they scroll up
  // to re-read, we stop yanking the viewport down on every token.
  const stickToBottomRef = useRef(true);

  const getViewport = useCallback(
    () =>
      (messagesEndRef.current?.closest(
        '[data-radix-scroll-area-viewport]'
      ) as HTMLElement | null) ?? null,
    []
  );

  const scrollToBottom = useCallback(
    (smooth: boolean) => {
      const v = getViewport();
      if (v) v.scrollTo({ top: v.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
      else messagesEndRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' });
    },
    [getViewport]
  );

  // Keep the "is the user at the bottom?" flag up to date.
  useEffect(() => {
    if (!isOpen || isMinimized) return;
    const v = getViewport();
    if (!v) return;
    const onScroll = () => {
      stickToBottomRef.current = v.scrollHeight - v.scrollTop - v.clientHeight < 80;
    };
    v.addEventListener('scroll', onScroll, { passive: true });
    return () => v.removeEventListener('scroll', onScroll);
  }, [isOpen, isMinimized, getViewport]);

  // Follow content growth: instant during streaming (no per-token easing jank),
  // smooth for discrete new messages / follow-ups — but only if parked.
  useEffect(() => {
    if (stickToBottomRef.current) scrollToBottom(!isStreaming);
  }, [messages, followUps, isLoadingFollowUps, isStreaming, scrollToBottom]);

  useEffect(() => {
    if (isOpen && !isMinimized) setTimeout(() => textareaRef.current?.focus(), 150);
  }, [isOpen, isMinimized]);

  useEffect(
    () => () => {
      abortRef.current?.abort();
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    },
    []
  );

  /* ── Follow-up fetch (non-blocking, non-critical) ── */
  const fetchFollowUps = async (question: string, answer: string) => {
    setIsLoadingFollowUps(true);
    try {
      const res = await fetch('/api/chat/followups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, answer }),
      });
      const data = await res.json();
      if (Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setFollowUps(data.suggestions);
      }
    } catch { /* silent fail */ } finally {
      setIsLoadingFollowUps(false);
    }
  };

  /* ── Core send / stream ── */
  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || isLoading || isStreaming) return;

    // Clear previous follow-ups immediately
    setFollowUps([]);
    // Sending always re-anchors to the bottom, even if the user had scrolled up.
    stickToBottomRef.current = true;

    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', content: text, timestamp: new Date() };
    const historyForAPI = messages.slice(1);

    setMessages((p) => [...p, userMsg]);
    if (!overrideText) {
      setInput('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
    setIsLoading(true);

    const aId = `a-${Date.now()}`;
    streamingIdRef.current = aId;
    abortRef.current = new AbortController();
    pendingContentRef.current = '';

    // Commit whatever tokens have accumulated so far — scheduled once per frame.
    const flushPending = () => {
      rafRef.current = null;
      const content = pendingContentRef.current;
      setMessages((p) => {
        const upd = [...p];
        const last = upd[upd.length - 1];
        if (last?.id === aId && last.content !== content) {
          upd[upd.length - 1] = { ...last, content };
        }
        return upd;
      });
    };

    let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, chatHistory: historyForAPI }),
        signal: abortRef.current.signal,
      });

      if (!res.ok) {
        const e = await res.json().catch(() => ({}));
        throw new Error(e.error || 'Request failed');
      }
      if (!res.body) throw new Error('No response body');

      setIsLoading(false);
      setIsStreaming(true);
      setMessages((p) => [...p, { id: aId, role: 'assistant', content: '', timestamp: new Date() }]);

      reader = res.body.getReader();
      const dec = new TextDecoder();
      let buf = '';
      let accumulated = '';
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const parts = buf.split('\n\n');
        buf = parts.pop() ?? '';

        for (const part of parts) {
          if (!part.startsWith('data: ')) continue;
          const raw = part.slice(6).trim();

          if (raw === '[DONE]') { streamDone = true; break; }

          // Parse JSON separately so only syntax errors are swallowed,
          // not the error thrown below (which must reach the outer catch)
          let parsed: any;
          try { parsed = JSON.parse(raw); } catch { continue; }

          if (parsed.error) throw new Error(parsed.error); // reaches outer catch
          if (parsed.text) {
            accumulated += parsed.text;
            pendingContentRef.current = accumulated;
            // Schedule at most one commit per frame; extra tokens just update
            // the ref and ride the already-scheduled frame.
            if (rafRef.current == null) {
              rafRef.current = requestAnimationFrame(flushPending);
            }
          }
        }
      }

      // Release the reader regardless of how the loop ended
      reader.cancel();

      // Final flush: cancel any pending frame and commit the complete text so
      // the last tokens are never left buffered.
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      pendingContentRef.current = accumulated;
      flushPending();

      // Fetch follow-up suggestions after response completes
      if (accumulated.trim()) {
        fetchFollowUps(text, accumulated);
      }
    } catch (err: any) {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (err.name === 'AbortError') { reader?.cancel(); return; }
      setMessages((p) => {
        const last = p[p.length - 1];
        const base = last?.id === aId ? p.slice(0, -1) : p;
        return [...base, { id: `e-${Date.now()}`, role: 'assistant', content: 'Something went wrong. Please try again.', timestamp: new Date() }];
      });
    } finally {
      setIsLoading(false);
      setIsStreaming(false);
      streamingIdRef.current = null;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const handleClose = () => {
    abortRef.current?.abort();
    setIsOpen(false);
    setIsStreaming(false);
    setIsLoading(false);
  };

  // After the panel closes, put keyboard focus back on the launcher button.
  useEffect(() => {
    if (wasOpenRef.current && !isOpen) launcherRef.current?.focus();
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  // Escape closes the open chat panel.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        abortRef.current?.abort();
        setIsOpen(false);
        setIsStreaming(false);
        setIsLoading(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const handleClear = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setIsLoading(false);
    setInput('');
    setFollowUps([]);
    setMessages([{ ...INITIAL_MESSAGE, id: `init-${Date.now()}`, timestamp: new Date() }]);
  };

  const showPrompts = messages.length === 1 && !isLoading && !isStreaming;

  /* ─────────────────────────────────────
     Floating trigger button
  ───────────────────────────────────── */
  if (!isOpen) {
    return (
      <button
        ref={launcherRef}
        onClick={() => setIsOpen(true)}
        aria-label="Open AI assistant"
        className="group fixed bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] left-4 z-50 flex h-11 w-11 items-center justify-center gap-2.5 rounded-full bg-md-primary text-[15px] font-medium text-md-on-primary shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 sm:bottom-6 sm:left-auto sm:right-6 sm:h-12 sm:w-auto sm:justify-start sm:pl-4 sm:pr-5"
      >
        <Sparkles className="h-5 w-5 sm:hidden" aria-hidden />
        <span className="hidden h-2.5 w-2.5 rounded-full bg-[#1DB954] ring-4 ring-[#1DB954]/25 sm:block" aria-hidden />
        <span className="hidden leading-none sm:inline">Ask my AI</span>
      </button>
    );
  }

  /* ─────────────────────────────────────
     Chat window
  ───────────────────────────────────── */
  return (
    <div
      className={cn(
        'fixed z-50 flex flex-col overflow-hidden rounded-[20px]',
        'border border-md-outline/40 bg-md-surface',
        'shadow-[0_20px_50px_rgba(0,0,0,0.12)]',
        'transition-[height] duration-300 ease-in-out',
        // Mobile: stretch edge-to-edge with small margins, above the FAB
        // Desktop: fixed size bottom-right corner
        'left-3 right-3 bottom-[calc(env(safe-area-inset-bottom)+5.5rem)] sm:left-auto sm:bottom-6 sm:right-6 sm:w-[390px]',
        isMinimized ? 'h-[58px]' : 'h-[min(68vh,560px)] sm:h-[min(500px,calc(100vh-5rem))]'
      )}
    >
      {/* ── Header ── */}
      <div className="flex shrink-0 items-center gap-2.5 border-b border-md-outline/40 px-4 py-2.5">
        <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full ring-2 ring-md-outline">
          <img src="/ai-avatar.jpg" alt="" className="h-full w-full object-cover" />
        </div>
        <span className="text-[15px] font-bold text-md-on-background">Ask my AI</span>
        {isStreaming && <span className="text-xs text-md-on-surface-variant">typing…</span>}
        <div className="ml-auto flex items-center gap-0.5">
          <button onClick={handleClear} title="Clear chat" aria-label="Clear chat"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-md-on-surface-variant transition-colors hover:bg-md-surface-variant/60 hover:text-md-on-background">
            <Trash2 className="h-4 w-4" />
          </button>
          <button onClick={() => setIsMinimized((v) => !v)} aria-label="Minimize"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-md-on-surface-variant transition-colors hover:bg-md-surface-variant/60 hover:text-md-on-background">
            <ChevronDown className={cn('h-4 w-4 transition-transform duration-200', isMinimized && 'rotate-180')} />
          </button>
          <button onClick={handleClose} aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-md-on-surface-variant transition-colors hover:bg-md-surface-variant/60 hover:text-md-on-background">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* ── Messages ── */}
          <ScrollArea className="flex-1 px-3 py-3 sm:px-3">
            <div className="space-y-4">
              {messages.map((msg, i) => {
                const isLast = i === messages.length - 1;
                const showCursor = isStreaming && isLast && msg.role === 'assistant' && msg.content !== '';
                return <MessageRow key={msg.id} msg={msg} showCursor={showCursor} />;
              })}

              {/* Thinking dots */}
              {isLoading && (
                <div className="flex gap-2.5 animate-in fade-in-0 duration-200">
                  <div className="mt-1 h-7 w-7 shrink-0 overflow-hidden rounded-full ring-2 ring-md-outline">
                    <img src="/ai-avatar.jpg" alt="AI" className="h-full w-full object-cover" />
                  </div>
                  <div className="rounded-2xl rounded-tl-md bg-md-surface-variant/50 px-4 py-3">
                    <TypingDots />
                  </div>
                </div>
              )}

              {/* ── Follow-up suggestion chips ── */}
              {(followUps.length > 0 || isLoadingFollowUps) && !isLoading && !isStreaming && (
                <div className="animate-in fade-in-0 slide-in-from-bottom-2 duration-400 ml-9">
                  {isLoadingFollowUps ? (
                    <TypingDots />
                  ) : (
                    <div className="space-y-1.5">
                      <p className="flex items-center gap-1 text-[11px] text-md-on-surface-variant">
                        <CornerDownRight className="h-3 w-3 text-md-on-background" />
                        follow-up
                      </p>
                      {followUps.map((q) => (
                        <button
                          key={q}
                          onClick={() => sendMessage(q)}
                          className="block w-full rounded-full bg-md-surface-variant/50 px-3.5 py-1.5 text-left text-[12px] font-medium text-md-on-background transition-colors duration-150 hover:bg-md-surface-variant"
                        >
                          
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* ── Quick prompt chips ── */}
              {showPrompts && (
                <div className="animate-in fade-in-0 slide-in-from-bottom-2 duration-500 pt-1">
                  <p className="mb-2 flex items-center gap-1.5 text-[12px] font-medium text-md-on-surface-variant">
                    Quick questions
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="rounded-xl bg-md-surface-variant/50 px-3 py-2 text-left text-[12px] font-medium text-md-on-background transition-colors duration-150 hover:bg-md-surface-variant"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* ── Input area ── */}
          <div className="shrink-0 border-t border-md-outline/40 bg-md-surface px-3 pb-4 pt-3 sm:pb-3">
            <div className="flex items-end gap-2">
                            <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 100) + 'px';
                }}
                onKeyDown={handleKeyDown}
                disabled={isLoading || isStreaming}
                placeholder="ask me anything…"
                rows={1}
                className="min-h-[44px] max-h-[100px] flex-1 resize-none rounded-xl border border-md-outline/40 bg-md-surface px-3.5 py-3 text-[14px] leading-relaxed text-md-on-background placeholder:text-md-on-surface-variant/70 transition-colors duration-150 focus:border-md-on-background disabled:cursor-not-allowed disabled:opacity-50"
                // 16px prevents iOS Safari from auto-zooming on focus
                style={{ fontSize: '16px' }}
              />

              <button
                onClick={() => sendMessage()}
                disabled={isLoading || isStreaming || !input.trim()}
                aria-label="Send"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-md-primary text-md-on-primary transition-transform duration-150 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>

            {/* Footer — hide on mobile to save space */}
            <p className="mt-2 hidden select-none text-center text-[11px] text-md-on-surface-variant sm:block">
              Powered by Mahmoud · Enter to send
            </p>
          </div>
        </>
      )}
    </div>
  );
}
