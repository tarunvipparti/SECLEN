'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  List,
  Play,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  ENCYCLOPEDIA_COUNT_BY_DOMAIN,
  ENCYCLOPEDIA_DOMAINS,
  ENCYCLOPEDIA_TOPICS,
  EncyclopediaEntry,
} from '@/lib/encyclopedia';
import { ROLES, RoleId } from '@/lib/types';

type TextScale = 'normal' | 'large' | 'xlarge';

const STORAGE_READ_IDS = 'seclens.encyclopediaRead.v1';

const TEXT_SCALE_CLASSES: Record<TextScale, { body: string; lead: string }> = {
  normal: { body: 'text-[15px] leading-[1.72]', lead: 'text-[15.5px] leading-[1.68]' },
  large: { body: 'text-[17px] leading-[1.78]', lead: 'text-[17.5px] leading-[1.72]' },
  xlarge: { body: 'text-[18.5px] leading-[1.82]', lead: 'text-[19px] leading-[1.76]' },
};

const PAGE_SIZE = 36;

interface EncyclopediaLibraryProps {
  studioTopicCount: number;
  onGenerateBriefing: (topicTitle: string, roleId: RoleId) => void;
  onJumpToTools: () => void;
}

export function EncyclopediaLibrary({
  studioTopicCount,
  onGenerateBriefing,
  onJumpToTools,
}: EncyclopediaLibraryProps) {
  const [domain, setDomain] = useState<string>('All');
  const [roleFilter, setRoleFilter] = useState<RoleId | 'all'>('all');
  const [difficulty, setDifficulty] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [textScale, setTextScale] = useState<TextScale>('normal');
  const [continuousMode, setContinuousMode] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);
  const [selectedId, setSelectedId] = useState<string>(ENCYCLOPEDIA_TOPICS[0].id);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_READ_IDS);
        if (saved) setReadIds(JSON.parse(saved));
      } catch {
        // Ignore unavailable localStorage
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const persistRead = (next: string[]) => {
    setReadIds(next);
    try {
      localStorage.setItem(STORAGE_READ_IDS, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const toggleRead = (id: string) => {
    if (readIds.includes(id)) {
      persistRead(readIds.filter((x) => x !== id));
    } else {
      persistRead([...readIds, id]);
    }
  };

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ENCYCLOPEDIA_TOPICS.filter((entry) => {
      if (domain !== 'All' && entry.domain !== domain) return false;
      if (roleFilter !== 'all' && entry.roleId !== roleFilter) return false;
      if (difficulty !== 'All' && entry.difficulty !== difficulty) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.domain.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.readableText.toLowerCase().includes(q) ||
        entry.defenseView.toLowerCase().includes(q) ||
        entry.keyTerms.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [domain, roleFilter, difficulty, search]);

  const activeIndex = Math.max(
    0,
    filteredEntries.findIndex((e) => e.id === selectedId)
  );
  const activeEntry: EncyclopediaEntry | undefined =
    filteredEntries[activeIndex] || filteredEntries[0];

  const displayedList = useMemo(
    () => filteredEntries.slice(0, visibleLimit),
    [filteredEntries, visibleLimit]
  );

  const hasActiveFilters =
    domain !== 'All' || roleFilter !== 'all' || difficulty !== 'All' || search.trim() !== '';

  const resetFilters = () => {
    setDomain('All');
    setRoleFilter('all');
    setDifficulty('All');
    setSearch('');
    setVisibleLimit(PAGE_SIZE);
  };

  const handleCopyArticle = async (entry: EncyclopediaEntry) => {
    const formatted = [
      entry.title,
      `${entry.domain} · ${entry.difficulty}`,
      '',
      entry.summary,
      '',
      'Plain-English Explanation:',
      entry.readableText,
      '',
      'Ethical Hacking & Risk View:',
      entry.attackView,
      '',
      'Defender & Blue Team Guidance:',
      entry.defenseView,
      '',
      `Key Terms: ${entry.keyTerms.join(', ')}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(entry.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === entry.id ? null : prev));
      }, 1600);
    } catch {
      // Clipboard blocked
    }
  };

  const handlePrevNext = (delta: number) => {
    if (filteredEntries.length === 0) return;
    const nextIdx = (activeIndex + delta + filteredEntries.length) % filteredEntries.length;
    setSelectedId(filteredEntries[nextIdx].id);
  };

  const scale = TEXT_SCALE_CLASSES[textScale];
  const readCount = readIds.filter((id) =>
    ENCYCLOPEDIA_TOPICS.some((t) => t.id === id)
  ).length;
  const totalCombined = ENCYCLOPEDIA_TOPICS.length + studioTopicCount;

  return (
    <section
      id="encyclopedia"
      className="scroll-mt-20 bg-[#F8FAFC] border-t border-slate-200 py-14 sm:py-16"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-slate-200">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-500 font-mono tabular-nums">
              {ENCYCLOPEDIA_TOPICS.length} Readable Articles · {ENCYCLOPEDIA_DOMAINS.length} Domains ·{' '}
              {totalCombined} Total Topics with Interactive Studio
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Complete Cybersecurity Reading Library
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-[68ch]">
              Browse every core concept across modern cybersecurity, ethical hacking, cloud,
              cryptography, detection, forensics, GRC, and AI security—written in clear,
              approachable text ready to read straight through or open as a full in-depth explanation.
            </p>
            <div className="mt-3">
              <Link
                href="/topics"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-blue-800 underline underline-offset-4"
              >
                <span>Open A–Z Topic Directory ({ENCYCLOPEDIA_TOPICS.length} standalone pages)</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleLimit(PAGE_SIZE);
              }}
              placeholder={`Search all ${ENCYCLOPEDIA_TOPICS.length} articles…`}
              aria-label="Search cybersecurity encyclopedia"
              className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
        </div>

        {/* Filters + Reading Comfort Controls */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Domain Select */}
            <label className="sr-only" htmlFor="encyclopedia-domain">
              Filter by domain
            </label>
            <select
              id="encyclopedia-domain"
              value={domain}
              onChange={(e) => {
                setDomain(e.target.value);
                setVisibleLimit(PAGE_SIZE);
              }}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 cursor-pointer"
            >
              <option value="All">
                All {ENCYCLOPEDIA_DOMAINS.length} Domains ({ENCYCLOPEDIA_TOPICS.length})
              </option>
              {ENCYCLOPEDIA_DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d} ({ENCYCLOPEDIA_COUNT_BY_DOMAIN[d] || 0})
                </option>
              ))}
            </select>

            {/* Role Select */}
            <label className="sr-only" htmlFor="encyclopedia-role">
              Filter by security role
            </label>
            <select
              id="encyclopedia-role"
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value as RoleId | 'all');
                setVisibleLimit(PAGE_SIZE);
              }}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 cursor-pointer"
            >
              <option value="all">All Security Roles</option>
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>

            {/* Difficulty Select */}
            <label className="sr-only" htmlFor="encyclopedia-difficulty">
              Filter by difficulty
            </label>
            <select
              id="encyclopedia-difficulty"
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value);
                setVisibleLimit(PAGE_SIZE);
              }}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 cursor-pointer"
            >
              <option value="All">All Levels</option>
              <option value="Foundational">Foundational</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            {/* View Toggle: Reader vs Continuous Textbook Stream */}
            <button
              type="button"
              onClick={() => setContinuousMode((m) => !m)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                continuousMode
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
              }`}
            >
              {continuousMode ? (
                <>
                  <List className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Split Reader</span>
                </>
              ) : (
                <>
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Read All Text</span>
                </>
              )}
            </button>

            {/* Reading Size Control */}
            <div
              className="flex items-center gap-0.5 p-0.5 bg-slate-200/80 rounded-lg ml-auto"
              role="group"
              aria-label="Reading text size"
            >
              {(
                [
                  { id: 'normal', label: 'A' },
                  { id: 'large', label: 'A+' },
                  { id: 'xlarge', label: 'A++' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTextScale(opt.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    textScale === opt.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-mono tabular-nums">
            <span>
              Showing {filteredEntries.length} matching article
              {filteredEntries.length === 1 ? '' : 's'} · {readCount} / {ENCYCLOPEDIA_TOPICS.length} read
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 font-sans text-slate-600 hover:text-slate-900 font-medium cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filteredEntries.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center space-y-3">
            <p className="text-sm text-slate-600">
              No encyclopedia articles match those filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Show all {ENCYCLOPEDIA_TOPICS.length} articles</span>
            </button>
          </div>
        ) : continuousMode ? (
          /* Continuous Textbook-Style Readable Stream */
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 max-w-4xl mx-auto">
              {displayedList.map((entry, idx) => {
                const isRead = readIds.includes(entry.id);
                const role = ROLES.find((r) => r.id === entry.roleId);
                return (
                  <article
                    key={entry.id}
                    className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                      <div>
                        <div className="text-[11px] font-mono text-slate-500 tabular-nums">
                          {String(idx + 1).padStart(3, '0')} · {entry.domain} · {entry.difficulty} ·{' '}
                          {role?.shortTitle}
                        </div>
                        <h3 className="mt-1.5 text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                          {entry.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleRead(entry.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isRead
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isRead ? 'Read' : 'Mark Read'}</span>
                      </button>
                    </div>

                    <p className={`${scale.lead} font-medium text-slate-900 max-w-[68ch]`}>
                      {entry.summary}
                    </p>
                    <p className={`${scale.body} text-slate-700 max-w-[68ch]`}>
                      {entry.readableText}
                    </p>

                    <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="rounded-lg bg-red-50/40 border border-red-100 p-4">
                        <div className="text-xs font-semibold text-red-900 mb-1">
                          Risk / Ethical Assessment View
                        </div>
                        <p className="text-slate-700 leading-relaxed">{entry.attackView}</p>
                      </div>
                      <div className="rounded-lg bg-teal-50/40 border border-teal-100 p-4">
                        <div className="text-xs font-semibold text-teal-900 mb-1">
                          Defense & Prevention View
                        </div>
                        <p className="text-slate-700 leading-relaxed">{entry.defenseView}</p>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="font-mono">
                        Key terms: {entry.keyTerms.join(' · ')}
                      </span>
                      <div className="flex items-center gap-4">
                        <Link
                          href={`/topics/${entry.id}`}
                          className="inline-flex items-center gap-1 text-slate-900 hover:text-[#1D4ED8] font-semibold"
                        >
                          <span>Full Explanation</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => onGenerateBriefing(entry.title, entry.roleId)}
                          className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:text-blue-800 font-semibold cursor-pointer"
                        >
                          <Play className="w-3 h-3" aria-hidden="true" />
                          <span>Build Video Briefing</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredEntries.length > visibleLimit && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleLimit((n) => n + PAGE_SIZE)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  Load {Math.min(PAGE_SIZE, filteredEntries.length - visibleLimit)} more articles (
                  {filteredEntries.length - visibleLimit} remaining)
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Split Editorial Index + Comfortable Reading Pane */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Topic Index */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                <span>
                  {displayedList.length} of {filteredEntries.length} listed
                </span>
                <span>Click to read</span>
              </div>

              <div className="divide-y divide-slate-100 max-h-[700px] overflow-y-auto subtle-scroll">
                {displayedList.map((entry, idx) => {
                  const isActive = activeEntry?.id === entry.id;
                  const isRead = readIds.includes(entry.id);
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedId(entry.id)}
                      className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div
                          className={`text-[11px] font-mono tabular-nums ${
                            isActive ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {String(idx + 1).padStart(3, '0')} · {entry.domain} · {entry.difficulty}
                        </div>
                        <div className="mt-1 text-sm font-semibold leading-snug">
                          {entry.title}
                        </div>
                        <p
                          className={`mt-1 text-xs leading-relaxed line-clamp-2 ${
                            isActive ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {entry.summary}
                        </p>
                      </div>
                      {isRead && (
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isActive ? 'text-emerald-400' : 'text-emerald-600'
                          }`}
                          aria-label="Read"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {filteredEntries.length > visibleLimit && (
                <div className="p-3 bg-slate-50 border-t border-slate-200 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((n) => n + PAGE_SIZE)}
                    className="w-full py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                  >
                    Load {Math.min(PAGE_SIZE, filteredEntries.length - visibleLimit)} more (
                    {filteredEntries.length - visibleLimit} remaining)
                  </button>
                </div>
              )}
            </div>

            {/* Right Comfortable Reading Pane */}
            {activeEntry && (
              <article className="lg:col-span-7 lg:sticky lg:top-24 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                {/* Article Meta & Quick Controls */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200">
                  <div className="min-w-0 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-800">{activeEntry.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {ROLES.find((r) => r.id === activeEntry.roleId)?.shortTitle}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeEntry.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {activeIndex + 1} / {filteredEntries.length}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl sm:text-[28px] font-bold text-slate-900 leading-tight tracking-tight">
                      {activeEntry.title}
                    </h3>
                    <p className={`mt-2.5 ${scale.lead} text-slate-600 max-w-[65ch]`}>
                      {activeEntry.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyArticle(activeEntry)}
                      aria-label="Copy article text"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:border-slate-400 rounded-lg cursor-pointer"
                    >
                      {copiedId === activeEntry.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedId === activeEntry.id ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleRead(activeEntry.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        readIds.includes(activeEntry.id)
                          ? 'bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-800'
                          : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{readIds.includes(activeEntry.id) ? 'Read' : 'Mark Read'}</span>
                    </button>
                  </div>
                </div>

                {/* Main Plain-English Readable Prose */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Clear Explanation
                  </h4>
                  <p className={`${scale.body} text-slate-800 max-w-[68ch]`}>
                    {activeEntry.readableText}
                  </p>
                </div>

                {/* Two Perspectives: Ethical Assessment vs Defense */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-red-50/50 border border-red-200/70 p-4 sm:p-5 space-y-2">
                    <h4 className="text-xs font-semibold text-red-900">
                      Ethical Hacking & Risk Perspective
                    </h4>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {activeEntry.attackView}
                    </p>
                  </div>
                  <div className="rounded-xl bg-teal-50/50 border border-teal-200/70 p-4 sm:p-5 space-y-2">
                    <h4 className="text-xs font-semibold text-teal-900">
                      Defender & Blue Team Guidance
                    </h4>
                    <p className="text-sm text-slate-800 leading-relaxed">
                      {activeEntry.defenseView}
                    </p>
                  </div>
                </div>

                {/* Key Vocabulary */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-xs">
                  <span className="font-semibold text-slate-900">Key terms:</span>
                  <span className="font-mono text-slate-600">
                    {activeEntry.keyTerms.join(' · ')}
                  </span>
                </div>

                {/* Actions + Sequential Chapter Navigation */}
                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePrevNext(-1)}
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePrevNext(1)}
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                    >
                      <span>Next Article</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/topics/${activeEntry.id}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Read Full Explanation</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={onJumpToTools}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 underline underline-offset-4 cursor-pointer"
                    >
                      Related tools
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onGenerateBriefing(activeEntry.title, activeEntry.roleId)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Create Video Briefing</span>
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
