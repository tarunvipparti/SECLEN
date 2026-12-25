'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  CATALOG_TOPICS,
  ENCYCLOPEDIA_COUNT_BY_DOMAIN,
  ENCYCLOPEDIA_DOMAINS,
  LEVEL_COUNTS,
  ROLE_COUNTS,
  TRACK_COUNTS,
  TopicLevel,
  TopicTrack,
} from '@/lib/encyclopedia';
import { ROLES, RoleId } from '@/lib/types';
import { PWAInstallButton } from './PWAInstallButton';

const STORAGE_BOOKMARKS = 'seclens.topicBookmarks.v1';
const STORAGE_READ_IDS = 'seclens.encyclopediaRead.v1';
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const TRACKS: TopicTrack[] = ['Offensive', 'Defensive', 'Engineering', 'Governance'];
const LEVELS: TopicLevel[] = ['Beginner', 'Intermediate', 'Advanced', 'Professional'];
const PAGE_SIZE = 60;

type SortMode = 'alpha' | 'level' | 'catalog';

const LEVEL_ORDER: Record<TopicLevel, number> = {
  Beginner: 0,
  Intermediate: 1,
  Advanced: 2,
  Professional: 3,
};

export function TopicDirectoryClient() {
  const [search, setSearch] = useState('');
  const [activeLetter, setActiveLetter] = useState<string>('ALL');
  const [activeTrack, setActiveTrack] = useState<TopicTrack | 'ALL'>('ALL');
  const [activeDomain, setActiveDomain] = useState<string>('ALL');
  const [activeRole, setActiveRole] = useState<RoleId | 'ALL'>('ALL');
  const [activeLevel, setActiveLevel] = useState<TopicLevel | 'ALL'>('ALL');
  const [sortMode, setSortMode] = useState<SortMode>('alpha');
  const [savedOnly, setSavedOnly] = useState(false);
  const [completedOnly, setCompletedOnly] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [readIds, setReadIds] = useState<string[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedBm = localStorage.getItem(STORAGE_BOOKMARKS);
        const savedRead = localStorage.getItem(STORAGE_READ_IDS);
        if (savedBm) setBookmarkedIds(JSON.parse(savedBm));
        if (savedRead) setReadIds(JSON.parse(savedRead));
      } catch {
        // Ignore unavailable localStorage
      }

      try {
        const params = new URLSearchParams(window.location.search);
        const domainParam = params.get('domain');
        const roleParam = params.get('role') as RoleId | null;
        const trackParam = params.get('track') as TopicTrack | null;
        const levelParam = params.get('level') as TopicLevel | null;
        const letterParam = params.get('letter');
        const qParam = params.get('q');

        if (domainParam && (ENCYCLOPEDIA_DOMAINS as readonly string[]).includes(domainParam)) {
          setActiveDomain(domainParam);
        }
        if (roleParam && ROLES.some((r) => r.id === roleParam)) {
          setActiveRole(roleParam);
        }
        if (trackParam && TRACKS.includes(trackParam)) {
          setActiveTrack(trackParam);
        }
        if (levelParam && LEVELS.includes(levelParam)) {
          setActiveLevel(levelParam);
        }
        if (letterParam && /^[A-Z]$/i.test(letterParam)) {
          setActiveLetter(letterParam.toUpperCase());
        }
        if (qParam) {
          setSearch(qParam);
        }
      } catch {
        // Ignore URL parsing issues
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleBookmark = (id: string) => {
    const next = bookmarkedIds.includes(id)
      ? bookmarkedIds.filter((x) => x !== id)
      : [...bookmarkedIds, id];
    setBookmarkedIds(next);
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const toggleRead = (id: string) => {
    const next = readIds.includes(id)
      ? readIds.filter((x) => x !== id)
      : [...readIds, id];
    setReadIds(next);
    try {
      localStorage.setItem(STORAGE_READ_IDS, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  // Precompute letter counts based on all non-letter filters so A-Z remains accurate
  const letterCounts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const counts: Record<string, number> = {};
    for (const ch of ALPHABET) counts[ch] = 0;

    for (const t of CATALOG_TOPICS) {
      if (activeTrack !== 'ALL' && t.track !== activeTrack) continue;
      if (activeDomain !== 'ALL' && !t.domains.includes(activeDomain as (typeof ENCYCLOPEDIA_DOMAINS)[number])) continue;
      if (activeRole !== 'ALL' && !t.roles.includes(activeRole)) continue;
      if (activeLevel !== 'ALL' && t.level !== activeLevel) continue;
      if (savedOnly && !bookmarkedIds.includes(t.id)) continue;
      if (completedOnly && !readIds.includes(t.id)) continue;
      if (q) {
        const match =
          t.title.toLowerCase().includes(q) ||
          t.summary.toLowerCase().includes(q) ||
          t.domain.toLowerCase().includes(q) ||
          t.domains.some((d) => d.toLowerCase().includes(q)) ||
          t.track.toLowerCase().includes(q) ||
          t.level.toLowerCase().includes(q) ||
          t.keyTerms.some((k) => k.toLowerCase().includes(q));
        if (!match) continue;
      }
      const first = t.title.trim().charAt(0).toUpperCase();
      if (counts[first] !== undefined) {
        counts[first] += 1;
      }
    }
    return counts;
  }, [search, activeTrack, activeDomain, activeRole, activeLevel, savedOnly, completedOnly, bookmarkedIds, readIds]);

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    const result = CATALOG_TOPICS.filter((t) => {
      if (activeLetter !== 'ALL') {
        const first = t.title.trim().charAt(0).toUpperCase();
        if (first !== activeLetter) return false;
      }
      if (activeTrack !== 'ALL' && t.track !== activeTrack) return false;
      if (activeDomain !== 'ALL' && !t.domains.includes(activeDomain as (typeof ENCYCLOPEDIA_DOMAINS)[number])) {
        return false;
      }
      if (activeRole !== 'ALL' && !t.roles.includes(activeRole)) return false;
      if (activeLevel !== 'ALL' && t.level !== activeLevel) return false;
      if (savedOnly && !bookmarkedIds.includes(t.id)) return false;
      if (completedOnly && !readIds.includes(t.id)) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.domain.toLowerCase().includes(q) ||
        t.domains.some((d) => d.toLowerCase().includes(q)) ||
        t.track.toLowerCase().includes(q) ||
        t.level.toLowerCase().includes(q) ||
        t.keyTerms.some((k) => k.toLowerCase().includes(q))
      );
    });

    if (sortMode === 'alpha') {
      return [...result].sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortMode === 'level') {
      return [...result].sort(
        (a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level] || a.title.localeCompare(b.title)
      );
    }
    return result;
  }, [search, activeLetter, activeTrack, activeDomain, activeRole, activeLevel, sortMode, savedOnly, completedOnly, bookmarkedIds, readIds]);

  const displayed = useMemo(
    () => filteredTopics.slice(0, visibleLimit),
    [filteredTopics, visibleLimit]
  );

  const hasFilters =
    search.trim() !== '' ||
    activeLetter !== 'ALL' ||
    activeTrack !== 'ALL' ||
    activeDomain !== 'ALL' ||
    activeRole !== 'ALL' ||
    activeLevel !== 'ALL' ||
    savedOnly ||
    completedOnly;

  const resetAll = () => {
    setSearch('');
    setActiveLetter('ALL');
    setActiveTrack('ALL');
    setActiveDomain('ALL');
    setActiveRole('ALL');
    setActiveLevel('ALL');
    setSavedOnly(false);
    setCompletedOnly(false);
    setVisibleLimit(PAGE_SIZE);
  };

  const validReadCount = readIds.filter((id) =>
    CATALOG_TOPICS.some((t) => t.id === id)
  ).length;
  const validSavedCount = bookmarkedIds.filter((id) =>
    CATALOG_TOPICS.some((t) => t.id === id)
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Exact 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            SecLens
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <Link
              href="/"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </Link>
            <Link
              href="/topics"
              className="text-slate-900 font-semibold whitespace-nowrap shrink-0"
            >
              All Topics
            </Link>
            <Link
              href="/#encyclopedia"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Encyclopedia
            </Link>
            <Link
              href="/#tools"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Tools
            </Link>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => {
                setSavedOnly((v) => !v);
                setVisibleLimit(PAGE_SIZE);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                savedOnly
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${savedOnly ? 'fill-white' : ''}`} aria-hidden="true" />
              <span>Saved ({validSavedCount})</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Topic-First Header */}
        <section className="bg-white border-b border-slate-200/80">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-xs font-mono text-slate-500 tabular-nums">
                  {CATALOG_TOPICS.length} Standalone Topics · {ENCYCLOPEDIA_DOMAINS.length} Domains · Full Textbook Explanations
                </p>
                <h1 className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Complete Cybersecurity Topic Index (A–Z)
                </h1>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-[66ch]">
                  Open any subject directly in one click—from Computer Fundamentals, Kerberos, and
                  System Hacking to Buffer Overflows, Cloud IAM, Splunk SPL, Forensics, and AI
                  Security. Every topic opens a full, in-depth explanation across 4 depths
                  (Complete, Beginner, Technical, Interview) alongside commands, labs, and quizzes.
                </p>
              </div>

              {/* Search Input */}
              <div className="w-full lg:w-96 shrink-0 space-y-2">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setVisibleLimit(PAGE_SIZE);
                    }}
                    placeholder={`Search all ${CATALOG_TOPICS.length} topics (e.g., Kerberos, SSRF, SOC L1)…`}
                    aria-label="Search all cybersecurity topics"
                    className="w-full pl-10 pr-4 py-3 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
                  <span>{validReadCount} / {CATALOG_TOPICS.length} completed</span>
                  <span>{validSavedCount} bookmarked</span>
                </div>
              </div>
            </div>

            {/* Track Switcher Tabs */}
            <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-6">
              <button
                type="button"
                onClick={() => {
                  setActiveTrack('ALL');
                  setVisibleLimit(PAGE_SIZE);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTrack === 'ALL'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                All Tracks ({CATALOG_TOPICS.length})
              </button>
              {TRACKS.map((track) => {
                const active = activeTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    onClick={() => {
                      setActiveTrack(track);
                      setVisibleLimit(PAGE_SIZE);
                    }}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {track} ({TRACK_COUNTS[track]})
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Controls + Alphabet Bar + Topic Grid */}
        <section className="max-w-[1380px] mx-auto px-5 sm:px-8 py-8 space-y-6">
          {/* Filter Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <label htmlFor="topic-role-select" className="sr-only">
              Filter by cybersecurity role
            </label>
            <select
              id="topic-role-select"
              value={activeRole}
              onChange={(e) => {
                setActiveRole(e.target.value as RoleId | 'ALL');
                setVisibleLimit(PAGE_SIZE);
              }}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 cursor-pointer"
            >
              <option value="ALL">All {ROLES.length} Roles (Bug Bounty, Red Team…)</option>
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} ({ROLE_COUNTS[r.id] || 0})
                </option>
              ))}
            </select>

            <label htmlFor="topic-domain-select" className="sr-only">
              Filter by domain
            </label>
            <select
              id="topic-domain-select"
              value={activeDomain}
              onChange={(e) => {
                setActiveDomain(e.target.value);
                setVisibleLimit(PAGE_SIZE);
              }}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 cursor-pointer"
            >
              <option value="ALL">All {ENCYCLOPEDIA_DOMAINS.length} Domains (Multi-Tagged)</option>
              {ENCYCLOPEDIA_DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d} ({ENCYCLOPEDIA_COUNT_BY_DOMAIN[d] || 0})
                </option>
              ))}
            </select>

            <label htmlFor="topic-level-select" className="sr-only">
              Filter by level
            </label>
            <select
              id="topic-level-select"
              value={activeLevel}
              onChange={(e) => {
                setActiveLevel(e.target.value as TopicLevel | 'ALL');
                setVisibleLimit(PAGE_SIZE);
              }}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 cursor-pointer"
            >
              <option value="ALL">All Levels ({CATALOG_TOPICS.length})</option>
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl} ({LEVEL_COUNTS[lvl]})
                </option>
              ))}
            </select>

            <label htmlFor="topic-sort-select" className="sr-only">
              Sort topics
            </label>
            <select
              id="topic-sort-select"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="px-3 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 cursor-pointer"
            >
              <option value="alpha">Sort: A–Z Alphabetical</option>
              <option value="level">Sort: Beginner → Professional</option>
              <option value="catalog">Sort: Core Curriculum Order</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setCompletedOnly((v) => !v);
                setVisibleLimit(PAGE_SIZE);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                completedOnly
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Completed Only</span>
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer ml-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset all filters</span>
              </button>
            )}
          </div>

          {/* A-Z Alphabetical Bar */}
          <div
            aria-label="Browse topics alphabetically"
            className="bg-white border border-slate-200 rounded-xl p-2 flex flex-wrap items-center gap-1"
          >
            <button
              type="button"
              onClick={() => {
                setActiveLetter('ALL');
                setVisibleLimit(PAGE_SIZE);
              }}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeLetter === 'ALL'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              All
            </button>
            {ALPHABET.map((ch) => {
              const count = letterCounts[ch] || 0;
              const isActive = activeLetter === ch;
              return (
                <button
                  key={ch}
                  type="button"
                  disabled={count === 0 && !isActive}
                  onClick={() => {
                    setActiveLetter(ch);
                    setVisibleLimit(PAGE_SIZE);
                  }}
                  title={`${ch} (${count} topic${count === 1 ? '' : 's'})`}
                  className={`min-w-[30px] px-2 py-1.5 rounded-md text-xs font-mono font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#1D4ED8] text-white cursor-pointer'
                      : count === 0
                      ? 'text-slate-300 cursor-not-allowed'
                      : 'text-slate-700 hover:bg-slate-100 cursor-pointer'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>

          {/* Result Summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 tabular-nums">
            <span>
              Showing {displayed.length} of {filteredTopics.length} matching topic
              {filteredTopics.length === 1 ? '' : 's'}
              {activeLetter !== 'ALL' ? ` starting with "${activeLetter}"` : ''}
            </span>
            <span>Click any topic to read its full explanation</span>
          </div>

          {/* Empty State */}
          {filteredTopics.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
              <p className="text-sm text-slate-600">
                No topics match your current filters.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show all {CATALOG_TOPICS.length} topics</span>
              </button>
            </div>
          ) : (
            <>
              {/* Clean Topic-First Directory Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayed.map((topic) => {
                  const isSaved = bookmarkedIds.includes(topic.id);
                  const isDone = readIds.includes(topic.id);
                  const role = ROLES.find((r) => r.id === topic.roleId);
                  return (
                    <article
                      key={topic.id}
                      className="group bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-5 flex flex-col justify-between transition-colors"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-[11px] font-mono text-slate-500 leading-snug">
                            <span>{topic.track}</span>
                            <span aria-hidden="true" className="mx-1.5">·</span>
                            <span>{topic.level}</span>
                            {role && (
                              <>
                                <span aria-hidden="true" className="mx-1.5">·</span>
                                <span>{role.shortTitle}</span>
                              </>
                            )}
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => toggleBookmark(topic.id)}
                              aria-label={isSaved ? `Remove bookmark for ${topic.title}` : `Bookmark ${topic.title}`}
                              className={`p-1 rounded-md transition-colors cursor-pointer ${
                                isSaved
                                  ? 'text-[#1D4ED8]'
                                  : 'text-slate-400 hover:text-slate-700'
                              }`}
                            >
                              <Bookmark
                                className={`w-4 h-4 ${isSaved ? 'fill-[#1D4ED8]' : ''}`}
                                aria-hidden="true"
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleRead(topic.id)}
                              aria-label={isDone ? `Mark ${topic.title} incomplete` : `Mark ${topic.title} complete`}
                              className={`p-1 rounded-md transition-colors cursor-pointer ${
                                isDone
                                  ? 'text-emerald-600'
                                  : 'text-slate-400 hover:text-slate-700'
                              }`}
                            >
                              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <h2 className="mt-2.5 text-base font-bold text-slate-900 leading-snug">
                          <Link
                            href={`/topics/${topic.id}`}
                            className="hover:text-[#1D4ED8] transition-colors"
                          >
                            {topic.title}
                          </Link>
                        </h2>

                        <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {topic.summary}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 truncate">
                          {topic.domain}
                          {topic.domains.length > 1 ? ` +${topic.domains.length - 1}` : ''}
                        </span>
                        <Link
                          href={`/topics/${topic.id}`}
                          className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:text-blue-800 whitespace-nowrap shrink-0"
                        >
                          <span>Full explanation</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>

              {filteredTopics.length > visibleLimit && (
                <div className="text-center pt-4">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((n) => n + PAGE_SIZE)}
                    className="px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                  >
                    Load {Math.min(PAGE_SIZE, filteredTopics.length - visibleLimit)} more topics (
                    {filteredTopics.length - visibleLimit} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-12">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-900">SecLens</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>Complete topic-wise cybersecurity curriculum for authorized learning.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <PWAInstallButton variant="footer" />
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home Studio
            </Link>
            <Link href="/#tools" className="hover:text-slate-900 transition-colors">
              Security Tools
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
