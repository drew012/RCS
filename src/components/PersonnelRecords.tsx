import { useMemo, useState } from 'react';
import { Download, ExternalLink, Lock, Plus, Search } from 'lucide-react';
import type {
  AarSubmission,
  SingleCarpetaSubmission,
  UserSession,
} from '../types/chaplaincy';
import {
  exportAarToCsv,
  exportSingleCarpetaToCsv,
} from '../services/supabaseService';

interface PersonnelRecordsProps {
  session: UserSession | null;
  aarRecords: AarSubmission[];
  scRecords: SingleCarpetaSubmission[];
  loading: boolean;
  onOpenAuth: () => void;
  onOpenAar: () => void;
  onOpenCompliance: () => void;
}

export function PersonnelRecords({
  session,
  aarRecords,
  scRecords,
  loading,
  onOpenAuth,
  onOpenAar,
  onOpenCompliance,
}: PersonnelRecordsProps) {
  const [activeTab, setActiveTab] = useState<'aar' | 'sc'>('aar');
  const [searchQuery, setSearchQuery] = useState('');
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const filteredAar = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return aarRecords;
    return aarRecords.filter(
      (r) =>
        (r.jail_unit || '').toLowerCase().includes(q) ||
        (r.fullname_rank || '').toLowerCase().includes(q) ||
        (r.submitted_by || '').toLowerCase().includes(q) ||
        (r.activity_type || '').toLowerCase().includes(q) ||
        (r.sender_name || '').toLowerCase().includes(q) ||
        (r.activity_date || '').includes(q)
    );
  }, [aarRecords, searchQuery]);

  const filteredSc = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return scRecords;
    return scRecords.filter(
      (s) =>
        (s.jail_unit || '').toLowerCase().includes(q) ||
        (s.submitted_by || '').toLowerCase().includes(q) ||
        (s.weekly_covered || '').toLowerCase().includes(q) ||
        (s.date_submitted || '').includes(q)
    );
  }, [scRecords, searchQuery]);

  const handleExport = () => {
    if (activeTab === 'aar') {
      if (filteredAar.length === 0) {
        setExportNotice('No AAR records available to export.');
        return;
      }
      exportAarToCsv(filteredAar);
      setExportNotice(`Exported ${filteredAar.length} AAR records to CSV.`);
    } else {
      if (filteredSc.length === 0) {
        setExportNotice('No Single Carpeta records available to export.');
        return;
      }
      exportSingleCarpetaToCsv(filteredSc);
      setExportNotice(
        `Exported ${filteredSc.length} Single Carpeta records to CSV.`
      );
    }
    window.setTimeout(() => setExportNotice(null), 3500);
  };

  const isAdmin = session?.role === 'admin';

  return (
    <section
      id="personnel-records"
      className="py-16 lg:py-20 bg-white border-b border-[#E4E1DA]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4E1DA]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6D1F]">
              {session
                ? isAdmin
                  ? 'Regional Admin Master Database'
                  : `Unit Personnel Registry · ${session.username}`
                : 'Unit Submissions & Registry'}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
              {session ? 'Personnel Records' : 'Submitted Reports & Personnel Records'}
            </h2>
            <p className="mt-2 text-sm text-[#4B5563] max-w-2xl">
              {session
                ? isAdmin
                  ? 'Displaying After Activity Reports and Single Carpeta compliance entries across all registered NCR units.'
                  : 'Verified After Activity Reports and Single Carpeta compliance submissions filed under your personnel account.'
                : 'Recent public Values Focus activity logs across NCR facilities. Sign in with your officer or regional admin account to manage full personnel records and export CSV reports.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {session ? (
              <>
                <button
                  type="button"
                  onClick={activeTab === 'aar' ? onOpenAar : onOpenCompliance}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#0F3D7A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>
                    {activeTab === 'aar' ? 'Submit AAR' : 'Log Single Carpeta'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-white border border-[#D4CFC5] rounded-md hover:border-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#0F3D7A]" />
                  <span>Export CSV</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#0B1F3A] rounded-md hover:bg-[#0F3D7A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Sign In to Access Full Personnel Database</span>
              </button>
            )}
          </div>
        </div>

        {exportNotice && (
          <div
            role="status"
            className="mt-5 px-4 py-2.5 text-xs font-medium text-[#0B1F3A] bg-[#F3F1EC] border border-[#D4CFC5] rounded-md"
          >
            {exportNotice}
          </div>
        )}

        {/* Controls & Table Card */}
        <div className="mt-8 bg-white rounded-lg border border-[#E4E1DA]">
          <div className="p-5 sm:p-6 border-b border-[#E4E1DA] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Personnel Records Category"
              className="inline-flex items-center gap-1 p-1 bg-[#F3F1EC] rounded-md self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'aar'}
                onClick={() => setActiveTab('aar')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'aar'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#0B1F3A]'
                }`}
              >
                After Activity Reports ({filteredAar.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'sc'}
                onClick={() => setActiveTab('sc')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'sc'
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#0B1F3A]'
                }`}
              >
                Single Carpeta ({filteredSc.length})
              </button>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by jail unit, rank, or date..."
                aria-label="Filter personnel records"
                className="w-full pl-10 pr-4 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md text-[#111827] placeholder:text-[#6B7280] focus:bg-white focus:border-[#0F3D7A] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {activeTab === 'aar' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E4E1DA] text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] bg-[#FAF9F7]">
                    <th className="py-3.5 pl-6 pr-4 whitespace-nowrap">
                      Date Conducted
                    </th>
                    <th className="py-3.5 px-4 whitespace-nowrap">Jail Unit</th>
                    <th className="py-3.5 px-4 whitespace-nowrap">
                      Rank &amp; Full Name
                    </th>
                    <th className="py-3.5 px-4">Values Focus</th>
                    <th className="py-3.5 px-4">Subject / Account</th>
                    <th className="py-3.5 pl-4 pr-6 text-right whitespace-nowrap">
                      Attachment
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE6] text-sm">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-10 text-center text-[#6B7280]"
                      >
                        Loading AAR records...
                      </td>
                    </tr>
                  ) : filteredAar.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-10 text-center text-[#6B7280]"
                      >
                        No After Activity Reports match your search.
                      </td>
                    </tr>
                  ) : (
                    filteredAar.map((r) => (
                      <tr
                        key={r.id}
                        className="hover:bg-[#FAF9F7] transition-colors"
                      >
                        <td className="py-4 pl-6 pr-4 font-mono text-xs text-[#4B5563] whitespace-nowrap tabular-nums">
                          {r.activity_date}
                        </td>
                        <td className="py-4 px-4 font-semibold text-[#0B1F3A]">
                          {r.jail_unit}
                        </td>
                        <td className="py-4 px-4 text-xs font-medium text-[#111827] whitespace-nowrap">
                          {r.fullname_rank}
                        </td>
                        <td className="py-4 px-4 text-xs text-[#374151] max-w-xs">
                          {r.activity_type}
                        </td>
                        <td className="py-4 px-4 text-xs text-[#374151]">
                          <span className="block font-medium text-[#111827]">
                            {r.sender_name}
                          </span>
                          {r.submitted_by && (
                            <span className="block text-[11px] text-[#6B7280]">
                              Account: {r.submitted_by}
                            </span>
                          )}
                        </td>
                        <td className="py-4 pl-4 pr-6 text-right whitespace-nowrap">
                          {r.file_url ? (
                            <a
                              href={r.file_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D7A] hover:text-[#0B1F3A]"
                            >
                              <span>View File</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <span className="text-xs text-[#6B7280]">Filed</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E4E1DA] text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] bg-[#FAF9F7]">
                    <th className="py-3.5 pl-6 pr-4 whitespace-nowrap">
                      Date Submitted
                    </th>
                    <th className="py-3.5 px-4 whitespace-nowrap">Jail Unit</th>
                    <th className="py-3.5 px-4 whitespace-nowrap">
                      Weekly Covered
                    </th>
                    <th className="py-3.5 px-4 text-right whitespace-nowrap">
                      Population
                    </th>
                    <th className="py-3.5 px-4 text-right whitespace-nowrap">
                      Encoded This Week
                    </th>
                    <th className="py-3.5 pl-4 pr-6 text-right whitespace-nowrap">
                      Remaining PDL
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE6] text-sm">
                  {loading ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-10 text-center text-[#6B7280]"
                      >
                        Loading Single Carpeta records...
                      </td>
                    </tr>
                  ) : filteredSc.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-10 text-center text-[#6B7280]"
                      >
                        No Single Carpeta compliance records found.
                      </td>
                    </tr>
                  ) : (
                    filteredSc.map((s) => (
                      <tr
                        key={s.id}
                        className="hover:bg-[#FAF9F7] transition-colors"
                      >
                        <td className="py-4 pl-6 pr-4 font-mono text-xs text-[#4B5563] whitespace-nowrap tabular-nums">
                          {s.date_submitted}
                        </td>
                        <td className="py-4 px-4">
                          <span className="block font-semibold text-[#0B1F3A]">
                            {s.jail_unit}
                          </span>
                          {s.submitted_by && (
                            <span className="block text-[11px] text-[#6B7280]">
                              Account: {s.submitted_by}
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-xs text-[#374151] whitespace-nowrap">
                          {s.weekly_covered}
                        </td>
                        <td className="py-4 px-4 text-right font-mono text-xs text-[#111827] tabular-nums">
                          {s.jail_population.toLocaleString()}
                        </td>
                        <td className="py-4 px-4 text-right font-mono text-xs text-[#0F3D7A] font-medium tabular-nums">
                          {s.encoded_this_week.toLocaleString()}
                        </td>
                        <td className="py-4 pl-4 pr-6 text-right font-mono text-xs font-semibold tabular-nums">
                          {s.remaining_pdl === 0 ? (
                            <span className="text-[#14532D]">0 · Complete</span>
                          ) : (
                            <span className="text-[#991B1B]">
                              {s.remaining_pdl.toLocaleString()} Pending
                            </span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
