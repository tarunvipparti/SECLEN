'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Check, Columns2 } from 'lucide-react';
import {
  PERSPECTIVES,
  PerspectiveId,
  SecurityTopic,
} from '@/lib/types';

interface PerspectiveReaderProps {
  topic: SecurityTopic;
  activePerspective: PerspectiveId;
  onSelectPerspective: (id: PerspectiveId) => void;
}

export function PerspectiveReader({
  topic,
  activePerspective,
  onSelectPerspective,
}: PerspectiveReaderProps) {
  const [compareMode, setCompareMode] = useState(false);
  const [readAllMode, setReadAllMode] = useState(false);
  const [textScale, setTextScale] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [secondaryPerspective, setSecondaryPerspective] =
    useState<PerspectiveId>('blueteam');

  const bodySizeClass =
    textScale === 'xlarge'
      ? 'text-[18.5px] leading-[1.82]'
      : textScale === 'large'
      ? 'text-[17px] leading-[1.78]'
      : 'text-[15.5px] leading-[1.72]';

  const effectiveSecondary: PerspectiveId =
    secondaryPerspective === activePerspective
      ? activePerspective === 'redteam'
        ? 'blueteam'
        : 'redteam'
      : secondaryPerspective;

  const primaryMeta =
    PERSPECTIVES.find((p) => p.id === activePerspective) || PERSPECTIVES[0];
  const secondaryMeta =
    PERSPECTIVES.find((p) => p.id === effectiveSecondary) || PERSPECTIVES[3];

  const primaryContent = topic.perspectives[activePerspective];
  const secondaryContent = topic.perspectives[effectiveSecondary];

  return (
    <section className="space-y-6">
      {/* Header & Mode Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 tracking-tight">
            Multi-Perspective Explanations
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Read the exact same topic through five distinct cybersecurity viewpoints.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          {/* Reading Text Size Toggle */}
          <div
            className="flex items-center gap-0.5 p-0.5 bg-slate-200/80 rounded-lg"
            role="group"
            aria-label="Explanation text size"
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
                className={`px-2 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  textScale === opt.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setReadAllMode((r) => !r);
              setCompareMode(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              readAllMode
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400 hover:text-slate-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{readAllMode ? 'Single Mode' : 'Read All 5 Modes'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCompareMode((c) => !c);
              setReadAllMode(false);
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              compareMode
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:border-slate-400 hover:text-slate-900'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{compareMode ? 'Exit Compare' : 'Compare Two'}</span>
          </button>
        </div>
      </div>

      {/* Perspective Segmented Switcher */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-fit max-w-full">
        {PERSPECTIVES.map((p) => {
          const isActive = p.id === activePerspective;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPerspective(p.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                isActive
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: p.accentHex }}
                aria-hidden="true"
              />
              <span>{p.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Compare Selector Bar when side-by-side is active */}
      {compareMode && (
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
          <span>Compare against:</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {PERSPECTIVES.filter((p) => p.id !== activePerspective).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSecondaryPerspective(p.id)}
                className={`px-3 py-1.5 rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  p.id === effectiveSecondary
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {p.shortLabel}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content View: Read-All Textbook Stream, Single, or Side-by-Side */}
      {readAllMode ? (
        <div className="space-y-5">
          {PERSPECTIVES.map((meta) => {
            const content = topic.perspectives[meta.id];
            return (
              <article
                key={meta.id}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600 pb-3 border-b border-slate-100">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: meta.accentHex }}
                    aria-hidden="true"
                  />
                  <span className="text-slate-900 font-semibold">{meta.label}</span>
                  <span aria-hidden="true">·</span>
                  <span>{meta.tagline}</span>
                </div>
                <h4 className="text-xl font-semibold text-slate-900 leading-snug">
                  {content.headline}
                </h4>
                <p className={`${bodySizeClass} text-slate-700 max-w-[70ch]`}>
                  {content.explanation}
                </p>
                <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-4">
                  <div className="text-xs font-semibold text-slate-500">Concrete Example</div>
                  <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                    {content.analogyOrExample}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
      <AnimatePresence mode="wait">
        <motion.div
          key={`${topic.id}-${activePerspective}-${compareMode ? effectiveSecondary : 'single'}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className={
            compareMode
              ? 'grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch'
              : 'grid grid-cols-1'
          }
        >
          {/* Primary Perspective Column */}
          <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: primaryMeta.accentHex }}
                  aria-hidden="true"
                />
                <span className="text-slate-900 font-semibold">
                  {primaryMeta.label}
                </span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline">{primaryMeta.tagline}</span>
              </div>
            </div>

            <h4 className="mt-5 text-xl sm:text-2xl font-semibold text-slate-900 leading-snug tracking-tight">
              {primaryContent.headline}
            </h4>

            <p className={`mt-3.5 ${bodySizeClass} text-slate-700 max-w-[70ch]`}>
              {primaryContent.explanation}
            </p>

            {/* Separated Example / Analogy Callout (subtle surface tint, no thick left bar) */}
            <div className="mt-6 rounded-lg bg-slate-50 border border-slate-200/80 p-4">
              <div className="text-xs font-semibold text-slate-500">
                Concrete Example
              </div>
              <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                {primaryContent.analogyOrExample}
              </p>
            </div>

            {/* Key Points & Action Checklist */}
            <div
              className={`mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 ${
                compareMode ? 'gap-6' : 'md:grid-cols-2 gap-8'
              }`}
            >
              <div>
                <h5 className="text-sm font-semibold text-slate-900">
                  Key Takeaways
                </h5>
                <ul className="mt-3 space-y-2.5">
                  {primaryContent.keyPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: primaryMeta.accentHex }}
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-sm font-semibold text-slate-900">
                  Practical Checklist
                </h5>
                <ul className="mt-3 space-y-2.5">
                  {primaryContent.actionChecklist.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 mt-0.5 shrink-0"
                        style={{ color: primaryMeta.accentHex }}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Secondary Perspective Column (Compare Mode) */}
          {compareMode && (
            <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: secondaryMeta.accentHex }}
                    aria-hidden="true"
                  />
                  <span className="text-slate-900 font-semibold">
                    {secondaryMeta.label}
                  </span>
                </div>
              </div>

              <h4 className="mt-5 text-xl sm:text-2xl font-semibold text-slate-900 leading-snug tracking-tight">
                {secondaryContent.headline}
              </h4>

              <p className="mt-3.5 text-[15px] text-slate-700 leading-relaxed">
                {secondaryContent.explanation}
              </p>

              <div className="mt-6 rounded-lg bg-slate-50 border border-slate-200/80 p-4">
                <div className="text-xs font-semibold text-slate-500">
                  Concrete Example
                </div>
                <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                  {secondaryContent.analogyOrExample}
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-6">
                <div>
                  <h5 className="text-sm font-semibold text-slate-900">
                    Key Takeaways
                  </h5>
                  <ul className="mt-3 space-y-2.5">
                    {secondaryContent.keyPoints.map((pt, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: secondaryMeta.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-sm font-semibold text-slate-900">
                    Practical Checklist
                  </h5>
                  <ul className="mt-3 space-y-2.5">
                    {secondaryContent.actionChecklist.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 mt-0.5 shrink-0"
                          style={{ color: secondaryMeta.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )}
        </motion.div>
      </AnimatePresence>
      )}
    </section>
  );
}
