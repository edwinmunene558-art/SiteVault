import {ExternalLink, Loader2, MessageSquareText, Send, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {buildWhatsAppUrl, formatUsd} from '../data/defaultSites';
import type {ChatMessage, LeadRecord, SiteListing} from '../types';

interface AdvisorWidgetProps {
  open: boolean;
  onToggle: (next?: boolean) => void;
  sites: SiteListing[];
  onRecordLead: (lead: LeadRecord) => void;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm the SiteVault advisor. Tell me about your business and what you want your website to do, and I'll recommend the best match.",
};

export function AdvisorWidget({
  open,
  onToggle,
  sites,
  onRecordLead,
}: AdvisorWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/advisor', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: trimmed,
          sites: sites.map((s) => ({
            id: s.id,
            name: s.name,
            cat: s.cat,
            price: s.price,
            tags: s.tags,
            desc: s.desc,
          })),
          history: nextMessages
            .filter((m) => !m.error)
            .slice(-6)
            .map((m) => ({role: m.role, text: m.text})),
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        recommendedSiteId?: number | null;
        detectedFeatures?: string[];
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || 'Unable to reach SiteVault Advisor.');
      }

      const matchedSite =
        typeof data.recommendedSiteId === 'number'
          ? sites.find((s) => s.id === data.recommendedSiteId) || null
          : null;

      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text:
          data.reply ||
          'Tell me a bit more about your business and preferred features.',
        recommendedSiteId: matchedSite ? matchedSite.id : null,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (matchedSite) {
        const featureNotes =
          Array.isArray(data.detectedFeatures) &&
          data.detectedFeatures.length > 0
            ? ` [${data.detectedFeatures.join(', ')}]`
            : '';
        onRecordLead({
          id: `lead-${Date.now()}`,
          date: new Date().toLocaleString('en-US'),
          needs: `${trimmed}${featureNotes}`,
          site: matchedSite.name,
        });
      }
    } catch (err: unknown) {
      const errText =
        err instanceof Error
          ? err.message
          : 'Something went wrong while contacting the advisor.';
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: errText,
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => onToggle()}
        aria-label={open ? 'Close AI advisor' : 'Open AI advisor'}
        className="fixed right-5 bottom-5 z-40 inline-flex h-13 w-13 cursor-pointer items-center justify-center rounded-full bg-[#F5C542] text-[#090D16] shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#FFD75E]"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageSquareText className="h-5 w-5" />
        )}
      </button>

      {open && (
        <aside
          aria-label="SiteVault AI advisor"
          className="fixed right-5 bottom-21 z-40 flex w-[360px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-xl border border-slate-700/80 bg-[#101726] shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-800 bg-[#141E33] px-4 py-3">
            <div>
              <h2 className="font-display text-sm font-semibold text-white">
                SiteVault AI Advisor
              </h2>
              <p className="text-xs text-slate-400">
                Matches your business to a finished build
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label="Close chat panel"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={logRef}
            className="flex h-80 flex-col gap-3 overflow-y-auto p-4 text-sm"
          >
            {messages.map((msg) => {
              const recommended =
                typeof msg.recommendedSiteId === 'number'
                  ? sites.find((s) => s.id === msg.recommendedSiteId) || null
                  : null;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#F5C542] font-medium text-[#090D16]'
                        : msg.error
                          ? 'border border-red-500/40 bg-red-950/50 text-red-200'
                          : 'border border-slate-800 bg-[#172136] text-slate-100'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {recommended && (
                    <div className="mt-2 w-[88%] rounded-lg border border-slate-700/80 bg-[#0D1422] p-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-xs font-semibold text-white">
                          {recommended.name}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#F5C542] tabular-nums">
                          {formatUsd(recommended.price)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">
                        {recommended.cat}
                      </p>
                      <a
                        href={buildWhatsAppUrl(recommended)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-[#042310] transition-colors hover:bg-[#34E074]"
                      >
                        <span>Buy on WhatsApp</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#F5C542]" />
                <span>Matching your requirements...</span>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex border-t border-slate-800 bg-[#090D16]"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe what you need..."
              aria-label="Describe what website you need"
              className="flex-1 bg-transparent px-3.5 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex cursor-pointer items-center justify-center bg-[#F5C542] px-4 text-sm font-semibold text-[#090D16] transition-colors hover:bg-[#FFD75E] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
