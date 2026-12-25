'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, Search, ShieldAlert, Terminal } from 'lucide-react';
import { SECURITY_TOOLS, TOOL_CATEGORIES, TOTAL_TOOL_COMMANDS } from '@/lib/tools';
import { ROLES, RoleId, SecurityTool, ToolCommand } from '@/lib/types';

type ToolLens = 'plainEnglish' | 'redTeamUse' | 'blueTeamUse';

interface ToolsDirectoryProps {
  activeRoleId: RoleId;
  focusedToolId?: string | null;
  onSelectTool?: (toolId: string) => void;
}

const TOOL_LENSES: { id: ToolLens; label: string; dotColor: string }[] = [
  { id: 'plainEnglish', label: 'Plain English', dotColor: '#1D4ED8' },
  { id: 'redTeamUse', label: 'Ethical / Red Team', dotColor: '#B91C1C' },
  { id: 'blueTeamUse', label: 'Defender / Blue Team', dotColor: '#0F766E' },
];

export function ToolsDirectory({
  activeRoleId,
  focusedToolId,
  onSelectTool,
}: ToolsDirectoryProps) {
  const [category, setCategory] = useState<string>('All');
  const [roleFilter, setRoleFilter] = useState<RoleId | 'all'>('all');
  const [search, setSearch] = useState('');
  const [lens, setLens] = useState<ToolLens>('plainEnglish');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [stageState, setStageState] = useState<{ toolId: string; stage: string }>({
    toolId: '',
    stage: 'All',
  });
  const [selectedToolId, setSelectedToolId] = useState<string>(
    focusedToolId || SECURITY_TOOLS[0].id
  );

  const effectiveSelectedId = focusedToolId || selectedToolId;

  const filteredTools = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SECURITY_TOOLS.filter((tool) => {
      if (category !== 'All' && tool.category !== category) return false;
      if (roleFilter !== 'all' && !tool.roles.includes(roleFilter)) return false;
      if (!q) return true;
      const matchesMeta =
        tool.name.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.summary.toLowerCase().includes(q) ||
        tool.safeCommand.toLowerCase().includes(q);
      if (matchesMeta) return true;
      return Boolean(
        tool.commands?.some(
          (c) =>
            c.command.toLowerCase().includes(q) ||
            c.purpose.toLowerCase().includes(q) ||
            c.flags.toLowerCase().includes(q) ||
            c.stage?.toLowerCase().includes(q)
        )
      );
    });
  }, [category, roleFilter, search]);

  const activeTool: SecurityTool =
    SECURITY_TOOLS.find((t) => t.id === effectiveSelectedId) ||
    filteredTools[0] ||
    SECURITY_TOOLS[0];

  const toolCommands: ToolCommand[] = useMemo(() => {
    if (activeTool.commands && activeTool.commands.length > 0) {
      return activeTool.commands;
    }
    return [
      {
        stage: 'Baseline',
        command: activeTool.safeCommand,
        purpose: activeTool.safeCommandLabel,
        flags: 'Authorized lab/defensive example',
      },
    ];
  }, [activeTool]);

  const availableStages = useMemo(() => {
    const stages = Array.from(
      new Set(toolCommands.map((c) => c.stage).filter((s): s is string => Boolean(s)))
    );
    return stages.length > 1 ? ['All', ...stages] : [];
  }, [toolCommands]);

  const activeStage =
    stageState.toolId === activeTool.id && availableStages.includes(stageState.stage)
      ? stageState.stage
      : 'All';

  const visibleCommands = useMemo(() => {
    if (activeStage === 'All') return toolCommands;
    return toolCommands.filter((c) => c.stage === activeStage);
  }, [toolCommands, activeStage]);

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  const handlePickTool = (id: string) => {
    setSelectedToolId(id);
    setStageState({ toolId: id, stage: 'All' });
    onSelectTool?.(id);
  };

  const handleResetFilters = () => {
    setCategory('All');
    setRoleFilter('all');
    setSearch('');
  };

  return (
    <section
      id="tools"
      className="scroll-mt-20 bg-white border-t border-slate-200 py-14 sm:py-16"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-slate-500 font-mono tabular-nums">
              {SECURITY_TOOLS.length} Real-World Tools · {TOTAL_TOOL_COMMANDS} Commands & Flag Guides
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Cybersecurity & Ethical Hacking Tools
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Every essential tool organized by category and role with plain-English,
              red-team, and blue-team explanations plus complete authorized-lab command
              and flag references.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tools, flags, or commands…"
              aria-label="Search cybersecurity tools and commands"
              className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
        </div>

        {/* Category & Role Filters */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {TOOL_CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-600">
            <span className="font-medium text-slate-500">Filter by role:</span>
            <button
              type="button"
              onClick={() => setRoleFilter('all')}
              className={`font-medium transition-colors cursor-pointer ${
                roleFilter === 'all'
                  ? 'text-[#1D4ED8] underline underline-offset-4'
                  : 'hover:text-slate-900'
              }`}
            >
              All Roles
            </button>
            <button
              type="button"
              onClick={() => setRoleFilter(activeRoleId)}
              className={`font-medium transition-colors cursor-pointer ${
                roleFilter === activeRoleId
                  ? 'text-[#1D4ED8] underline underline-offset-4'
                  : 'hover:text-slate-900'
              }`}
            >
              Current Role Only
            </button>
            {ROLES.filter((r) => r.id !== activeRoleId).map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => setRoleFilter(role.id)}
                className={`font-medium transition-colors cursor-pointer ${
                  roleFilter === role.id
                    ? 'text-[#1D4ED8] underline underline-offset-4'
                    : 'hover:text-slate-900'
                }`}
              >
                {role.shortTitle}
              </button>
            ))}
            {(category !== 'All' || roleFilter !== 'all' || search.trim() !== '') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="ml-auto inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 font-medium cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Two-Zone Tool Catalog + Perspective & Command Reference Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Tool Grid List */}
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-500 font-mono tabular-nums">
              <span>Showing {filteredTools.length} of {SECURITY_TOOLS.length} tools</span>
              <span>Click any tool for commands</span>
            </div>

            {filteredTools.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center space-y-3">
                <p className="text-sm text-slate-600">
                  No tools or commands match those filters.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset all filters</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[820px] overflow-y-auto subtle-scroll pr-1">
                {filteredTools.map((tool) => {
                  const isActive = tool.id === activeTool.id;
                  const roleNames = tool.roles
                    .map((rid) => ROLES.find((r) => r.id === rid)?.shortTitle)
                    .filter(Boolean)
                    .join(' · ');
                  const cmdCount = tool.commands ? tool.commands.length : 1;

                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => handlePickTool(tool.id)}
                      className={`text-left rounded-xl p-4 border transition-all cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                          : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <div>
                        <div
                          className={`text-[11px] font-medium ${
                            isActive ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {tool.category} · {tool.license}
                        </div>
                        <div className="mt-1 text-base font-semibold">
                          {tool.name}
                        </div>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed line-clamp-2 ${
                            isActive ? 'text-slate-300' : 'text-slate-600'
                          }`}
                        >
                          {tool.summary}
                        </p>
                      </div>
                      <div
                        className={`mt-3 pt-2.5 border-t text-[11px] font-mono tabular-nums flex items-center justify-between gap-2 ${
                          isActive
                            ? 'border-slate-700 text-slate-300'
                            : 'border-slate-100 text-slate-500'
                        }`}
                      >
                        <span className="truncate">{roleNames}</span>
                        <span className="shrink-0">{cmdCount} cmds</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Sticky Selected Tool Detail + Complete Command Reference */}
          <aside className="lg:col-span-6 lg:sticky lg:top-24 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 space-y-5">
            <div className="pb-4 border-b border-slate-200">
              <div className="text-xs font-medium text-slate-500">
                {activeTool.category} · {activeTool.license} ·{' '}
                <span className="font-mono tabular-nums">
                  {toolCommands.length} documented commands
                </span>
              </div>
              <h3 className="mt-1.5 text-2xl font-bold text-slate-900">
                {activeTool.name}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {activeTool.summary}
              </p>
            </div>

            {/* Tool Perspective Switcher */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit max-w-full">
                {TOOL_LENSES.map((item) => {
                  const active = item.id === lens;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLens(item.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.dotColor }}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-lg bg-white border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed">
                {activeTool[lens]}
              </div>
            </div>

            {/* Complete Multi-Command & Flag Reference */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <Terminal className="w-4 h-4 text-slate-700" aria-hidden="true" />
                  <span>Command & Flag Reference</span>
                </h4>
                <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                  {visibleCommands.length} / {toolCommands.length} shown
                </span>
              </div>

              {availableStages.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {availableStages.map((stage) => {
                    const active = stage === activeStage;
                    return (
                      <button
                        key={stage}
                        type="button"
                        onClick={() =>
                          setStageState({ toolId: activeTool.id, stage })
                        }
                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                        }`}
                      >
                        {stage}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="space-y-3 max-h-[440px] overflow-y-auto subtle-scroll pr-1">
                {visibleCommands.map((cmd, idx) => {
                  const key = `${activeTool.id}-${cmd.stage || 'cmd'}-${idx}`;
                  const isCopied = copiedKey === key;

                  return (
                    <div
                      key={key}
                      className="rounded-lg border border-slate-200 bg-white overflow-hidden"
                    >
                      <div className="px-3.5 py-2.5 bg-[#0F172A] flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          {cmd.stage && (
                            <div className="text-[10px] font-medium tracking-wide uppercase text-slate-400 mb-1">
                              {cmd.stage}
                            </div>
                          )}
                          <pre className="text-[12px] leading-relaxed font-mono text-slate-100 overflow-x-auto whitespace-pre-wrap break-all sm:break-normal">
                            <code>{cmd.command}</code>
                          </pre>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopyText(cmd.command, key)}
                          aria-label={`Copy command: ${cmd.purpose}`}
                          className="inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-white shrink-0 pt-0.5 cursor-pointer"
                        >
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>{isCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <div className="px-3.5 py-2.5 space-y-1">
                        <p className="text-xs text-slate-800 leading-relaxed font-medium">
                          {cmd.purpose}
                        </p>
                        <p className="text-[11px] font-mono text-slate-500 leading-relaxed">
                          Flags: {cmd.flags}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Authorized Ethics Reminder */}
            <div className="rounded-lg bg-amber-50/70 border border-amber-200 p-3.5 flex items-start gap-2.5 text-xs text-amber-950/90 leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{activeTool.ethicsReminder}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
