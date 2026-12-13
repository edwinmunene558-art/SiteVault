import {Check, ShieldCheck} from 'lucide-react';
import {WHATSAPP_DISPLAY, WHATSAPP_NUMBER} from '../data/defaultSites';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Browse finished builds',
    description:
      'Explore ready-made websites with transparent USD pricing, tested mobile layouts, and full feature breakdowns.',
  },
  {
    number: '02',
    title: 'Match with our AI advisor',
    description:
      'Describe your business and goals. Our advisor recommends the closest build and logs your custom requirements.',
  },
  {
    number: '03',
    title: 'Message us on WhatsApp',
    description:
      'Tap Buy on WhatsApp to speak directly with the owner, confirm any branding tweaks, and agree payment.',
  },
  {
    number: '04',
    title: 'Take over and launch',
    description:
      'Receive complete source files, handover documentation, and deployment guidance to go live the same day.',
  },
];

const DELIVERABLES = [
  'Complete source code and compressed static assets (Gzip & Brotli ready)',
  'Search-engine-ready HTML meta tags, Open Graph cards, and Schema.org JSON-LD',
  'Responsive layouts verified across desktop, tablet, and mobile viewports',
  'Step-by-step handover documentation for custom domain DNS & HTTPS SSL setup',
];

export function ProcessSection() {
  return (
    <>
      <section
        id="how"
        className="border-t border-slate-800/80 bg-[#0C111E]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F5C542]">Simple handover</p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
              How it works
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Skip weeks of wireframes and agency back-and-forth. Go from
              selecting a finished website to owning the live deployment in hours.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#101726] p-6"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-[#F5C542] tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="included"
        className="border-t border-slate-800/80 bg-[#090D16]"
      >
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#F5C542]">
                Production handover
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                What every website purchase includes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Every SiteVault listing is built as a standalone production
                package—optimized for search visibility, fast asset delivery,
                and clean ownership transfer without recurring lock-in.
              </p>
              <div className="mt-6">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    'Hello SiteVault, I would like to ask a question about owning one of your ready-made websites.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#F5C542] hover:text-[#F5C542]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#F5C542]" />
                  <span>Chat on WhatsApp ({WHATSAPP_DISPLAY})</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-slate-800/80 rounded-xl border border-slate-800/90 bg-[#101726]">
                {DELIVERABLES.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 px-6 py-5"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#F5C542]/30 bg-[#F5C542]/10 text-[#F5C542]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div className="flex-1">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        0{idx + 1}
                      </span>
                      <p className="mt-0.5 text-sm font-medium leading-relaxed text-slate-200">
                        {item}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
