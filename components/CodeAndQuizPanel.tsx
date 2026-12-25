'use client';

import { useState } from 'react';
import { Check, CheckCircle2, Copy, RotateCcw, ShieldAlert, XCircle } from 'lucide-react';
import { SecurityTopic } from '@/lib/types';

interface CodeAndQuizPanelProps {
  topic: SecurityTopic;
  onQuizPassed?: () => void;
}

export function CodeAndQuizPanel({ topic, onQuizPassed }: CodeAndQuizPanelProps) {
  const [copiedSide, setCopiedSide] = useState<'vulnerable' | 'secure' | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const handleCopy = async (text: string, side: 'vulnerable' | 'secure') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSide(side);
      window.setTimeout(() => setCopiedSide(null), 1600);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  const handleSelectAnswer = (qIdx: number, optionIdx: number) => {
    if (answers[qIdx] !== undefined) return;
    const updated = { ...answers, [qIdx]: optionIdx };
    setAnswers(updated);

    const allAnswered =
      topic.quiz.length > 0 &&
      topic.quiz.every((_, idx) => updated[idx] !== undefined);
    const allCorrect =
      allAnswered &&
      topic.quiz.every((q, idx) => updated[idx] === q.correctIndex);

    if (allCorrect) {
      onQuizPassed?.();
    }
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = topic.quiz.filter(
    (q, idx) => answers[idx] === q.correctIndex
  ).length;

  return (
    <div className="space-y-10">
      {/* Side-by-Side Technical Comparison */}
      <section className="space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <h3 className="text-xl font-semibold text-slate-900 tracking-tight">
            {topic.codeComparison.title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 max-w-[72ch]">
            {topic.codeComparison.explanation}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Risky / Vulnerable Side */}
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#0F172A]">
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
              <span className="text-xs font-medium text-red-300 truncate">
                {topic.codeComparison.vulnerableLabel}
              </span>
              <button
                type="button"
                onClick={() =>
                  handleCopy(topic.codeComparison.vulnerableSnippet, 'vulnerable')
                }
                aria-label="Copy example code"
                className="inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                {copiedSide === 'vulnerable' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedSide === 'vulnerable' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-4 text-[13px] leading-relaxed font-mono text-slate-100 overflow-x-auto">
              <code>{topic.codeComparison.vulnerableSnippet}</code>
            </pre>
          </div>

          {/* Remediated / Secure Side */}
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#0F172A]">
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
              <span className="text-xs font-medium text-emerald-300 truncate">
                {topic.codeComparison.secureLabel}
              </span>
              <button
                type="button"
                onClick={() =>
                  handleCopy(topic.codeComparison.secureSnippet, 'secure')
                }
                aria-label="Copy remediated code"
                className="inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                {copiedSide === 'secure' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedSide === 'secure' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <pre className="p-4 text-[13px] leading-relaxed font-mono text-slate-100 overflow-x-auto">
              <code>{topic.codeComparison.secureSnippet}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Key Terms + Ethics Boundary */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8">
          <h3 className="text-lg font-semibold text-slate-900 pb-3 border-b border-slate-200">
            Key Terminology
          </h3>
          <dl className="divide-y divide-slate-200/80">
            {topic.keyTerms.map((item) => (
              <div
                key={item.term}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
              >
                <dt className="sm:col-span-4 text-sm font-semibold text-slate-900 font-mono">
                  {item.term}
                </dt>
                <dd className="sm:col-span-8 text-sm text-slate-600 leading-relaxed">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="lg:col-span-4 rounded-xl bg-amber-50/70 border border-amber-200 p-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-900">
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Authorized Ethics Note</span>
          </div>
          <p className="mt-2.5 text-sm text-amber-950/90 leading-relaxed">
            {topic.ethicsNote}
          </p>
        </aside>
      </section>

      {/* Concept Check Quiz */}
      {topic.quiz.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">
                Quick Concept Check
              </h3>
              <p className="text-sm text-slate-600 mt-0.5">
                Confirm your grasp of this topic before moving on.
              </p>
            </div>
            <div className="flex items-center gap-3">
              {answeredCount > 0 && (
                <span className="text-xs font-mono text-slate-600 tabular-nums">
                  {correctCount} / {topic.quiz.length} correct
                </span>
              )}
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retry</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-7">
            {topic.quiz.map((q, qIdx) => {
              const chosen = answers[qIdx];
              const isAnswered = chosen !== undefined;
              return (
                <div key={qIdx} className="space-y-3">
                  <p className="text-sm sm:text-[15px] font-medium text-slate-900">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isChosen = chosen === oIdx;
                      let btnStyle =
                        'bg-white border-slate-200 text-slate-700 hover:border-slate-400 hover:bg-slate-50';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                        } else if (isChosen && !isCorrect) {
                          btnStyle =
                            'bg-red-50 border-red-400 text-red-950 font-medium';
                        } else {
                          btnStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => handleSelectAnswer(qIdx, oIdx)}
                          disabled={isAnswered}
                          className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-2.5 cursor-pointer disabled:cursor-default ${btnStyle}`}
                        >
                          {isAnswered && isCorrect ? (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : isAnswered && isChosen && !isCorrect ? (
                            <XCircle
                              className="w-4 h-4 text-red-700 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <span className="text-xs font-mono text-slate-400 mt-0.5 shrink-0">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                          )}
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200/80 rounded-lg px-4 py-3 leading-relaxed">
                      <span className="font-semibold text-slate-900">
                        Explanation:{' '}
                      </span>
                      {q.rationale}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
