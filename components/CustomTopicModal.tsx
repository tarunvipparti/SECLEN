'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { buildLocalCustomTopic } from '@/lib/local-topic-builder';
import { ROLES, RoleId, SecurityTopic } from '@/lib/types';

interface CustomTopicModalProps {
  open: boolean;
  defaultRoleId: RoleId;
  initialTopic?: string;
  onClose: () => void;
  onTopicCreated: (topic: SecurityTopic) => void;
}

const SUGGESTIONS = [
  'Kerberoasting in Active Directory',
  'CSRF vs SameSite Cookies',
  'DNS Cache Poisoning & DNSSEC',
  'Buffer Overflow & Stack Canaries',
  'API Rate Limiting & BOLA (IDOR)',
  'Container Breakout Prevention',
];

export function CustomTopicModal({
  open,
  defaultRoleId,
  initialTopic = '',
  onClose,
  onTopicCreated,
}: CustomTopicModalProps) {
  const [topicInput, setTopicInput] = useState(initialTopic);
  const [roleId, setRoleId] = useState<RoleId>(defaultRoleId);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = topicInput.trim();
    if (cleaned.length < 3) {
      setError('Enter a cybersecurity topic of at least 3 characters.');
      return;
    }

    setError(null);
    const topic = buildLocalCustomTopic(cleaned, roleId);
    onTopicCreated(topic);
    setTopicInput('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-lens-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="custom-lens-title"
                  className="text-xl font-semibold text-slate-900"
                >
                  Build a Custom Topic Briefing
                </h2>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Enter any cybersecurity or ethical hacking topic to generate all
                  five perspectives, a 5-scene animated briefing, and a quiz.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="topic-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Cybersecurity Topic
                </label>
                <input
                  id="topic-name"
                  type="text"
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder="e.g., Kerberoasting in Active Directory"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600"
                />
              </div>

              <div>
                <label
                  htmlFor="topic-role"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Assign Under Role
                </label>
                <select
                  id="topic-role"
                  value={roleId}
                  onChange={(e) => setRoleId(e.target.value as RoleId)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/30 focus:border-blue-600"
                >
                  {ROLES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} — {r.discipline}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="text-xs font-medium text-slate-500 mb-2">
                  Quick ideas
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setTopicInput(s)}
                      className="px-2.5 py-1.5 text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={topicInput.trim().length < 3}
                  className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-blue-800 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <span>Build Briefing</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
