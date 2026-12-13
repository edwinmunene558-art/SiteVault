import {WHATSAPP_DISPLAY, WHATSAPP_NUMBER} from '../data/defaultSites';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({onOpenAdmin}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#090D16]">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="font-display text-lg font-bold tracking-tight text-[#F5C542]">
            SiteVault
          </span>
          <p className="mt-1 text-xs text-slate-400">
            © {year} SiteVault. Ready-made websites, ready to launch.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
          <a
            href="#catalog"
            className="transition-colors hover:text-white"
          >
            Websites
          </a>
          <a
            href="#how"
            className="transition-colors hover:text-white"
          >
            How It Works
          </a>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#25D366]"
          >
            WhatsApp: {WHATSAPP_DISPLAY}
          </a>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="cursor-pointer transition-colors hover:text-white"
          >
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
