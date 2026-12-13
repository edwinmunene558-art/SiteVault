import {ExternalLink, Eye, Search} from 'lucide-react';
import {useMemo, useState} from 'react';
import {buildWhatsAppUrl, formatUsd} from '../data/defaultSites';
import type {SiteListing} from '../types';
import {SiteImage} from './SiteImage';

interface CatalogSectionProps {
  sites: SiteListing[];
  onInspectSite: (site: SiteListing) => void;
}

export function CatalogSection({sites, onInspectSite}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(sites.map((s) => s.cat.trim()).filter(Boolean)),
    );
    return ['All', ...unique];
  }, [sites]);

  const filteredSites = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sites.filter((site) => {
      const matchesCategory =
        selectedCategory === 'All' || site.cat === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        site.name.toLowerCase().includes(q) ||
        site.cat.toLowerCase().includes(q) ||
        site.desc.toLowerCase().includes(q) ||
        site.tags.toLowerCase().includes(q)
      );
    });
  }, [sites, selectedCategory, searchQuery]);

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
      <div className="flex flex-col gap-6 border-b border-slate-800/80 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-[#F5C542]">Curated catalog</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
            Websites for sale
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
            Select a category or inspect any build to review included features,
            pricing in USD, and same-day WhatsApp ordering.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter websites by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#101726] p-1"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#F5C542] text-[#090D16]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[210px]">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search websites..."
              aria-label="Search websites"
              className="w-full rounded-lg border border-slate-800 bg-[#101726] py-2 pr-3 pl-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#F5C542] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {filteredSites.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-800 bg-[#101726] p-10 text-center">
          <p className="font-display text-lg font-semibold text-white">
            No matching websites found
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search filter or ask our AI Advisor to match your
            requirements.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredSites.map((site) => {
            const featureList = site.tags
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean);

            return (
              <article
                key={site.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#101726] transition-transform duration-200 hover:-translate-y-0.5 hover:border-slate-700"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-800/80 bg-[#0C1220]">
                  <SiteImage
                    src={site.image}
                    alt={`${site.name} — ${site.cat} ready-made website preview`}
                    title={site.name}
                    category={site.cat}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {/* Unboxed inline metadata */}
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <span className="text-[#F5C542]">{site.cat}</span>
                    <span aria-hidden="true">·</span>
                    <span>{site.turnaround || 'Same-day handover'}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
                    {site.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {site.desc}
                  </p>

                  {/* Unboxed feature summary separated by dots */}
                  {featureList.length > 0 && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {featureList.join(' · ')}
                    </p>
                  )}

                  <div className="mt-auto pt-6">
                    <div className="flex items-baseline justify-between border-t border-slate-800/80 pt-4">
                      <span className="text-xs font-medium text-slate-400">
                        One-time ownership
                      </span>
                      <span className="font-mono text-lg font-semibold text-[#F5C542] tabular-nums">
                        {formatUsd(site.price)}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(site)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#042310] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#34E074]"
                      >
                        <span>Buy on WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onInspectSite(site)}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-500 hover:text-white"
                      >
                        <Eye className="h-4 w-4" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
