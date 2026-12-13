import {Check, ExternalLink, X} from 'lucide-react';
import {buildWhatsAppUrl, formatUsd} from '../data/defaultSites';
import type {SiteListing} from '../types';
import {SiteImage} from './SiteImage';

interface SiteDetailModalProps {
  site: SiteListing | null;
  onClose: () => void;
}

export function SiteDetailModal({site, onClose}: SiteDetailModalProps) {
  if (!site) return null;

  const tags = site.tags
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);

  const highlights =
    site.highlights && site.highlights.length > 0
      ? site.highlights
      : tags.map((t) => `Includes ${t.toLowerCase()} out of the box`);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-800 bg-[#101726]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="text-[#F5C542]">{site.cat}</span>
            <span aria-hidden="true">·</span>
            <span>{site.turnaround || 'Same-day handover'}</span>
          </div>
          <button
            type="button"
            aria-label="Close details"
            onClick={onClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-slate-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-lg border border-slate-800 bg-[#090D16]">
              <SiteImage
                src={site.image}
                alt={`${site.name} preview`}
                title={site.name}
                category={site.cat}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Includes full source files, documentation, SEO meta setup, and
              compressed production build.
            </p>
          </div>

          <div className="flex flex-col md:col-span-6">
            <h3
              id="detail-modal-title"
              className="font-display text-2xl font-bold text-white"
            >
              {site.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {site.desc}
            </p>

            <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Included capabilities
              </p>
              <ul className="space-y-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C542]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-baseline justify-between border-t border-slate-800 pt-4">
                <span className="text-sm text-slate-400">One-time price</span>
                <span className="font-mono text-2xl font-bold text-[#F5C542] tabular-nums">
                  {formatUsd(site.price)}
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <a
                  href={buildWhatsAppUrl(site)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-[#042310] whitespace-nowrap shrink-0 transition-colors hover:bg-[#34E074]"
                >
                  <span>Buy on WhatsApp</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-lg border border-slate-700 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
