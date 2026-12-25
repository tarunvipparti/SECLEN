'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Captions,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  PERSPECTIVES,
  PerspectiveId,
  SecurityTopic,
} from '@/lib/types';
import { TopicDiagram } from './TopicDiagram';

interface VideoBriefingPlayerProps {
  topic: SecurityTopic;
  perspective: PerspectiveId;
  onCompleteTopic?: () => void;
}

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

export function VideoBriefingPlayer({
  topic,
  perspective,
  onCompleteTopic,
}: VideoBriefingPlayerProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneElapsed, setSceneElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showCaptions, setShowCaptions] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const elapsedRef = useRef(0);
  const completedFiredRef = useRef(false);

  const scenes = topic.scenes;
  const activeScene = scenes[sceneIndex] || scenes[0];

  const totalDuration = useMemo(
    () => scenes.reduce((acc, s) => acc + s.durationSec, 0),
    [scenes]
  );

  const elapsedBeforeCurrent = useMemo(
    () => scenes.slice(0, sceneIndex).reduce((acc, s) => acc + s.durationSec, 0),
    [scenes, sceneIndex]
  );

  const totalElapsed = Math.min(totalDuration, elapsedBeforeCurrent + sceneElapsed);
  const overallPercent = totalDuration > 0 ? (totalElapsed / totalDuration) * 100 : 0;
  const sceneProgress =
    activeScene && activeScene.durationSec > 0
      ? Math.min(1, sceneElapsed / activeScene.durationSec)
      : 0;

  // Stop browser speech synthesis cleanly on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Speak scene narration locally using the built-in Web Speech API (zero network/API)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const synth = window.speechSynthesis;

    if (!voiceEnabled || !isPlaying || !activeScene) {
      if (synth) synth.cancel();
      return;
    }

    if (!synth) {
      const timer = globalThis.setTimeout(() => {
        setAudioError('Built-in voice narration is not supported in this browser.');
      }, 0);
      return () => globalThis.clearTimeout(timer);
    }

    const narrationText = `${activeScene.narration} ${
      activeScene.perspectiveNotes[perspective] || ''
    }`.trim();

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(narrationText);
    utterance.rate = Math.max(0.5, Math.min(2, speed));
    utterance.pitch = 1;
    utterance.lang = 'en-US';
    utterance.onerror = (event) => {
      if (event.error !== 'interrupted' && event.error !== 'canceled') {
        setAudioError('Voice playback was interrupted by the browser.');
      }
    };

    try {
      synth.speak(utterance);
    } catch {
      const timer = globalThis.setTimeout(() => {
        setAudioError('Unable to start local voice narration.');
      }, 0);
      return () => globalThis.clearTimeout(timer);
    }

    return () => {
      synth.cancel();
    };
  }, [voiceEnabled, isPlaying, sceneIndex, perspective, activeScene, speed]);

  // Advance scene clock while playing (all state updates happen directly in the timer handler)
  useEffect(() => {
    if (!isPlaying || !activeScene) return;
    const tickMs = 100;
    const timer = window.setInterval(() => {
      const next = elapsedRef.current + (tickMs / 1000) * speed;
      if (next >= activeScene.durationSec) {
        if (sceneIndex < scenes.length - 1) {
          elapsedRef.current = 0;
          setSceneIndex(sceneIndex + 1);
          setSceneElapsed(0);
        } else {
          elapsedRef.current = activeScene.durationSec;
          setSceneElapsed(activeScene.durationSec);
          setIsPlaying(false);
          if (!completedFiredRef.current) {
            completedFiredRef.current = true;
            onCompleteTopic?.();
          }
        }
      } else {
        elapsedRef.current = next;
        setSceneElapsed(next);
      }
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, speed, activeScene, sceneIndex, scenes.length, onCompleteTopic]);

  const handleScrub = (percent: number) => {
    const targetSec = (percent / 100) * totalDuration;
    let running = 0;
    for (let i = 0; i < scenes.length; i++) {
      if (targetSec <= running + scenes[i].durationSec || i === scenes.length - 1) {
        const clamped = Math.max(0, Math.min(scenes[i].durationSec, targetSec - running));
        elapsedRef.current = clamped;
        completedFiredRef.current = false;
        setSceneIndex(i);
        setSceneElapsed(clamped);
        break;
      }
      running += scenes[i].durationSec;
    }
  };

  const handleJumpScene = (idx: number) => {
    elapsedRef.current = 0;
    completedFiredRef.current = false;
    setSceneIndex(idx);
    setSceneElapsed(0);
    setAudioError(null);
  };

  const handleReset = () => {
    elapsedRef.current = 0;
    completedFiredRef.current = false;
    setSceneIndex(0);
    setSceneElapsed(0);
    setIsPlaying(false);
    setAudioError(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const formatTime = (sec: number) => {
    const rounded = Math.max(0, Math.floor(sec));
    const m = Math.floor(rounded / 60);
    const s = rounded % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const activePerspectiveMeta =
    PERSPECTIVES.find((p) => p.id === perspective) || PERSPECTIVES[0];

  if (!activeScene) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Main 16:9 Video Stage */}
      <div className="lg:col-span-8 flex flex-col bg-[#0B1220] rounded-xl overflow-hidden border border-slate-800">
        <div className="relative aspect-[16/9] min-h-[260px] w-full">
          <TopicDiagram
            diagramType={topic.diagramType}
            scene={activeScene}
            progress={sceneProgress}
            perspective={perspective}
            isPlaying={isPlaying}
          />
          {!showCaptions && (
            <div className="absolute inset-x-0 bottom-0 h-20 bg-[#060B14]/90 z-20 flex items-center justify-center px-6 text-xs text-slate-400 font-mono">
              Captions hidden · {activePerspectiveMeta.label} lens active
            </div>
          )}
        </div>

        {/* Interactive Scrubber & Transport Controls */}
        <div className="bg-[#0F172A] border-t border-slate-800 px-4 sm:px-5 py-3.5 space-y-3">
          {/* Chapter-segmented scrub bar */}
          <div className="relative flex items-center gap-1">
            {scenes.map((sc, idx) => {
              const weight = (sc.durationSec / totalDuration) * 100;
              const filled =
                idx < sceneIndex
                  ? 100
                  : idx === sceneIndex
                    ? sceneProgress * 100
                    : 0;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleJumpScene(idx)}
                  style={{ width: `${weight}%` }}
                  aria-label={`Jump to scene ${idx + 1}: ${sc.title}`}
                  className="group relative h-2 rounded-full bg-slate-700/80 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <span
                    className="block h-full transition-all duration-100 rounded-full"
                    style={{
                      width: `${filled}%`,
                      backgroundColor: activePerspectiveMeta.accentHex,
                    }}
                  />
                </button>
              );
            })}
            <input
              type="range"
              min={0}
              max={100}
              step={0.5}
              value={overallPercent}
              onChange={(e) => handleScrub(Number(e.target.value))}
              aria-label="Video briefing timeline scrubber"
              className="sr-only"
            />
          </div>

          {/* Transport Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                style={{ backgroundColor: activePerspectiveMeta.accentHex }}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Play Briefing
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleJumpScene(Math.max(0, sceneIndex - 1))}
                disabled={sceneIndex === 0}
                aria-label="Previous scene"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  handleJumpScene(Math.min(scenes.length - 1, sceneIndex + 1))
                }
                disabled={sceneIndex >= scenes.length - 1}
                aria-label="Next scene"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart briefing"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>

              <span className="ml-2 text-xs font-mono text-slate-300 tabular-nums whitespace-nowrap">
                {formatTime(totalElapsed)} / {formatTime(totalDuration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setVoiceEnabled((v) => !v);
                  setAudioError(null);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  voiceEnabled
                    ? 'bg-slate-800 text-white border-slate-500'
                    : 'bg-transparent text-slate-300 border-slate-700 hover:text-white hover:border-slate-500'
                }`}
              >
                {voiceEnabled ? (
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{voiceEnabled ? 'Voiceover On' : 'Voiceover Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCaptions((c) => !c)}
                aria-label={showCaptions ? 'Hide captions' : 'Show captions'}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  showCaptions
                    ? 'bg-slate-800 text-white border-slate-600'
                    : 'bg-transparent text-slate-400 border-slate-700 hover:text-white'
                }`}
              >
                <Captions className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg p-0.5">
                {SPEED_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSpeed(opt)}
                    className={`px-2 py-1 text-[11px] font-mono rounded-md transition-colors tabular-nums cursor-pointer ${
                      speed === opt
                        ? 'bg-slate-700 text-white font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {opt}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {audioError && (
            <p className="text-xs text-amber-300 bg-amber-950/50 border border-amber-800/60 rounded-lg px-3 py-2">
              {audioError}
            </p>
          )}
        </div>
      </div>

      {/* Right Zone: Scene Chapters Deck */}
      <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-slate-100">
            <h4 className="text-sm font-semibold text-slate-900">
              Video Chapters
            </h4>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              {scenes.length} scenes · {formatTime(totalDuration)}
            </span>
          </div>

          <div className="mt-3 divide-y divide-slate-100">
            {scenes.map((sc, idx) => {
              const isActive = idx === sceneIndex;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleJumpScene(idx)}
                  className={`w-full text-left py-3 px-2.5 rounded-lg transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <div className="min-w-0">
                    <div
                      className={`text-[11px] font-mono tabular-nums ${
                        isActive ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      0{idx + 1}. {sc.statusLabel}
                    </div>
                    <div className="text-sm font-medium mt-0.5 leading-snug">
                      {sc.title}
                    </div>
                  </div>
                  <span
                    className={`text-xs font-mono tabular-nums shrink-0 mt-0.5 ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {sc.durationSec}s
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
          Switch the explanation mode below to update both the written guide and the
          live <span className="font-medium text-slate-900">{activePerspectiveMeta.label}</span> cue inside each video scene.
        </p>
      </aside>
    </div>
  );
}
