import { useMemo, useState } from 'react';
import { ExternalLink, FileText, Search } from 'lucide-react';
import type { MemorandumCircular } from '../types/chaplaincy';

interface CircularsArchiveProps {
  circulars: MemorandumCircular[];
  loading: boolean;
  highlighted: boolean;
  onInspectCircular: (mc: MemorandumCircular) => void;
}

type YearBucket = 'all' | '2026' | '2025' | '2024' | 'archive';

export function CircularsArchive({
  circulars,
  loading,
  highlighted,
  onInspectCircular,
}: CircularsArchiveProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState<YearBucket>('all');

  const filteredCirculars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return circulars.filter((mc) => {
      const yearNum = Number(mc.year);
      const matchesYear =
        yearFilter === 'all' ||
        (yearFilter === 'archive'
          ? !Number.isNaN(yearNum) && yearNum < 2024
          : String(mc.year) === yearFilter);

      if (!matchesYear) return false;
      if (!q) return true;

      return (
        (mc.doc_no || '').toLowerCase().includes(q) ||
        (mc.subject || '').toLowerCase().includes(q) ||
        String(mc.year || '').includes(q) ||
        (mc.date_issued || '').toLowerCase().includes(q)
      );
    });
  }, [circulars, searchQuery, yearFilter]);

  const yearTabs: { id: YearBucket; label: string }[] = [
    { id: 'all', label: 'All Years' },
    { id: '2026', label: '2026' },
    { id: '2025', label: '2025' },
    { id: '2024', label: '2024' },
    { id: 'archive', label: '2005–2023' },
  ];

  return (
    <section
      id="memorandum-circular"
      className="py-16 lg:py-20 bg-[#F8F7F4] border-b border-[#E4E1DA]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E4E1DA]">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9A6D1F]">
              Policy Repository · 2005 – 2026
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#0B1F3A]">
              Memorandum Circulars Registry
            </h2>
            <p className="mt-2 text-sm text-[#4B5563] max-w-xl">
              Official BJMP Chaplaincy Service directives and regional policy
              issuances synced with the central registry.
            </p>
          </div>

          <div className="text-xs font-mono text-[#6B7280] tabular-nums">
            Showing {filteredCirculars.length} of {circulars.length} issuances
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div
          className={`mt-8 bg-white rounded-lg border transition-all duration-300 ${
            highlighted
              ? 'border-[#0F3D7A] ring-2 ring-[#0F3D7A]/20'
              : 'border-[#E4E1DA]'
          }`}
        >
          <div className="p-5 sm:p-6 border-b border-[#E4E1DA] flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Year Segmented Filter */}
            <div
              role="tablist"
              aria-label="Filter Memorandum Circulars by Year"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F1EC] rounded-md self-start"
            >
              {yearTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={yearFilter === tab.id}
                  onClick={() => setYearFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    yearFilter === tab.id
                      ? 'bg-white text-[#0B1F3A] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by circular no., subject, or year..."
                aria-label="Search Memorandum Circulars"
                className="w-full pl-10 pr-4 py-2 text-sm bg-[#F8F7F4] border border-[#D4CFC5] rounded-md text-[#111827] placeholder:text-[#6B7280] focus:bg-white focus:border-[#0F3D7A] focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Archival Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E1DA] text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] bg-[#FAF9F7]">
                  <th className="py-3.5 pl-6 pr-4 whitespace-nowrap">Document No.</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Date Issued</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Year</th>
                  <th className="py-3.5 px-4">Subject / Policy Title</th>
                  <th className="py-3.5 pl-4 pr-6 text-right whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE6] text-sm">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-center text-sm text-[#6B7280]"
                    >
                      Loading Memorandum Circular records...
                    </td>
                  </tr>
                ) : filteredCirculars.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-10 text-center text-sm text-[#6B7280]"
                    >
                      No matching Memorandum Circular records found for the
                      current filter.
                    </td>
                  </tr>
                ) : (
                  filteredCirculars.map((mc) => (
                    <tr
                      key={mc.id}
                      className="hover:bg-[#FAF9F7] transition-colors"
                    >
                      <td className="py-4 pl-6 pr-4 font-mono text-xs font-semibold text-[#9A6D1F] whitespace-nowrap tabular-nums">
                        {mc.doc_no}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-[#4B5563] whitespace-nowrap tabular-nums">
                        {mc.date_issued}
                      </td>
                      <td className="py-4 px-4 font-mono text-xs font-medium text-[#0B1F3A] whitespace-nowrap tabular-nums">
                        {mc.year}
                      </td>
                      <td className="py-4 px-4 text-[#111827] font-medium max-w-xl">
                        {mc.subject}
                      </td>
                      <td className="py-4 pl-4 pr-6 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() => onInspectCircular(mc)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#0B1F3A] cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Details</span>
                          </button>
                          {mc.file_url && mc.file_url !== '#' && (
                            <a
                              href={mc.file_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D7A] hover:text-[#0B1F3A]"
                            >
                              <span>View PDF</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
