'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { FullTopicPageData } from '@/lib/topic-builder';
import {
  buildLocalExplanation,
  ExplanationMode,
} from '@/lib/local-explanation-engine';
import { ROLES } from '@/lib/types';

type TextScale = 'normal' | 'large' | 'xlarge';
type MainTab = 'explanation' | 'labs' | 'quiz';

const STORAGE_BOOKMARKS = 'seclens.topicBookmarks.v1';
const STORAGE_READ_IDS = 'seclens.encyclopediaRead.v1';

const TEXT_SCALE_CLASSES: Record<TextScale, { prose: string; lead: string }> = {
  normal: { prose: 'text-[15.5px] leading-[1.78]', lead: 'text-[16.5px] leading-[1.68]' },
  large: { prose: 'text-[17.5px] leading-[1.82]', lead: 'text-[18.5px] leading-[1.72]' },
  xlarge: { prose: 'text-[19px] leading-[1.86]', lead: 'text-[20px] leading-[1.76]' },
};

const EXPLANATION_MODES: { id: ExplanationMode; label: string; hint: string }[] = [
  { id: 'complete', label: 'Complete Explanation', hint: 'Full textbook chapter with diagram, examples & defense' },
  { id: 'beginner', label: 'Beginner Walkthrough', hint: 'Plain English, everyday analogies & zero-jargon intuition' },
  { id: 'technical', label: 'Technical Deep-Dive', hint: 'Protocols, fields, states, edge cases & architecture' },
  { id: 'exam', label: 'Interview & Exam', hint: '30s + 2-min answers, comparisons & common traps' },
];

export function TopicDetailView({ data }: { data: FullTopicPageData }) {
  const { topic } = data;
  const role = ROLES.find((r) => r.id === topic.roleId);
  const assessmentStorageKey = `seclens.assessment.${topic.id}.v1`;

  const [activeTab, setActiveTab] = useState<MainTab>('explanation');
  const [textScale, setTextScale] = useState<TextScale>('normal');
  const [explanationMode, setExplanationMode] = useState<ExplanationMode>('complete');

  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openInterviewIdx, setOpenInterviewIdx] = useState<number | null>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [checkedAssessments, setCheckedAssessments] = useState<number[]>([]);

  // Hydrate persisted bookmark, completion & checklist state from localStorage
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const bm: string[] = JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS) || '[]');
        const rd: string[] = JSON.parse(localStorage.getItem(STORAGE_READ_IDS) || '[]');
        const asmt: number[] = JSON.parse(localStorage.getItem(assessmentStorageKey) || '[]');
        setIsBookmarked(bm.includes(topic.id));
        setIsCompleted(rd.includes(topic.id));
        if (Array.isArray(asmt)) setCheckedAssessments(asmt);
      } catch {
        // Ignore localStorage access failures
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [topic.id, assessmentStorageKey]);

  const activeMarkdown = useMemo(
    () => buildLocalExplanation(data, explanationMode),
    [data, explanationMode]
  );

  const handleSelectMode = (mode: ExplanationMode) => {
    setExplanationMode(mode);
  };

  const toggleBookmark = () => {
    try {
      const bm: string[] = JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS) || '[]');
      const next = bm.includes(topic.id) ? bm.filter((x) => x !== topic.id) : [...bm, topic.id];
      localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(next));
      setIsBookmarked(next.includes(topic.id));
    } catch {
      setIsBookmarked((v) => !v);
    }
  };

  const toggleCompleted = () => {
    try {
      const rd: string[] = JSON.parse(localStorage.getItem(STORAGE_READ_IDS) || '[]');
      const next = rd.includes(topic.id) ? rd.filter((x) => x !== topic.id) : [...rd, topic.id];
      localStorage.setItem(STORAGE_READ_IDS, JSON.stringify(next));
      setIsCompleted(next.includes(topic.id));
    } catch {
      setIsCompleted((v) => !v);
    }
  };

  const markCompleteOnce = () => {
    try {
      const rd: string[] = JSON.parse(localStorage.getItem(STORAGE_READ_IDS) || '[]');
      if (!rd.includes(topic.id)) {
        localStorage.setItem(STORAGE_READ_IDS, JSON.stringify([...rd, topic.id]));
      }
    } catch {
      // Ignore storage errors
    }
    setIsCompleted(true);
  };

  const toggleAssessmentItem = (idx: number) => {
    const next = checkedAssessments.includes(idx)
      ? checkedAssessments.filter((x) => x !== idx)
      : [...checkedAssessments, idx];
    setCheckedAssessments(next);
    try {
      localStorage.setItem(assessmentStorageKey, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Clipboard blocked
    }
  };

  const scale = TEXT_SCALE_CLASSES[textScale];
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = data.quiz.filter((q, idx) => quizAnswers[idx] === q.correctIndex).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Exact 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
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
            <Link href="/" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Home
            </Link>
            <Link href="/topics" className="text-slate-900 font-semibold whitespace-nowrap shrink-0">
              All Topics (A–Z)
            </Link>
            <Link href="/#tools" className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0">
              Tools
            </Link>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleBookmark}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isBookmarked
                  ? 'bg-blue-50 text-[#1D4ED8] border-blue-200'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#1D4ED8]' : ''}`} aria-hidden="true" />
              <span className="hidden sm:inline">{isBookmarked ? 'Saved' : 'Bookmark'}</span>
            </button>
            <button
              type="button"
              onClick={toggleCompleted}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-700 text-white border-emerald-700 hover:bg-emerald-800'
                  : 'bg-slate-900 text-white border-slate-900 hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isCompleted ? 'Completed' : 'Mark Read'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Topic Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-8 pb-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/topics"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:text-blue-800"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Topics (A–Z)</span>
            </Link>

            <div
              className="flex items-center gap-0.5 p-0.5 bg-slate-200/80 rounded-lg"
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

          <div className="max-w-4xl space-y-3">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 font-mono">
              <span className="font-semibold text-slate-900">{topic.track}</span>
              <span aria-hidden="true">·</span>
              <span>{topic.level}</span>
              {role && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{role.title}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{topic.domain}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-bold tracking-tight text-slate-900 leading-[1.12]">
              {topic.title}
            </h1>

            <p className={`${scale.lead} text-slate-600 max-w-[70ch]`}>{topic.summary}</p>
          </div>

          {/* Primary 3-Tab Switcher (Full Explanation First) */}
          <div
            role="tablist"
            aria-label="Topic sections"
            className="pt-3 flex flex-wrap items-center gap-2 border-t border-slate-100"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'explanation'}
              onClick={() => setActiveTab('explanation')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'explanation'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Full Explanation</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'labs'}
              onClick={() => setActiveTab('labs')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'labs'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              <Terminal className="w-4 h-4" aria-hidden="true" />
              <span>Tools, Commands & Labs</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quiz'}
              onClick={() => setActiveTab('quiz')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'quiz'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span>Interview, Quiz & Refs</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-5 sm:px-8 py-10">
        {activeTab === 'explanation' && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Explanation Mode / Perspective Bar */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-slate-900">
                  Choose Explanation Depth & Perspective
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(`md-${explanationMode}`, activeMarkdown)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer"
                  >
                    {copiedKey === `md-${explanationMode}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedKey === `md-${explanationMode}` ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {EXPLANATION_MODES.map((m) => {
                  const selected = explanationMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleSelectMode(m.id)}
                      className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-blue-50/70 border-[#1D4ED8] text-slate-900'
                          : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold leading-snug">{m.label}</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                      </div>
                      <p className="mt-1 text-[11px] text-slate-500 leading-snug">{m.hint}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full Textbook Prose Card (100% Instant Offline) */}
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 space-y-6">
              <div
                className={`prose prose-slate max-w-[72ch] prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-3 prose-h2:pb-2 prose-h2:border-b prose-h2:border-slate-200 prose-h3:text-lg prose-h3:mt-6 prose-p:text-slate-800 prose-li:text-slate-800 prose-strong:text-slate-900 prose-code:text-slate-900 prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-pre:bg-[#0F172A] prose-pre:text-slate-100 prose-pre:rounded-xl prose-pre:p-5 prose-pre:overflow-x-auto prose-table:border prose-table:border-slate-200 prose-th:bg-slate-50 prose-th:px-3 prose-th:py-2 prose-td:px-3 prose-td:py-2 prose-td:border-t prose-td:border-slate-200 ${scale.prose}`}
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{activeMarkdown}</ReactMarkdown>
              </div>

              {/* Ethical Scope Reminder */}
              <div className="pt-6 border-t border-slate-100 flex items-start gap-2.5 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Educational & authorized-testing scope only. Switch to{' '}
                  <button
                    type="button"
                    onClick={() => setActiveTab('labs')}
                    className="font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                  >
                    Tools, Commands & Labs
                  </button>{' '}
                  for safe lab commands and hands-on practice.
                </span>
              </div>
            </article>

            {/* Prerequisites & Related Topics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Read First (Prerequisites)
                </h2>
                <div className="space-y-2">
                  {data.prerequisites.map((pre) => (
                    <Link
                      key={pre.id}
                      href={`/topics/${pre.id}`}
                      className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-400 bg-white transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono text-slate-500">
                          {pre.level} · {pre.track}
                        </div>
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {pre.title}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Keep Reading (Related Topics)
                </h2>
                <div className="space-y-2">
                  {data.relatedTopics.slice(0, 4).map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/topics/${rel.id}`}
                      className="p-3.5 rounded-xl border border-slate-200 hover:border-[#1D4ED8] bg-white transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-mono text-slate-500">
                          {rel.level} · {rel.track}
                        </div>
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {rel.title}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {activeTab === 'labs' && (
          <div className="max-w-4xl mx-auto space-y-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Tools Used</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.tools.map((tool) => (
                  <div key={tool.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5">
                    <div className="text-[11px] font-mono text-slate-500">{tool.category}</div>
                    <h3 className="text-sm font-bold text-slate-900">{tool.name}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{tool.summary}</p>
                    <Link href="/#tools" className="inline-block pt-1 text-xs font-semibold text-[#1D4ED8] hover:underline">
                      Open in Tools Directory →
                    </Link>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Tool Installation</h2>
              <div className="space-y-3">
                {data.installInstructions.map((info, i) => {
                  const key = `install-${i}`;
                  return (
                    <div key={key} className="rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A]">
                      <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200">{info.toolName}</span>
                        <button
                          type="button"
                          onClick={() => copyText(key, info.command)}
                          className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
                        >
                          {copiedKey === key ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === key ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <pre className="p-4 text-xs font-mono text-slate-100 overflow-x-auto">{info.command}</pre>
                      <div className="px-4 py-2 bg-slate-950/60 text-[11px] text-slate-400">{info.note}</div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Commands & Syntax</h2>
              <div className="space-y-3">
                {data.commands.map((cmd, i) => {
                  const key = `cmd-${i}`;
                  return (
                    <div key={key} className="rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A]">
                      <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-300 font-mono truncate">
                          {cmd.toolName} · {cmd.stage}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyText(key, cmd.command)}
                          className="inline-flex items-center gap-1 text-slate-300 hover:text-white shrink-0 cursor-pointer"
                        >
                          {copiedKey === key ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedKey === key ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto">{cmd.command}</pre>
                      <div className="px-4 py-2.5 bg-slate-950/70 text-xs text-slate-300">{cmd.purpose}</div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Parameter Explanations</h2>
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">Flag</th>
                      <th className="py-2.5 px-4 font-semibold">Tool</th>
                      <th className="py-2.5 px-4 font-semibold">Meaning</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {data.parameterRows.map((row, i) => (
                      <tr key={i} className="bg-white">
                        <td className="py-2.5 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                          {row.flag}
                        </td>
                        <td className="py-2.5 px-4 text-xs text-slate-500 whitespace-nowrap">{row.toolName}</td>
                        <td className="py-2.5 px-4 text-sm text-slate-700">{row.meaning}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Sample Lab Output & Interpretation</h2>
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A]">
                <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-300">Illustrative Authorized Lab Output</span>
                  <button
                    type="button"
                    onClick={() => copyText('sample-out', data.sampleOutput)}
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white cursor-pointer"
                  >
                    {copiedKey === 'sample-out' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'sample-out' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono text-slate-100 leading-relaxed overflow-x-auto">{data.sampleOutput}</pre>
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                {data.outputInterpretation.map((note, i) => (
                  <li key={i}>{note}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Practical Labs</h2>
              <div className="space-y-4">
                {data.practicalLabs.map((lab, i) => (
                  <div key={i} className="p-5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                    <h3 className="text-sm font-bold text-slate-900">{lab.title}</h3>
                    <p className="text-xs text-slate-500">Environment: {lab.environment}</p>
                    <ol className="list-decimal pl-5 space-y-1.5 text-sm text-slate-700">
                      {lab.steps.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="max-w-4xl mx-auto space-y-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Interview Questions</h2>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {data.interviewQuestions.map((qa, i) => {
                  const open = openInterviewIdx === i;
                  return (
                    <div key={i} className="bg-white">
                      <button
                        type="button"
                        onClick={() => setOpenInterviewIdx(open ? null : i)}
                        className="w-full p-4 text-left flex items-start justify-between gap-4 hover:bg-slate-50 cursor-pointer"
                      >
                        <div>
                          <div className="text-[11px] font-mono text-slate-500">{qa.level}</div>
                          <div className="text-sm font-semibold text-slate-900 mt-0.5">{qa.question}</div>
                        </div>
                        {open ? (
                          <ChevronUp className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                        )}
                      </button>
                      {open && (
                        <div className="px-4 pb-4 pt-3 text-sm text-slate-700 leading-relaxed border-t border-slate-100 bg-slate-50/40">
                          {qa.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Quick Knowledge Check</h2>
              {data.quiz.map((q, qi) => {
                const chosen = quizAnswers[qi];
                const answered = chosen !== undefined;
                return (
                  <div key={qi} className="p-5 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3">
                    <p className="text-sm font-bold text-slate-900">
                      Q{qi + 1}. {q.question}
                    </p>
                    <div className="space-y-2">
                      {q.options.map((opt, oi) => {
                        const isPicked = chosen === oi;
                        const isCorrect = oi === q.correctIndex;
                        let style = 'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                        if (answered && isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                        else if (answered && isPicked && !isCorrect) style = 'bg-red-50 border-red-400 text-red-900';
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => {
                              const next = { ...quizAnswers, [qi]: oi };
                              setQuizAnswers(next);
                              if (
                                Object.keys(next).length === data.quiz.length &&
                                data.quiz.every((item, idx) => next[idx] === item.correctIndex)
                              ) {
                                markCompleteOnce();
                              }
                            }}
                            className={`w-full text-left p-3 rounded-lg border text-sm transition-colors cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-slate-700">
                        <span className="font-semibold">
                          {chosen === q.correctIndex ? 'Correct — ' : 'Review — '}
                        </span>
                        {q.rationale}
                      </p>
                    )}
                  </div>
                );
              })}
              {answeredCount > 0 && (
                <p className="text-xs font-mono text-slate-600 tabular-nums">
                  Score: {correctCount} / {data.quiz.length}
                </p>
              )}
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Hands-On Assessment Checklist</h2>
              <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
                {data.practicalAssessment.map((item, i) => {
                  const checked = checkedAssessments.includes(i);
                  return (
                    <label key={i} className="flex items-start gap-3 p-4 bg-white hover:bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAssessmentItem(i)}
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                      />
                      <span className={`text-sm ${checked ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                        {item}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900">Official References & Standards</h2>
              <ul className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                {data.references.map((ref, i) => (
                  <li key={i} className="bg-white">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                    >
                      <div>
                        <div className="text-[11px] font-mono text-slate-500">{ref.type}</div>
                        <div className="text-sm font-semibold text-[#1D4ED8] mt-0.5">{ref.label}</div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {/* Prev / Next Topic Navigation */}
        <nav
          aria-label="Adjacent topics"
          className="max-w-4xl mx-auto mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {data.prevTopic ? (
            <Link
              href={`/topics/${data.prevTopic.id}`}
              className="p-4 rounded-xl border border-slate-200 hover:border-slate-400 bg-white transition-colors"
            >
              <div className="inline-flex items-center gap-1 text-xs text-slate-500">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous Topic</span>
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">{data.prevTopic.title}</div>
            </Link>
          ) : (
            <div />
          )}
          {data.nextTopic ? (
            <Link
              href={`/topics/${data.nextTopic.id}`}
              className="p-4 rounded-xl border border-slate-200 hover:border-slate-400 bg-white transition-colors sm:text-right"
            >
              <div className="inline-flex items-center gap-1 text-xs text-slate-500">
                <span>Next Topic</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">{data.nextTopic.title}</div>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
    </div>
  );
}
