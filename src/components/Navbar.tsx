import {Menu, X} from 'lucide-react';
import {useState} from 'react';

interface NavbarProps {
  isAdminView: boolean;
  onOpenAdmin: () => void;
  onExitAdmin: () => void;
  onOpenAdvisor: () => void;
}

export function Navbar({
  isAdminView,
  onOpenAdmin,
  onExitAdmin,
  onOpenAdvisor,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#090D16]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line wordmark */}
        <a
          href="#top"
          onClick={() => {
            if (isAdminView) onExitAdmin();
            handleNavClick();
          }}
          className="font-display text-xl font-bold tracking-tight text-[#F5C542] whitespace-nowrap shrink-0"
        >
          SiteVault
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          <a
            href="#catalog"
            onClick={() => {
              if (isAdminView) onExitAdmin();
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
          >
            Websites
          </a>
          <a
            href="#how"
            onClick={() => {
              if (isAdminView) onExitAdmin();
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
          >
            How It Works
          </a>
          <a
            href="#included"
            onClick={() => {
              if (isAdminView) onExitAdmin();
            }}
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
          >
            What You Get
          </a>
          <button
            type="button"
            onClick={isAdminView ? onExitAdmin : onOpenAdmin}
            className="cursor-pointer whitespace-nowrap shrink-0 text-left transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
          >
            {isAdminView ? 'Storefront' : 'Admin'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {isAdminView ? (
            <button
              type="button"
              onClick={onExitAdmin}
              className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-500 hover:bg-slate-800"
            >
              Back to Store
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAdvisor}
              className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#F5C542] px-4 py-2 text-sm font-semibold text-[#090D16] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FFD75E]"
            >
              Ask Advisor
            </button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-800 text-slate-300 transition-colors hover:border-slate-700 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#0D1322] px-6 py-4 md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-3 text-sm font-medium text-slate-200"
          >
            <a
              href="#catalog"
              onClick={() => {
                if (isAdminView) onExitAdmin();
                handleNavClick();
              }}
              className="py-2 transition-colors hover:text-[#F5C542]"
            >
              Websites
            </a>
            <a
              href="#how"
              onClick={() => {
                if (isAdminView) onExitAdmin();
                handleNavClick();
              }}
              className="py-2 transition-colors hover:text-[#F5C542]"
            >
              How It Works
            </a>
            <a
              href="#included"
              onClick={() => {
                if (isAdminView) onExitAdmin();
                handleNavClick();
              }}
              className="py-2 transition-colors hover:text-[#F5C542]"
            >
              What You Get
            </a>
            <button
              type="button"
              onClick={() => {
                handleNavClick();
                if (isAdminView) onExitAdmin();
                else onOpenAdmin();
              }}
              className="cursor-pointer py-2 text-left transition-colors hover:text-[#F5C542]"
            >
              {isAdminView ? 'Storefront' : 'Admin'}
            </button>
            {!isAdminView && (
              <button
                type="button"
                onClick={() => {
                  handleNavClick();
                  onOpenAdvisor();
                }}
                className="mt-1 inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#F5C542] px-4 py-2.5 text-sm font-semibold text-[#090D16]"
              >
                Ask Advisor
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
