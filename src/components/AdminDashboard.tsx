import {Pencil, Plus, RotateCcw, Trash2, X} from 'lucide-react';
import {useState} from 'react';
import {formatUsd} from '../data/defaultSites';
import type {LeadRecord, SiteListing} from '../types';

interface AdminDashboardProps {
  sites: SiteListing[];
  leads: LeadRecord[];
  onSaveSite: (site: SiteListing) => void;
  onDeleteSite: (id: number) => void;
  onDeleteLead: (id: string) => void;
  onResetDefaults: () => void;
  onLogout: () => void;
}

interface FormState {
  id: number | null;
  name: string;
  cat: string;
  price: string;
  tags: string;
  desc: string;
  image: string;
}

const EMPTY_FORM: FormState = {
  id: null,
  name: '',
  cat: '',
  price: '',
  tags: '',
  desc: '',
  image: '',
};

export function AdminDashboard({
  sites,
  leads,
  onSaveSite,
  onDeleteSite,
  onDeleteLead,
  onResetDefaults,
  onLogout,
}: AdminDashboardProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  function openNewForm() {
    setForm(EMPTY_FORM);
    setFormError('');
    setFormOpen(true);
  }

  function openEditForm(site: SiteListing) {
    setForm({
      id: site.id,
      name: site.name,
      cat: site.cat,
      price: String(site.price),
      tags: site.tags,
      desc: site.desc,
      image: site.image || '',
    });
    setFormError('');
    setFormOpen(true);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const name = form.name.trim();
    const cat = form.cat.trim();
    const priceNum = Number(form.price);
    const desc = form.desc.trim();

    if (!name) {
      setFormError('Website name is required.');
      return;
    }
    if (!cat) {
      setFormError('Category is required.');
      return;
    }
    if (!Number.isFinite(priceNum) || priceNum < 0) {
      setFormError('Enter a valid price in USD.');
      return;
    }

    const existing = form.id ? sites.find((s) => s.id === form.id) : undefined;
    onSaveSite({
      id: form.id ?? Date.now(),
      name,
      cat,
      price: priceNum,
      tags: form.tags.trim(),
      desc: desc || `${cat} website ready for same-day handover.`,
      image: form.image.trim() || existing?.image,
      turnaround: existing?.turnaround || 'Same-day handover',
      highlights: existing?.highlights,
    });

    setFormOpen(false);
    setForm(EMPTY_FORM);
    setFormError('');
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
      <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-[#F5C542]">Management</p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white">
            SiteVault admin dashboard
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={openNewForm}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#F5C542] px-4 py-2.5 text-sm font-semibold text-[#090D16] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FFD75E]"
          >
            <Plus className="h-4 w-4" />
            <span>Add website</span>
          </button>
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Restore defaults</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="cursor-pointer rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-slate-500 hover:text-white"
          >
            Log out
          </button>
        </div>
      </div>

      {/* Summary metrics */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-[#101726] p-5">
          <p className="text-xs font-medium text-slate-400">Active listings</p>
          <p className="mt-2 font-mono text-2xl font-bold text-white tabular-nums">
            {sites.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#101726] p-5">
          <p className="text-xs font-medium text-slate-400">
            Advisor customer requests
          </p>
          <p className="mt-2 font-mono text-2xl font-bold text-white tabular-nums">
            {leads.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#101726] p-5">
          <p className="text-xs font-medium text-slate-400">Catalog range</p>
          <p className="mt-2 font-mono text-2xl font-bold text-[#F5C542] tabular-nums">
            {sites.length > 0
              ? formatUsd(Math.min(...sites.map((s) => s.price)))
              : '$0'}
          </p>
        </div>
      </div>

      {/* Listings Table */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-semibold text-white">
          Listings
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#101726]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                <th className="px-5 py-3.5">Name</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Price (USD)</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {sites.map((site) => (
                <tr key={site.id} className="hover:bg-slate-900/40">
                  <td className="px-5 py-3.5 font-medium text-white">
                    {site.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-300">{site.cat}</td>
                  <td className="px-5 py-3.5 font-mono text-[#F5C542] tabular-nums">
                    {formatUsd(site.price)}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditForm(site)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>

                      {confirmDeleteId === site.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteSite(site.id);
                              setConfirmDeleteId(null);
                            }}
                            className="cursor-pointer rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-500"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="cursor-pointer rounded-md border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(site.id)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-red-300 transition-colors hover:border-red-500/60 hover:bg-red-950/30"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {sites.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-sm text-slate-400"
                  >
                    No website listings yet. Click &ldquo;Add website&rdquo; to
                    create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Customer Requests Table */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-semibold text-white">
          Customer requests from the AI assistant
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#101726]">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Customer needs</th>
                <th className="px-5 py-3.5">Suggested site</th>
                <th className="px-5 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {leads.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-sm text-slate-400"
                  >
                    No requests recorded yet.
                  </td>
                </tr>
              ) : (
                leads
                  .slice()
                  .reverse()
                  .map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-900/40">
                      <td className="px-5 py-3.5 font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap">
                        {lead.date}
                      </td>
                      <td className="px-5 py-3.5 text-slate-200">
                        {lead.needs}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-[#F5C542]">
                        {lead.site}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteLead(lead.id)}
                          className="cursor-pointer rounded-md border border-slate-700 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                        >
                          Dismiss
                        </button>
                      </td>
                    </tr>
                  ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add / Edit Website Modal */}
      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-form-title"
          onClick={() => setFormOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-800 bg-[#101726] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3
                id="site-form-title"
                className="font-display text-lg font-bold text-white"
              >
                {form.id ? 'Edit website' : 'Add website'}
              </h3>
              <button
                type="button"
                aria-label="Close form"
                onClick={() => setFormOpen(false)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="site-name"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Website name
                </label>
                <input
                  id="site-name"
                  type="text"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, name: e.target.value}))
                  }
                  placeholder="e.g. Boutique Hotel Booking Site"
                  className="w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5C542] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="site-cat"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Category
                  </label>
                  <input
                    id="site-cat"
                    type="text"
                    value={form.cat}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, cat: e.target.value}))
                    }
                    placeholder="e.g. Restaurant, E-commerce"
                    className="w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5C542] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="site-price"
                    className="mb-1 block text-xs font-medium text-slate-300"
                  >
                    Price (USD)
                  </label>
                  <input
                    id="site-price"
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, price: e.target.value}))
                    }
                    placeholder="120"
                    className="w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5C542] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="site-tags"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Features (comma separated)
                </label>
                <input
                  id="site-tags"
                  type="text"
                  value={form.tags}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, tags: e.target.value}))
                  }
                  placeholder="Menu page, Online booking, Gallery, Mobile ready"
                  className="w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5C542] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="site-image"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Preview image URL (optional)
                </label>
                <input
                  id="site-image"
                  type="text"
                  value={form.image}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, image: e.target.value}))
                  }
                  placeholder="Leave blank to use architectural wireframe preview"
                  className="w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5C542] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="site-desc"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Description
                </label>
                <textarea
                  id="site-desc"
                  rows={3}
                  value={form.desc}
                  onChange={(e) =>
                    setForm((prev) => ({...prev, desc: e.target.value}))
                  }
                  placeholder="Describe what is built and ready for launch..."
                  className="w-full rounded-lg border border-slate-700 bg-[#090D16] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#F5C542] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-400">
                  {formError}
                </p>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 cursor-pointer rounded-lg bg-[#F5C542] px-4 py-2.5 text-sm font-semibold text-[#090D16] transition-colors hover:bg-[#FFD75E]"
                >
                  Save website
                </button>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="cursor-pointer rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
