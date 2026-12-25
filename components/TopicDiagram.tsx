'use client';

import { motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  FileCode2,
  KeyRound,
  Layers,
  Lock,
  Radio,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  User,
} from 'lucide-react';
import { DiagramType, PERSPECTIVES, PerspectiveId, VideoScene } from '@/lib/types';

interface TopicDiagramProps {
  diagramType: DiagramType;
  scene: VideoScene;
  progress: number; // 0..1 within current scene
  perspective: PerspectiveId;
  isPlaying: boolean;
}

const TONE_MAP = {
  nominal: {
    stroke: '#3B82F6',
    soft: 'rgba(59, 130, 246, 0.16)',
    border: 'rgba(96, 165, 250, 0.45)',
    text: '#BFDBFE',
    icon: Radio,
  },
  warning: {
    stroke: '#F59E0B',
    soft: 'rgba(245, 158, 11, 0.16)',
    border: 'rgba(251, 191, 36, 0.5)',
    text: '#FDE68A',
    icon: AlertTriangle,
  },
  critical: {
    stroke: '#EF4444',
    soft: 'rgba(239, 68, 68, 0.18)',
    border: 'rgba(248, 113, 113, 0.55)',
    text: '#FECACA',
    icon: ShieldAlert,
  },
  protected: {
    stroke: '#10B981',
    soft: 'rgba(16, 185, 129, 0.16)',
    border: 'rgba(52, 211, 153, 0.5)',
    text: '#A7F3D0',
    icon: ShieldCheck,
  },
} as const;

function getNodeIcons(diagramType: DiagramType) {
  switch (diagramType) {
    case 'query-ast':
      return [User, FileCode2, Database, Shield];
    case 'auth-graph':
      return [User, KeyRound, Lock, Server];
    case 'log-pipeline':
      return [Server, Layers, Database, ShieldCheck];
    case 'defense-layers':
      return [User, Shield, Lock, CheckCircle2];
    case 'packet-flow':
    default:
      return [User, Radio, Server, Shield];
  }
}

export function TopicDiagram({
  diagramType,
  scene,
  progress,
  perspective,
  isPlaying,
}: TopicDiagramProps) {
  const tone = TONE_MAP[scene.statusTone] || TONE_MAP.nominal;
  const StatusIcon = tone.icon;
  const perspectiveMeta =
    PERSPECTIVES.find((p) => p.id === perspective) || PERSPECTIVES[0];
  const nodeIcons = getNodeIcons(diagramType);

  // Determine which node index is highlighted based on scene stage & playback progress
  const activeStep = Math.min(
    3,
    Math.floor(progress * 4)
  );
  const pulseLeftPct = 12.5 + Math.min(1, progress) * 75;

  return (
    <div className="relative w-full h-full flex flex-col justify-between overflow-hidden select-none">
      {/* Subtle architectural coordinate grid */}
      <div
        className="absolute inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.35) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Ambient directional glow matched to scene tone */}
      <motion.div
        animate={{
          opacity: isPlaying ? 0.35 : 0.22,
        }}
        transition={{ duration: 0.4 }}
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[260px] rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: tone.stroke }}
      />

      {/* Top Stage Header */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-5 sm:px-7 pt-5">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-300 min-w-0">
          <span className="tabular-nums text-slate-400">
            Scene 0{scene.index + 1} / 05
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="truncate text-slate-100 font-medium">
            {scene.title}
          </span>
        </div>

        <div
          className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded border shrink-0 whitespace-nowrap"
          style={{
            backgroundColor: tone.soft,
            borderColor: tone.border,
            color: tone.text,
          }}
        >
          <StatusIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{scene.statusLabel}</span>
        </div>
      </div>

      {/* Central Visual Diagram Stage */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 py-4">
        {diagramType === 'defense-layers' ? (
          <div className="relative w-full max-w-2xl flex items-center justify-between gap-3 sm:gap-5">
            {/* Concentric shield layers backdrop */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {[220, 165, 110].map((size, idx) => (
                <motion.div
                  key={size}
                  animate={{
                    scale: activeStep >= idx ? 1 : 0.96,
                    opacity: activeStep >= idx ? 0.32 : 0.12,
                  }}
                  transition={{ duration: 0.4 }}
                  className="absolute rounded-full border"
                  style={{
                    width: size,
                    height: size,
                    borderColor:
                      activeStep === idx ? tone.stroke : 'rgba(148,163,184,0.45)',
                  }}
                />
              ))}
            </div>

            {scene.nodeLabels.map((label, idx) => {
              const Icon = nodeIcons[idx] || Shield;
              const isCurrent = idx === activeStep;
              const isReached = idx <= activeStep;
              return (
                <motion.div
                  key={`${scene.id}-layer-${idx}`}
                  animate={{
                    scale: isCurrent ? 1.05 : 1,
                    opacity: isReached ? 1 : 0.52,
                  }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10 flex-1 min-w-0 flex flex-col items-center text-center"
                >
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center border transition-colors"
                    style={{
                      backgroundColor: isCurrent
                        ? tone.soft
                        : 'rgba(15, 23, 42, 0.88)',
                      borderColor: isCurrent
                        ? tone.stroke
                        : isReached
                          ? 'rgba(148,163,184,0.5)'
                          : 'rgba(71,85,105,0.45)',
                    }}
                  >
                    <Icon
                      className="w-5 h-5 sm:w-6 sm:h-6"
                      style={{ color: isCurrent ? tone.text : '#CBD5E1' }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="mt-2.5 text-[11px] sm:text-xs font-mono text-slate-100 leading-tight px-1 truncate max-w-full">
                    {label}
                  </span>
                  <span className="mt-0.5 text-[10px] font-mono text-slate-400 tabular-nums">
                    Layer {idx + 1}
                  </span>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="relative w-full max-w-2xl">
            {/* Connecting track line */}
            <div className="absolute left-[12.5%] right-[12.5%] top-[28px] sm:top-[32px] h-[2px] bg-slate-700/80 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: `${Math.max(4, Math.min(100, progress * 100))}%`,
                  backgroundColor: tone.stroke,
                }}
              />
            </div>

            {/* Moving signal packet indicator */}
            <motion.div
              className="absolute top-[22px] sm:top-[26px] w-3.5 h-3.5 -ml-1.5 rounded-full border-2 border-[#0B1220]"
              style={{
                left: `${pulseLeftPct}%`,
                backgroundColor: tone.stroke,
                boxShadow: `0 0 14px ${tone.stroke}`,
              }}
            />

            {/* 4 Interactive Stage Nodes */}
            <div className="relative z-10 grid grid-cols-4 gap-2 sm:gap-4">
              {scene.nodeLabels.map((label, idx) => {
                const Icon = nodeIcons[idx] || Server;
                const isCurrent = idx === activeStep;
                const isPassed = idx < activeStep;
                return (
                  <motion.div
                    key={`${scene.id}-node-${idx}`}
                    animate={{
                      y: isCurrent ? -4 : 0,
                      opacity: idx <= activeStep ? 1 : 0.56,
                    }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center text-center min-w-0"
                  >
                    <div
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center border transition-colors"
                      style={{
                        backgroundColor: isCurrent
                          ? tone.soft
                          : 'rgba(15, 23, 42, 0.92)',
                        borderColor: isCurrent
                          ? tone.stroke
                          : isPassed
                            ? tone.border
                            : 'rgba(100, 116, 139, 0.45)',
                      }}
                    >
                      <Icon
                        className="w-6 h-6"
                        style={{
                          color: isCurrent
                            ? tone.text
                            : isPassed
                              ? '#E2E8F0'
                              : '#94A3B8',
                        }}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="mt-3 text-[11px] sm:text-xs font-mono font-medium text-slate-100 leading-tight truncate max-w-full px-1">
                      {label}
                    </span>
                    <span className="mt-0.5 text-[10px] font-mono text-slate-400 tabular-nums">
                      Step {idx + 1}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Technical Flow Caption Bar */}
            <div className="mt-6 flex items-center justify-center">
              <div className="px-3.5 py-2 rounded-lg bg-slate-900/90 border border-slate-700/70 text-[11px] sm:text-xs text-slate-200 font-mono text-center max-w-lg">
                {scene.visualCaption}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Scrim: Narration Captions + Active Perspective Note */}
      <div className="relative z-10 px-5 sm:px-7 pb-5 pt-6 bg-gradient-to-t from-[#060B14]/95 via-[#060B14]/75 to-transparent">
        <div className="flex flex-col gap-1.5 max-w-3xl">
          <div className="flex items-center gap-2 text-[11px] font-medium">
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: perspectiveMeta.accentHex }}
              aria-hidden="true"
            />
            <span className="text-slate-300">
              {perspectiveMeta.label} Lens:
            </span>
            <span className="text-slate-100 truncate">
              {scene.perspectiveNotes[perspective] || scene.visualCaption}
            </span>
          </div>
          <p className="text-sm sm:text-[15px] text-white leading-relaxed font-normal">
            {scene.narration}
          </p>
        </div>
      </div>
    </div>
  );
}
