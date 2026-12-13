import {useEffect, useState} from 'react';
import {AdminDashboard} from './components/AdminDashboard';
import {AdminLoginModal} from './components/AdminLoginModal';
import {AdvisorWidget} from './components/AdvisorWidget';
import {CatalogSection} from './components/CatalogSection';
import {Footer} from './components/Footer';
import {Hero} from './components/Hero';
import {Navbar} from './components/Navbar';
import {ProcessSection} from './components/ProcessSection';
import {SiteDetailModal} from './components/SiteDetailModal';
import {DEFAULT_SITES} from './data/defaultSites';
import type {LeadRecord, SiteListing} from './types';

const SITES_STORAGE_KEY = 'sv_sites';
const LEADS_STORAGE_KEY = 'sv_leads';
const CURRENCY_MIGRATION_KEY = 'sv_currency';

const LEGACY_KES_TO_USD: Record<number, {oldPrice: number; newPrice: number}> = {
  1: {oldPrice: 15000, newPrice: 120},
  2: {oldPrice: 25000, newPrice: 195},
  3: {oldPrice: 8000, newPrice: 65},
  4: {oldPrice: 20000, newPrice: 155},
};

function loadStoredSites(): SiteListing[] {
  try {
    const raw = localStorage.getItem(SITES_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(CURRENCY_MIGRATION_KEY, 'USD');
      return DEFAULT_SITES;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(CURRENCY_MIGRATION_KEY, 'USD');
      return DEFAULT_SITES;
    }

    if (localStorage.getItem(CURRENCY_MIGRATION_KEY) !== 'USD') {
      const migrated = parsed.map((item: SiteListing) => {
        const legacy = LEGACY_KES_TO_USD[item.id];
        if (legacy && item.price === legacy.oldPrice) {
          return {...item, price: legacy.newPrice};
        }
        return item;
      });
      localStorage.setItem(CURRENCY_MIGRATION_KEY, 'USD');
      return migrated;
    }

    return parsed;
  } catch {
    return DEFAULT_SITES;
  }
}

function loadStoredLeads(): LeadRecord[] {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [sites, setSites] = useState<SiteListing[]>(loadStoredSites);
  const [leads, setLeads] = useState<LeadRecord[]>(loadStoredLeads);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [inspectedSite, setInspectedSite] = useState<SiteListing | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SITES_STORAGE_KEY, JSON.stringify(sites));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [sites]);

  useEffect(() => {
    try {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [leads]);

  // Ensure canonical & Open Graph URLs resolve cleanly to the active domain.
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', canonicalUrl);
    }
  }, []);

  function handleSaveSite(updated: SiteListing) {
    setSites((prev) => {
      const exists = prev.some((s) => s.id === updated.id);
      if (exists) {
        return prev.map((s) => (s.id === updated.id ? updated : s));
      }
      return [...prev, updated];
    });
  }

  function handleDeleteSite(id: number) {
    setSites((prev) => prev.filter((s) => s.id !== id));
  }

  function handleRecordLead(lead: LeadRecord) {
    setLeads((prev) => [...prev, lead]);
  }

  function handleDeleteLead(id: string) {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }

  function handleResetDefaults() {
    setSites(DEFAULT_SITES);
  }

  function handleOpenAdmin() {
    if (isAdmin) return;
    setLoginOpen(true);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#090D16] text-slate-100">
      <Navbar
        isAdminView={isAdmin}
        onOpenAdmin={handleOpenAdmin}
        onExitAdmin={() => setIsAdmin(false)}
        onOpenAdvisor={() => setAdvisorOpen(true)}
      />

      {isAdmin ? (
        <div className="flex-1">
          <AdminDashboard
            sites={sites}
            leads={leads}
            onSaveSite={handleSaveSite}
            onDeleteSite={handleDeleteSite}
            onDeleteLead={handleDeleteLead}
            onResetDefaults={handleResetDefaults}
            onLogout={() => setIsAdmin(false)}
          />
        </div>
      ) : (
        <main className="flex-1">
          <Hero
            totalSites={sites.length}
            onOpenAdvisor={() => setAdvisorOpen(true)}
          />
          <CatalogSection
            sites={sites}
            onInspectSite={(site) => setInspectedSite(site)}
          />
          <ProcessSection />
        </main>
      )}

      <Footer onOpenAdmin={handleOpenAdmin} />

      {!isAdmin && (
        <AdvisorWidget
          open={advisorOpen}
          onToggle={(next) =>
            setAdvisorOpen((prev) => (typeof next === 'boolean' ? next : !prev))
          }
          sites={sites}
          onRecordLead={handleRecordLead}
        />
      )}

      <SiteDetailModal
        site={inspectedSite}
        onClose={() => setInspectedSite(null)}
      />

      <AdminLoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={() => {
          setLoginOpen(false);
          setIsAdmin(true);
        }}
      />
    </div>
  );
}
