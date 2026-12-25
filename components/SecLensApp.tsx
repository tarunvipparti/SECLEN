'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { ALL_TOPICS, getTopicsByRole } from '@/lib/curriculum';
import { SECURITY_TOOLS, TOTAL_TOOL_COMMANDS } from '@/lib/tools';
import { CATALOG_TOPICS, ENCYCLOPEDIA_DOMAINS, ROLE_COUNTS } from '@/lib/encyclopedia';
import {
  PerspectiveId,
  ROLES,
  RoleId,
  SecurityTopic,
} from '@/lib/types';
import { VideoBriefingPlayer } from './VideoBriefingPlayer';
import { PerspectiveReader } from './PerspectiveReader';
import { CodeAndQuizPanel } from './CodeAndQuizPanel';
import { CustomTopicModal } from './CustomTopicModal';
import { EncyclopediaLibrary } from './EncyclopediaLibrary';
import { ToolsDirectory } from './ToolsDirectory';
import { PWAInstallButton } from './PWAInstallButton';

const STORAGE_COMPLETED = 'seclens.completedTopics.v1';
const STORAGE_BOOKMARKS = 'seclens.bookmarks.v1';
const STORAGE_CUSTOM = 'seclens.customTopics.v1';

export function SecLensApp() {
  const [selectedRoleId, setSelectedRoleId] = useState<RoleId>('penetration-tester');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('sql-injection-defense');
  const [activePerspective, setActivePerspective] =
    useState<PerspectiveId>('beginner');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [customTopics, setCustomTopics] = useState<SecurityTopic[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<{ topic: string; roleId: RoleId; seq: number }>({
    topic: '',
    roleId: 'penetration-tester',
    seq: 0,
  });
  const [heroImgError, setHeroImgError] = useState(false);
  const [focusedToolId, setFocusedToolId] = useState<string | null>(null);
  const [roleTrackFilter, setRoleTrackFilter] = useState<'ALL' | 'Offensive' | 'Defensive' | 'Engineering' | 'Governance'>('ALL');

  const openCustomModal = (topic = '', roleId: RoleId = selectedRoleId) => {
    setModalPrefill((prev) => ({ topic, roleId, seq: prev.seq + 1 }));
    setModalOpen(true);
  };

  // Hydrate persisted learning progress from localStorage
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedCompleted = localStorage.getItem(STORAGE_COMPLETED);
        const savedBookmarks = localStorage.getItem(STORAGE_BOOKMARKS);
        const savedCustom = localStorage.getItem(STORAGE_CUSTOM);
        if (savedCompleted) setCompletedIds(JSON.parse(savedCompleted));
        if (savedBookmarks) setBookmarkedIds(JSON.parse(savedBookmarks));
        if (savedCustom) setCustomTopics(JSON.parse(savedCustom));
      } catch {
        // Ignore unavailable/corrupted localStorage gracefully
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const persistCompleted = (next: string[]) => {
    setCompletedIds(next);
    try {
      localStorage.setItem(STORAGE_COMPLETED, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const persistBookmarks = (next: string[]) => {
    setBookmarkedIds(next);
    try {
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const persistCustom = (next: SecurityTopic[]) => {
    setCustomTopics(next);
    try {
      localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const allAvailableTopics = useMemo(
    () => [...ALL_TOPICS, ...customTopics],
    [customTopics]
  );

  const roleTopics = useMemo(
    () => getTopicsByRole(selectedRoleId, customTopics),
    [selectedRoleId, customTopics]
  );

  const filteredRoleTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return roleTopics.filter((t) => {
      if (showBookmarksOnly && !bookmarkedIds.includes(t.id)) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q) ||
        t.difficulty.toLowerCase().includes(q)
      );
    });
  }, [roleTopics, searchQuery, showBookmarksOnly, bookmarkedIds]);

  const roleTools = useMemo(() => {
    const direct = SECURITY_TOOLS.filter((tool) => tool.roles.includes(selectedRoleId));
    if (direct.length > 0) return direct;
    const roleMeta = ROLES.find((r) => r.id === selectedRoleId);
    const fallbackId: RoleId =
      roleMeta?.track === 'Offensive'
        ? 'penetration-tester'
        : roleMeta?.track === 'Governance'
          ? 'grc-lead'
          : roleMeta?.track === 'Engineering'
            ? 'cloud-appsec'
            : 'soc-analyst';
    return SECURITY_TOOLS.filter((tool) => tool.roles.includes(fallbackId));
  }, [selectedRoleId]);

  const visibleRoles = useMemo(
    () =>
      roleTrackFilter === 'ALL'
        ? ROLES
        : ROLES.filter((r) => r.track === roleTrackFilter),
    [roleTrackFilter]
  );

  const activeRole = ROLES.find((r) => r.id === selectedRoleId) || ROLES[0];
  const activeTopic =
    allAvailableTopics.find((t) => t.id === selectedTopicId) ||
    roleTopics[0] ||
    ALL_TOPICS[0];

  const isCompleted = completedIds.includes(activeTopic.id);
  const isBookmarked = bookmarkedIds.includes(activeTopic.id);

  const handleSelectRole = (roleId: RoleId) => {
    setSelectedRoleId(roleId);
    setShowBookmarksOnly(false);
    setSearchQuery('');
    const topicsForRole = getTopicsByRole(roleId, customTopics);
    if (topicsForRole[0]) {
      setSelectedTopicId(topicsForRole[0].id);
    }
  };

  const handleToggleCompleted = (id: string) => {
    if (completedIds.includes(id)) {
      persistCompleted(completedIds.filter((x) => x !== id));
    } else {
      persistCompleted([...completedIds, id]);
    }
  };

  const handleMarkCompleted = (id: string) => {
    if (!completedIds.includes(id)) {
      persistCompleted([...completedIds, id]);
    }
  };

  const handleToggleBookmark = (id: string) => {
    if (bookmarkedIds.includes(id)) {
      persistBookmarks(bookmarkedIds.filter((x) => x !== id));
    } else {
      persistBookmarks([...bookmarkedIds, id]);
    }
  };

  const handleTopicCreated = (newTopic: SecurityTopic) => {
    const updated = [...customTopics, newTopic];
    persistCustom(updated);
    setSelectedRoleId(newTopic.roleId);
    setSelectedTopicId(newTopic.id);
    setActivePerspective('beginner');
    const el = document.getElementById('workspace');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDeleteCustomTopic = (id: string) => {
    const updated = customTopics.filter((t) => t.id !== id);
    persistCustom(updated);
    if (selectedTopicId === id) {
      const fallback = getTopicsByRole(selectedRoleId, updated)[0] || ALL_TOPICS[0];
      setSelectedTopicId(fallback.id);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalCuratedAndCustom = allAvailableTopics.length;
  const totalCompletedCount = completedIds.filter((id) =>
    allAvailableTopics.some((t) => t.id === id)
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Exact 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 pt-[env(safe-area-inset-top)]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            SecLens
          </a>

          {/* Zone 2: 4 single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => scrollToSection('roles')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Roles
            </button>
            <Link
              href="/topics"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              All Topics
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('encyclopedia')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Encyclopedia
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tools')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tools
            </button>
          </nav>

          {/* Zone 3: Mobile Topics link + primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/topics"
              className="md:hidden px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Topics
            </Link>
            <button
              type="button"
              onClick={() => openCustomModal('', selectedRoleId)}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ask Any Topic</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b border-slate-200/80">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-medium text-slate-500 tracking-wide">
                  {ROLES.length} Security Roles · 5 Explanation Modes · Narrated Video Briefings
                </p>
                <h1 className="mt-4 text-[clamp(2.1rem,3.6vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-slate-900 max-w-xl">
                  Cybersecurity explained clearly from every perspective
                </h1>
                <p className="mt-5 text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl">
                  Explore separated lessons tailored to real security roles—from
                  SOC Analyst to Penetration Tester. Watch animated narrated video
                  briefings and switch instantly between plain English, technical
                  mechanics, ethical hacking, defense, and executive risk.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToSection('workspace')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Explore Role Paths</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <Link
                    href="/topics"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Browse {CATALOG_TOPICS.length} Topics A–Z</span>
                  </Link>
                  <PWAInstallButton variant="hero" />
                </div>

                {/* Quiet inline progress summary */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 font-mono tabular-nums">
                  <span>
                    {CATALOG_TOPICS.length} standalone guides
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {ENCYCLOPEDIA_DOMAINS.length} domains
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {SECURITY_TOOLS.length} tools ({TOTAL_TOOL_COMMANDS} cmds)
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {totalCompletedCount} / {totalCuratedAndCustom} studio done
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[360px] rounded-2xl overflow-hidden bg-[#0F172A] border border-slate-200">
                {!heroImgError ? (
                  <Image
                    src="/images/hero-cyber-architecture.jpg"
                    alt="Layered cybersecurity architecture with concentric defense planes and encrypted fiber paths"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-center text-slate-300 text-sm">
                    Layered Cybersecurity & Ethical Hacking Architecture
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                  <span>Defense-in-Depth & Adversarial Perspectives</span>
                  <span className="font-mono text-slate-300 tabular-nums">
                    Interactive Studio
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Role Selector Section */}
        <section id="roles" className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-12 pb-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Choose a Cybersecurity Role
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Explore {ROLES.length} real-world roles—from Bug Bounty Hunter and Red Team to DFIR, Malware RE, IAM, DevSecOps, and AI Security.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', 'Offensive', 'Defensive', 'Engineering', 'Governance'] as const).map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setRoleTrackFilter(track)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    roleTrackFilter === track
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {track === 'ALL' ? `All (${ROLES.length})` : track}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
            {visibleRoles.map((role) => {
              const isSelected = role.id === selectedRoleId;
              const items = getTopicsByRole(role.id, customTopics);
              const fullCount = ROLE_COUNTS[role.id] || 0;

              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleSelectRole(role.id)}
                  className={`text-left rounded-xl p-4 border transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <div>
                    <div
                      className={`text-[11px] font-medium ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {role.track || role.discipline}
                    </div>
                    <div className="mt-1 text-sm font-bold leading-snug">
                      {role.title}
                    </div>
                    <p
                      className={`mt-1.5 text-[11px] leading-relaxed line-clamp-2 ${
                        isSelected ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {role.coreFocus}
                    </p>
                  </div>

                  <div
                    className={`mt-3 pt-2.5 border-t text-[11px] font-mono tabular-nums flex items-center justify-between ${
                      isSelected
                        ? 'border-slate-700 text-slate-300'
                        : 'border-slate-100 text-slate-500'
                    }`}
                  >
                    <span>{fullCount} guides</span>
                    <span>{items.length} videos</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Separated Role Workspace */}
        <section
          id="workspace"
          className="max-w-[1380px] mx-auto px-5 sm:px-8 py-8 pb-20"
        >
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Separated Topics strictly for Selected Role */}
            <aside className="xl:col-span-3 xl:sticky xl:top-24 bg-white border border-slate-200 rounded-xl p-5 space-y-5">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  {activeRole.discipline}
                </div>
                <h2 className="mt-1 text-lg font-bold text-slate-900">
                  {activeRole.title} Topics
                </h2>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  {activeRole.description}
                </p>
                <Link
                  href={`/topics?role=${activeRole.id}`}
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:text-blue-800"
                >
                  <span>Browse all {ROLE_COUNTS[activeRole.id] || 0} {activeRole.shortTitle} explanations</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              {activeRole.image && (
                <div className="relative h-32 w-full rounded-lg overflow-hidden bg-slate-900 border border-slate-200">
                  <Image
                    src={activeRole.image}
                    alt={`${activeRole.title} environment`}
                    fill
                    sizes="300px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              )}

              {/* Topic Search & Saved Filter */}
              <div className="space-y-2.5">
                <div className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter topics…"
                    aria-label="Filter topics in selected role"
                    className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowBookmarksOnly((b) => !b)}
                    className={`inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
                      showBookmarksOnly
                        ? 'text-[#1D4ED8]'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showBookmarksOnly ? 'Showing Saved' : 'Saved Only'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="text-xs font-medium text-[#1D4ED8] hover:text-blue-800 cursor-pointer"
                  >
                    + Custom
                  </button>
                </div>
              </div>

              {/* Topic List */}
              <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto subtle-scroll">
                {filteredRoleTopics.length === 0 ? (
                  <p className="py-6 text-xs text-slate-500 text-center">
                    No matching topics found in this role.
                  </p>
                ) : (
                  filteredRoleTopics.map((topic, idx) => {
                    const isActive = topic.id === activeTopic.id;
                    const done = completedIds.includes(topic.id);
                    const saved = bookmarkedIds.includes(topic.id);

                    return (
                      <div
                        key={topic.id}
                        className={`py-3 flex items-start justify-between gap-2 rounded-lg px-2 transition-colors ${
                          isActive ? 'bg-slate-100' : 'hover:bg-slate-50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTopicId(topic.id);
                            scrollToSection('video-stage');
                          }}
                          className="text-left flex-1 min-w-0 cursor-pointer"
                        >
                          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono tabular-nums">
                            <span>{String(idx + 1).padStart(2, '0')}.</span>
                            <span>{topic.difficulty}</span>
                            {topic.isCustom && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#1D4ED8]">Custom</span>
                              </>
                            )}
                          </div>
                          <div
                            className={`mt-0.5 text-sm leading-snug ${
                              isActive
                                ? 'font-semibold text-slate-900'
                                : 'font-medium text-slate-700'
                            }`}
                          >
                            {topic.title}
                          </div>
                        </button>

                        <div className="flex items-center gap-1 shrink-0 pt-1">
                          {done && (
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-emerald-600"
                              aria-label="Completed"
                            />
                          )}
                          {saved && (
                            <Bookmark
                              className="w-3.5 h-3.5 text-[#1D4ED8] fill-[#1D4ED8]"
                              aria-label="Bookmarked"
                            />
                          )}
                          {topic.isCustom && (
                            <button
                              type="button"
                              onClick={() => handleDeleteCustomTopic(topic.id)}
                              aria-label={`Delete ${topic.title}`}
                              className="p-1 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Tools Linked to Selected Role */}
              <div className="pt-4 border-t border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900">
                    Role Tools ({roleTools.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSection('tools')}
                    className="text-[#1D4ED8] hover:text-blue-800 font-medium cursor-pointer"
                  >
                    Browse all
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto subtle-scroll pr-1">
                  {roleTools.map((tool) => (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => {
                        setFocusedToolId(tool.id);
                        scrollToSection('tools');
                      }}
                      className="px-2.5 py-1 text-[11px] font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {tool.name}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Right Main Stage: Active Separated Topic */}
            <div className="xl:col-span-9 space-y-12 min-w-0">
              {/* Active Topic Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-slate-200">
                <div className="min-w-0 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-800">
                      {activeRole.title}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeTopic.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {activeTopic.durationLabel}
                    </span>
                    {activeTopic.isCustom && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#1D4ED8] font-medium">
                          Custom generated
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    {activeTopic.title}
                  </h2>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeTopic.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleBookmark(activeTopic.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isBookmarked
                        ? 'bg-blue-50 text-[#1D4ED8] border-blue-200'
                        : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
                    }`}
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#1D4ED8]' : ''}`}
                      aria-hidden="true"
                    />
                    <span>{isBookmarked ? 'Saved' : 'Save Topic'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleCompleted(activeTopic.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isCompleted
                        ? 'bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-800'
                        : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
                  </button>
                </div>
              </div>

              {/* 1. Interactive Narrated Video Briefing Stage */}
              <div id="video-stage" className="scroll-mt-24 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Interactive Video Briefing
                  </h3>
                  <span className="text-xs text-slate-500">
                    Toggle Voiceover On inside the player for spoken narration
                  </span>
                </div>
                <VideoBriefingPlayer
                  key={activeTopic.id}
                  topic={activeTopic}
                  perspective={activePerspective}
                  onCompleteTopic={() => handleMarkCompleted(activeTopic.id)}
                />
              </div>

              {/* 2. Multi-Perspective Explanation Switcher & Compare View */}
              <div id="perspectives" className="scroll-mt-24">
                <PerspectiveReader
                  topic={activeTopic}
                  activePerspective={activePerspective}
                  onSelectPerspective={setActivePerspective}
                />
              </div>

              {/* 3. Vulnerable vs Secure Code, Glossary, Ethics & Concept Check */}
              <CodeAndQuizPanel
                key={activeTopic.id}
                topic={activeTopic}
                onQuizPassed={() => handleMarkCompleted(activeTopic.id)}
              />
            </div>
          </div>
        </section>

        {/* Complete 512+ Topic Readable Cybersecurity Library */}
        <EncyclopediaLibrary
          studioTopicCount={totalCuratedAndCustom}
          onGenerateBriefing={(title, roleId) => openCustomModal(title, roleId)}
          onJumpToTools={() => scrollToSection('tools')}
        />

        {/* Full Cybersecurity & Ethical Hacking Tools Library */}
        <ToolsDirectory
          activeRoleId={selectedRoleId}
          focusedToolId={focusedToolId}
          onSelectTool={(id) => setFocusedToolId(id)}
        />
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-semibold text-slate-900">SecLens</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>
              Educational cybersecurity and ethical hacking curriculum for authorized learning only.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <PWAInstallButton variant="footer" />
            <Link
              href="/topics"
              className="hover:text-slate-900 transition-colors"
            >
              All Topics
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('roles')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Roles
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('encyclopedia')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Encyclopedia
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tools')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Tools
            </button>
            <button
              type="button"
              onClick={() => openCustomModal('', selectedRoleId)}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Custom Briefing
            </button>
          </div>
        </div>
      </footer>

      <CustomTopicModal
        key={modalPrefill.seq}
        open={modalOpen}
        defaultRoleId={modalPrefill.roleId}
        initialTopic={modalPrefill.topic}
        onClose={() => setModalOpen(false)}
        onTopicCreated={handleTopicCreated}
      />
    </div>
  );
}
