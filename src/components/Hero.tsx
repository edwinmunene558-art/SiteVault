import {ArrowRight, MessageSquareText} from 'lucide-react';
import {HERO_IMAGE, WHATSAPP_DISPLAY} from '../data/defaultSites';
import {SiteImage} from './SiteImage';

interface HeroProps {
  onOpenAdvisor: () => void;
  totalSites: number;
}

const VALUE_STRIP = [
  {
    index: '01',
    title: 'Same-Day Handover',
    detail: 'Receive full files and launch documentation the day you order.',
  },
  {
    index: '02',
    title: 'Tested & Documented',
    detail: 'Every storefront is verified across desktop, tablet, and mobile screens.',
  },
  {
    index: '03',
    title: 'SEO & Compression',
    detail: 'Structured metadata, Open Graph cards, and compressed static assets.',
  },
  {
    index: '04',
    title: 'Direct WhatsApp Order',
    detail: `Speak directly with the owner on ${WHATSAPP_DISPLAY} to finalize setup.`,
  },
];

export function Hero({onOpenAdvisor, totalSites}: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-slate-800/80 bg-[radial-gradient(ellipse_at_top_left,_rgba(27,42,90,0.45),_#090D16_65%)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-medium text-[#F5C542]">
              Ready-made websites · {totalSites} finished builds available
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-[3.25rem]">
              Skip the build. Own a professional website today.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              SiteVault sells finished, ready-to-launch websites. Every site comes
              fully built, tested, and documented. Pick one, message us, and take
              over the same day.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F5C542] px-6 py-3 text-sm font-semibold text-[#090D16] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD75E]"
              >
                <span>Browse websites</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F5C542]/70 hover:text-[#F5C542]"
              >
                <MessageSquareText className="h-4 w-4" />
                <span>Tell our AI what you need</span>
              </button>
            </div>
          </div>

          {/* Right Media Showcase Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-800 bg-[#111827] lg:min-h-[380px]">
              <SiteImage
                src={HERO_IMAGE}
                alt="SiteVault showcase featuring a modern ready-made luxury website displayed on a studio monitor"
                title="SiteVault Ready-Made Studio Showcase"
                category="Flagship Build"
                priority
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D16]/85 via-[#090D16]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-medium text-slate-300">
                  Full source files · Clean responsive UI · Ready for custom domain &amp; HTTPS
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_STRIP.map((item) => (
            <div key={item.index} className="space-y-1.5">
              <span className="font-mono text-xs font-medium text-[#F5C542] tabular-nums">
                {item.index}
              </span>
              <h2 className="font-display text-base font-semibold text-white">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
