import { useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle, ArrowDown, ArrowRight, Ban, BellRing, Bot, CalendarClock, Clock3, CheckCircle2, ChevronDown, ChevronRight, CornerDownLeft, Database, EyeOff, FileCheck2,
  History, Info, KeyRound, Layers, Link2, MessageCircleQuestion, PenLine, ScanSearch, ShieldCheck, ToggleRight, UserCheck, UserRound, type LucideIcon,
} from 'lucide-react';
import { type AgentCode, type PageDef } from '../i18n/routes';
import { useLocale } from '../i18n/context';
import { trailFor } from '../seo/head';
import { agentCard } from '../content/agentCard';
import type { AgentCard, AgentScreen } from '../content/types';
import { Eyebrow, FaqList, LinkButton, Section, StatusBadge, TextLink } from '../components/ui';
import { CtaBand } from '../components/CtaBand';
import { site } from '../config/site';
import { agentIcons } from '../components/agentIcons';
import { Kicker, ProductHero } from '../components/product/Hero';
import { BandHead, NumberedList, bandTitle } from '../components/product/bands';
import { ModuleCard } from '../components/product/ModuleCard';

/** Single availability switch (config/site.ts): 'soon' adds the badge and the coming-soon line; 'live' renders as is. */
const soon = site.aiAgents.status === 'soon';
function SoonLine() {
  const h = useHub();
  return soon ? <p className="mt-6 flex flex-wrap items-center gap-2.5 text-[15.5px] leading-relaxed text-white/85"><StatusBadge status="soon" />{h.soonLine}</p> : null;
}

const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? '');
const useHub = () => useLocale().c.pages.agentsHub;
/** All 20 agents in list order (their number on the hub). */
/** Card grid per agent group, so no group ends on a lone card: 4 → 2×2 / one row of 4, 5 → 3 + 2 wider cards. */
const groupGrid = (n: number) => n === 4 ? 'lg:grid-cols-2 xl:grid-cols-4'
  : n % 3 === 2 ? 'lg:grid-cols-6 lg:[&>*]:col-span-2 lg:[&>*:nth-last-child(-n+2)]:col-span-3'
  : 'lg:grid-cols-3';
const useAllAgents = () => useLocale().c.agents.groups.flatMap(g => g.agents);

/* ── Code-built illustration: an agent's proposals waiting for a person (sample data) ───────────────────────────── */
const toneCls = { warn: 'bg-amber-50 text-amber-900 ring-amber-600/30', ok: 'bg-emerald-50 text-emerald-800 ring-emerald-600/30', info: 'bg-brand-50 text-brand-800 ring-brand-600/25' };
const toneIcon = { warn: AlertTriangle, ok: CheckCircle2, info: Info };
const toneIconCls = { warn: 'text-amber-600', ok: 'text-emerald-600', info: 'text-brand-600' };

function AgentWindow({ crumb, screen, who, label, dark = false }: { crumb: string; screen: AgentScreen; who: string; label: string; dark?: boolean }) {
  const d = useHub().detail;
  return (
    <figure className="min-w-0">
      <div className="scene-wrap">
        <div role="img" aria-label={label}
          className="overflow-hidden rounded-[1.1em] border border-line bg-white text-[clamp(12px,2.5cqw,15px)] text-ink shadow-[0_0.2em_0.5em_rgba(11,37,69,.06),0_1.6em_3em_-1.2em_rgba(11,37,69,.35)]">
          <div className="flex items-center gap-[0.4em] border-b border-line bg-canvas px-[0.9em] py-[0.6em]">
            {['bg-rose-300', 'bg-amber-300', 'bg-emerald-300'].map(c => <span key={c} className={`h-[0.55em] w-[0.55em] shrink-0 rounded-full ${c}`} />)}
            <span className="ml-[0.6em] flex min-w-0 items-center gap-[0.25em] truncate text-[0.78em] text-ink-muted">HROnline<ChevronRight className="h-[1em] w-[1em] shrink-0" />AI Agent<ChevronRight className="h-[1em] w-[1em] shrink-0" /><span className="truncate">{crumb}</span></span>
            <span className="ml-auto shrink-0 rounded-full bg-amber-50 px-[0.6em] py-[0.15em] text-[0.7em] font-semibold text-amber-900 ring-1 ring-inset ring-amber-600/30">{d.sample}</span>
          </div>
          <div className="p-[1.1em]">
            <p className="text-[1.05em] font-bold tracking-[-0.01em]">{screen.title}</p>
            <p className="mt-[0.2em] text-[0.82em] text-ink-muted">{screen.context}</p>
            <ul className="mt-[0.9em] space-y-[0.55em]">
              {screen.rows.map(r => {
                const I = toneIcon[r.tone];
                return (
                  <li key={r.who + r.text} className="flex gap-[0.65em] rounded-[0.8em] border border-line bg-white p-[0.7em]">
                    <I className={`mt-[0.1em] h-[1.05em] w-[1.05em] shrink-0 ${toneIconCls[r.tone]}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-[0.5em] gap-y-[0.2em]">
                        <span className="text-[0.88em] font-semibold">{r.who}</span>
                        <span className={`rounded-full px-[0.55em] py-[0.05em] text-[0.7em] font-semibold ring-1 ring-inset ${toneCls[r.tone]}`}>{r.tag}</span>
                      </div>
                      <p className="mt-[0.2em] text-[0.84em] leading-snug text-ink">{r.text}</p>
                      <p className="mt-[0.3em] flex items-center gap-[0.3em] text-[0.72em] text-brand-700"><Link2 className="h-[1em] w-[1em] shrink-0" /><span className="min-w-0 truncate">{d.source}: {r.source}</span></p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-[0.9em] flex flex-wrap items-center gap-[0.6em] border-t border-line pt-[0.8em]">
              <span className="flex min-w-0 flex-1 items-center gap-[0.35em] text-[0.78em] font-medium text-ink-muted"><UserCheck className="h-[1.1em] w-[1.1em] shrink-0 text-accent-700" />{fill(d.waiting, { who })}</span>
              <span className="rounded-[0.6em] border border-line px-[0.8em] py-[0.35em] text-[0.78em] font-semibold text-ink">{screen.actions[1]}</span>
              <span className="rounded-[0.6em] bg-brand-700 px-[0.8em] py-[0.35em] text-[0.78em] font-semibold text-white">{screen.actions[0]}</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption className={`mt-3 text-center text-[13px] ${dark ? 'text-white/75' : 'text-ink-muted'}`}>{d.sample}</figcaption>
    </figure>
  );
}

/* ── Agent card (hub list, related agents) ───────────────────────────────────────────────────────────────────── */
function AgentTile({ a, n, level = 'h4' }: { a: AgentCard; n: number; level?: 'h3' | 'h4' }) {
  const { c, path } = useLocale();
  const h = useHub();
  const d = c.agents.details?.[a.code];
  const I = agentIcons[a.icon];
  const H = level;
  return (
    <li className="min-w-0">
      <Link to={path(`agent:${a.code}`)} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition sm:p-6 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-float motion-reduce:transform-none">
        <span className="flex items-center justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-accent-300"><I className="h-5 w-5" aria-hidden="true" /></span>
          <span className="text-[13px] font-semibold tabular-nums text-ink-soft" aria-hidden="true">{String(n).padStart(2, '0')}</span>
        </span>
        <H className="mt-4 flex items-center gap-1.5 text-[18px] sm:mt-5 font-semibold tracking-[-0.015em] text-ink group-hover:text-brand-700">
          {a.name}<ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
        </H>
        <span className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted">{a.short}</span>
        {soon && <span className="mt-3"><StatusBadge status="soon" /></span>}
        {a.status && a.status !== 'live' && <span className="mt-3 flex flex-wrap items-center gap-2 text-[13px] text-ink-muted"><StatusBadge status={a.status} />{a.statusNote}</span>}
        {d && (
          <span className="mt-4 flex items-start gap-2 border-t border-line pt-3.5 text-[14px] leading-snug sm:mt-5 sm:pt-4">
            <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />
            <span><span className="font-semibold text-ink">{h.decides}: </span><span className="text-ink-muted">{d.who}</span></span>
          </span>
        )}
      </Link>
    </li>
  );
}

/* ── Code-built illustration: a sample question and the agent's answer (detail hero) ─────────────────────────────── */
function ChatWindow({ name, chat, who }: { name: string; chat: { q: string; a: string }; who: string }) {
  const d = useHub().detail;
  return (
    <figure className="min-w-0" aria-label={fill(d.chatLabel, { name })}>
      <div className="scene-wrap">
        <div className="overflow-hidden rounded-[1.1em] border border-line bg-white text-[clamp(13px,2.6cqw,15.5px)] text-ink shadow-[0_0.2em_0.5em_rgba(11,37,69,.06),0_1.6em_3em_-1.2em_rgba(11,37,69,.35)]">
          <div className="flex items-center gap-[0.4em] border-b border-line bg-canvas px-[0.9em] py-[0.6em]" aria-hidden="true">
            {['bg-rose-300', 'bg-amber-300', 'bg-emerald-300'].map(c => <span key={c} className={`h-[0.55em] w-[0.55em] shrink-0 rounded-full ${c}`} />)}
            <span className="ml-[0.6em] flex min-w-0 items-center gap-[0.25em] truncate text-[0.78em] text-ink-muted">HROnline<ChevronRight className="h-[1em] w-[1em] shrink-0" />AI Agent<ChevronRight className="h-[1em] w-[1em] shrink-0" /><span className="truncate">{name}</span></span>
          </div>
          <div className="p-[1.1em]">
            <div className="flex flex-wrap items-center justify-between gap-[0.5em]">
              <p className="text-[1.05em] font-bold tracking-[-0.01em]">{d.chatTitle}</p>
              <span className="rounded-full bg-amber-50 px-[0.6em] py-[0.15em] text-[0.72em] font-semibold text-amber-900 ring-1 ring-inset ring-amber-600/30">{d.sample}</span>
            </div>
            <div className="mt-[1em] flex flex-col items-end">
              <span className="text-[0.75em] font-semibold text-ink-muted">{d.chatYou}</span>
              <p className="mt-[0.3em] max-w-[88%] rounded-[1em] rounded-tr-[0.3em] bg-brand-700 px-[0.9em] py-[0.6em] text-[0.92em] leading-snug text-white"><span className="sr-only">{d.chatYou}: </span>{chat.q}</p>
            </div>
            <div className="mt-[0.9em] flex gap-[0.6em]">
              <span className="flex h-[2.1em] w-[2.1em] shrink-0 items-center justify-center rounded-full bg-navy text-accent-300" aria-hidden="true"><Bot className="h-[1.1em] w-[1.1em]" /></span>
              <div className="min-w-0 max-w-[88%]">
                <span className="flex flex-wrap items-center gap-[0.4em] text-[0.75em] font-semibold text-ink-muted">{name}<span className="rounded-full bg-navy px-[0.5em] py-[0.05em] text-[0.9em] font-bold text-white">{d.chatAi}</span></span>
                <p className="mt-[0.3em] rounded-[1em] rounded-tl-[0.3em] border border-line bg-canvas px-[0.9em] py-[0.6em] text-[0.92em] leading-snug text-ink"><span className="sr-only">{name} ({d.chatAi}): </span>{chat.a}</p>
              </div>
            </div>
            <p className="mt-[1em] flex items-center gap-[0.35em] border-t border-line pt-[0.8em] text-[0.78em] font-medium text-ink-muted"><UserCheck className="h-[1.1em] w-[1.1em] shrink-0 text-accent-700" aria-hidden="true" />{fill(d.waiting, { who })}</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-[13px] text-white/75">{d.sample}</figcaption>
    </figure>
  );
}

/* ── How it works: user → permissions → data and rules → AI → user confirms (code-built diagram) ───────────────── */
const diagramIcons: LucideIcon[] = [UserRound, KeyRound, Database, Bot, UserCheck];
function HowDiagram() {
  const g = useHub().diagram;
  const last = g.boxes.length - 1;
  return (
    <figure className="mt-12 rounded-3xl border border-line bg-white p-5 shadow-card sm:p-8 lg:mt-14" aria-label={g.label}>
      <ol className="grid gap-0 lg:grid-cols-5 lg:gap-8">
        {g.boxes.map((b, i) => {
          const I = diagramIcons[i];
          const ai = i === 3;
          const gate = i === last;
          return (
            <li key={b} className="relative flex min-w-0 flex-col">
              <span className={`${ai ? 'flex' : 'hidden lg:flex'} mb-2 h-auto items-end justify-center lg:h-9`}>
                {ai && <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-center text-[12.5px] font-semibold leading-tight text-amber-900 ring-1 ring-inset ring-amber-600/30"><EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />{g.maskTag}</span>}
              </span>
              <span className={`flex flex-1 items-center gap-3 rounded-2xl border p-4 lg:flex-col lg:justify-center lg:text-center ${gate ? 'border-brand-700 bg-brand-700 text-white' : ai ? 'border-brand-300 bg-brand-50 text-ink' : 'border-line bg-canvas text-ink'}`}>
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${gate ? 'bg-white text-brand-700' : ai ? 'bg-navy text-accent-300' : 'bg-brand-100 text-brand-700'}`}><I className="h-5 w-5" aria-hidden="true" /></span>
                <span className="text-[15.5px] font-semibold leading-snug">{b}</span>
              </span>
              {i < last && <>
                <span className="flex justify-center py-1.5 text-brand-700 lg:hidden" aria-hidden="true"><ArrowDown className="h-5 w-5" /></span>
                <span className="absolute -right-[1.6rem] bottom-0 z-10 hidden h-[calc(100%-2.75rem)] w-6 items-center justify-center text-brand-700 lg:flex" aria-hidden="true"><ArrowRight className="h-5 w-5" /></span>
              </>}
            </li>
          );
        })}
      </ol>
      {/* Return arrow from the last box back to box 3: a bracket under boxes 3–5 on wide screens, a line under the last box on phones. */}
      <div className="hidden lg:grid lg:grid-cols-5 lg:gap-8">
        <div className="relative col-span-3 col-start-3 mx-[calc((100%-4rem)/6)] h-10 rounded-b-2xl border-x-2 border-b-2 border-dashed border-brand-400">
          <ArrowDown className="absolute -left-[11px] -top-1.5 h-5 w-5 rotate-180 text-brand-600" aria-hidden="true" />
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 text-[14px] font-semibold text-brand-800">{g.returnLabel}</span>
        </div>
      </div>
      <p className="mt-3 flex items-center justify-center gap-2 text-center text-[14px] font-semibold text-brand-800 lg:hidden">
        <CornerDownLeft className="h-4 w-4 shrink-0" aria-hidden="true" />{g.returnLabel}
      </p>
      <p className="mt-5 flex items-center justify-center gap-2 rounded-2xl border border-dashed border-line bg-canvas px-4 py-3 text-center text-[14.5px] font-medium text-ink">
        <History className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />{g.logLine}
      </p>
      <figcaption className="mt-4 text-center text-[13px] text-ink-muted">{g.caption}</figcaption>
    </figure>
  );
}

const safetyIcons: LucideIcon[] = [KeyRound, PenLine, Ban, ShieldCheck, Link2, MessageCircleQuestion, EyeOff, ToggleRight, History, Bot];

/** Navy band: the things HROnline AI never does (hub) or one agent's limits (agent pages). */
function NeverBand({ id, eyebrow, title, lead, items, children }: { id: string; eyebrow: string; title: string; lead?: string; items: { title?: string; text: string }[]; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-28" aria-labelledby={id}>
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-site px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Eyebrow light>{eyebrow}</Eyebrow>
            <h2 id={id} className={`${bandTitle} text-white`}>{title}</h2>
            {lead && <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/80">{lead}</p>}
            {children}
          </div>
          <ul className={`grid gap-px self-start overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/10 ${items.length > 3 ? 'sm:grid-cols-2' : ''}`}>
            {items.map(x => (
              <li key={x.text} className="flex items-start gap-3 bg-navy/95 p-6">
                <Ban className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />
                <div>
                  {x.title && <h3 className="text-[16px] font-semibold text-white">{x.title}</h3>}
                  <p className={x.title ? 'mt-1.5 text-[15px] leading-relaxed text-white/75' : 'text-[16px] font-medium leading-relaxed text-white'}>{x.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Compact navy call-to-action placed mid-page, so a visitor convinced halfway does not have to scroll to the end. */
function InlineCta({ title, text, source }: { title: string; text: string; source: string }) {
  const { path } = useLocale();
  const h = useHub();
  return (
    <div className="relative mt-16 overflow-hidden rounded-3xl bg-navy p-7 text-white sm:p-10 lg:mt-20">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark [mask-image:linear-gradient(to_left,black,transparent_70%)]" aria-hidden="true" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-[clamp(1.4rem,1.1rem+1vw,1.85rem)] font-semibold leading-snug tracking-[-0.02em]">{title}</p>
          <p className="mt-3 text-[16px] leading-relaxed text-white/80">{text}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI&source=${source}`} variant="light" size="lg" event="click_demo" arrow>{h.ctaDemo}</LinkButton>
          <LinkButton to={path('consultation')} variant="white" size="lg" event="click_consultation">{h.ctaConsult}</LinkButton>
        </div>
      </div>
    </div>
  );
}

/* ── Proactive AI: a shared layer for all 20 agents (rules detect, AI explains and drafts, a person decides) ─────── */
const proStepIcons: LucideIcon[] = [ScanSearch, Layers, PenLine, UserCheck];
const proSampleIcons: LucideIcon[] = [Clock3, CalendarClock, AlertTriangle];

/** Code-built "Needs attention today" card in the app-screen style; the action buttons are visual only. */
function AttentionCard() {
  const p = useHub().proactive.sample;
  return (
    <figure className="min-w-0" aria-label={p.figLabel}>
      <div className="mx-auto max-w-[460px] overflow-hidden rounded-[1.4rem] bg-[#F3F6FC] text-ink shadow-[0_2rem_3.5rem_-1.8rem_rgba(3,14,32,.45)] ring-1 ring-line">
        <div className="relative overflow-hidden bg-[#2F6FE4] px-4 py-3.5 text-white">
          <span className="absolute -right-8 -top-4 h-16 w-32 rounded-full bg-white/10" aria-hidden="true" />
          <div className="relative flex flex-wrap items-center gap-x-3 gap-y-2">
            <BellRing className="h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="min-w-0 flex-1 text-[16px] font-semibold">{p.title}</p>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[12px] font-semibold text-amber-900 ring-1 ring-inset ring-amber-600/30">{p.label}</span>
          </div>
        </div>
        <ul className="space-y-2.5 p-3 sm:p-4">
          {p.rows.map((r, i) => {
            const I = proSampleIcons[i];
            return (
              <li key={r.text} className="rounded-2xl bg-white p-3.5 shadow-[0_0.3em_0.8em_rgba(11,37,69,.06)]">
                <div className="flex gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700"><I className="h-4 w-4" aria-hidden="true" /></span>
                  <p className="min-w-0 flex-1 pt-1 text-[14.5px] leading-snug text-ink">{r.text}</p>
                </div>
                <span className="ml-11 mt-2.5 inline-flex rounded-lg bg-brand-50 px-3 py-1.5 text-[13px] font-semibold text-brand-800 ring-1 ring-inset ring-brand-600/25">{r.action}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-[13px] text-ink-muted">{p.label}</figcaption>
    </figure>
  );
}

const TABLE_ROWS = 6;
function ProactiveBand() {
  const p = useHub().proactive;
  const last = p.steps.length - 1;
  const [allRows, setAllRows] = useState(false);
  const extra = p.rows.length > TABLE_ROWS;
  const hideRow = (i: number) => !allRows && i >= TABLE_ROWS;
  return (
    <Section tone="tint" labelledBy="h-proactive" size="lg" id="proactive" className="scroll-mt-[96px]">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="min-w-0">
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <h2 id="h-proactive" className={`${bandTitle} text-ink`}>{p.title}</h2>
          {soon && <p className="mt-4"><StatusBadge status="soon" /></p>}
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink-muted">{p.lead}</p>
          <p className="mt-3 max-w-xl text-[15px] font-medium leading-relaxed text-ink">{p.shared}</p>
          <ol className="mt-8 space-y-2.5" aria-label={p.stepsLabel}>
            {p.steps.map((st, i) => {
              const I = proStepIcons[i];
              const gate = i === last;
              return (
                <li key={st} className={`flex items-start gap-3.5 rounded-2xl border p-4 ${gate ? 'border-brand-700 bg-brand-700 text-white' : 'border-line bg-white text-ink'}`}>
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${gate ? 'bg-white text-brand-700' : 'bg-brand-100 text-brand-700'}`}><I className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                  <div className="min-w-0 flex-1 pt-1.5">
                    <p className="text-[15.5px] font-semibold leading-snug"><span className={`mr-1.5 tabular-nums ${gate ? 'text-white' : 'text-ink-muted'}`}>{i + 1}.</span>{st}{gate && ':'}</p>
                    {gate && (
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {p.choices.map(ch => <li key={ch} className="rounded-full bg-white px-3 py-1 text-[13.5px] font-semibold text-brand-800">{ch}</li>)}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 flex max-w-xl gap-2.5 text-[14.5px] leading-relaxed text-ink-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />{p.note}
          </p>
        </div>
        <div className="min-w-0 lg:pt-10"><AttentionCard /></div>
      </div>

      <h3 className="mt-16 text-[22px] font-semibold tracking-[-0.02em] text-ink">{p.tableTitle}</h3>
      {/* Wide screens: a three-column table. Phones: one card per row. */}
      <div id="alert-table" className="mt-6 hidden overflow-hidden rounded-3xl border border-line bg-white shadow-card md:block">
        <table className="w-full border-collapse text-left text-[15px] leading-relaxed">
          <thead className="bg-canvas text-[13px] font-semibold uppercase tracking-wider text-ink-muted">
            <tr>{p.cols.map(c => <th key={c} scope="col" className="px-5 py-3.5">{c}</th>)}</tr>
          </thead>
          <tbody>
            {p.rows.map(([who, what, sug], i) => (
              <tr key={who + what} hidden={hideRow(i)} className="border-t border-line align-top">
                <th scope="row" className="w-[19%] px-5 py-3.5 font-semibold text-ink">{who}</th>
                <td className="w-[40%] px-5 py-3.5 text-ink">{what}</td>
                <td className="px-5 py-3.5 text-ink-muted">{sug}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul id="alert-cards" className="mt-6 grid gap-3 md:hidden">
        {p.rows.map(([who, what, sug], i) => (
          <li key={who + what} hidden={hideRow(i)} className="min-w-0 rounded-2xl border border-line bg-white p-5 shadow-card">
            <p className="text-[16px] font-semibold text-ink"><span className="sr-only">{p.cols[0]}: </span>{who}</p>
            <dl className="mt-3 space-y-3 text-[15px] leading-relaxed">
              <div><dt className="text-[12.5px] font-semibold uppercase tracking-wider text-ink-muted">{p.cols[1]}</dt><dd className="mt-0.5 text-ink">{what}</dd></div>
              <div><dt className="text-[12.5px] font-semibold uppercase tracking-wider text-ink-muted">{p.cols[2]}</dt><dd className="mt-0.5 text-ink">{sug}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
      {extra && (
        <button type="button" aria-expanded={allRows} aria-controls="alert-table alert-cards" onClick={() => setAllRows(o => !o)}
          className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-1 text-[15px] font-semibold text-brand-700 hover:text-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
          {allRows ? p.tableLess : fill(p.tableMore, { n: String(p.rows.length) })}<ChevronDown className={`h-4 w-4 transition-transform motion-reduce:transition-none ${allRows ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      )}

      <div className="mt-10 rounded-3xl border border-brand-200 bg-white p-5 sm:p-6">
        <h3 className="flex items-center gap-2 text-[17px] font-semibold text-ink"><ShieldCheck className="h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />{p.limitsTitle}</h3>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {p.limits.map(t => <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed text-ink"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-700" aria-hidden="true" />{t}</li>)}
        </ul>
      </div>
    </Section>
  );
}

/** /agentic-ai – the 20 AI agents of HROnline. */
export function Agents({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const h = useHub();
  const all = useAllAgents();
  const [group, setGroup] = useState(-1);
  const num = (code: AgentCode) => all.findIndex(a => a.code === code) + 1;
  // Hero illustration: one proposal from three different agents.
  const pick: [AgentCode, number][] = [['att.timesheet', 0], ['pay.payroll', 2], ['req.approval', 0]];
  const heroScreen: AgentScreen = {
    ...h.heroScreen,
    rows: pick.map(([k, i]) => ({ ...c.agents.details[k].screen!.rows[i], who: agentCard(c, k).name })),
    actions: c.agents.details['req.approval'].screen!.actions,
  };
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)} kicker={<Kicker dark>{h.eyebrow}</Kicker>} title={h.title} lead={h.lead}
        aside={<AgentWindow crumb={h.heroScreen.title} screen={heroScreen} who={c.agents.details['req.approval'].who} label={h.heroScreen.title + ' – ' + h.detail.sample} dark />}>
        <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-white/80">{h.define}</p>
        <SoonLine />
        <ul className="mt-7 space-y-2.5">
          {h.heroPoints.map(p => <li key={p} className="flex gap-2.5 text-[15.5px] font-medium text-white/90"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{p}</li>)}
        </ul>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI`} variant="light" size="lg" event="click_demo" arrow>{h.ctaDemo}</LinkButton>
          <LinkButton to={path('consultation')} variant="white" size="lg" event="click_consultation">{h.ctaConsult}</LinkButton>
        </div>
        <p className="mt-6"><TextLink to={`${path('ai-agents')}#agents`} light>{h.ctaList}</TextLink></p>
      </ProductHero>

      <Section labelledBy="h-groups" size="lg" id="agents" className="scroll-mt-[96px]">
        <BandHead id="h-groups" eyebrow={h.groupsEyebrow} title={h.groupsTitle} lead={h.groupsLead} />
        <div role="group" aria-label={h.filterLabel} className="mt-10 flex flex-wrap gap-2 lg:mt-12">
          {[{ title: h.filterAll, count: all.length }, ...c.agents.groups.map(g => ({ title: g.title, count: g.agents.length }))].map((g, i) => {
            const on = group === i - 1;
            return (
              <button key={g.title} type="button" aria-pressed={on} onClick={() => setGroup(i - 1)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 text-[14.5px] font-semibold ring-1 ring-inset transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${on ? 'bg-navy text-white ring-navy' : 'bg-white text-ink ring-line hover:bg-tint'}`}>
                {g.title}<span className={`text-[12.5px] tabular-nums ${on ? 'text-white/75' : 'text-ink-muted'}`}>{g.count}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-10 space-y-14">
          {c.agents.groups.map((g, gi) => (
            <div key={g.title} hidden={group !== -1 && group !== gi}>
              <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-ink">{g.title}</h3>
              <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-ink-muted">{g.lead}</p>
              <ul className={`mt-6 grid gap-4 sm:grid-cols-2 ${groupGrid(g.agents.length)}`}>{g.agents.map(a => <AgentTile key={a.code} a={a} n={num(a.code)} />)}</ul>
            </div>
          ))}
        </div>
        <InlineCta title={h.midCta.title} text={h.midCta.text} source="agents-hub" />
      </Section>

      <ProactiveBand />

      {/* How it works: one diagram (the five steps are its boxes) and the rule that keeps numbers out of the AI. */}
      <Section labelledBy="h-flow" size="lg" id="how" className="scroll-mt-[96px]">
        <BandHead id="h-flow" eyebrow={h.flowEyebrow} title={h.flowTitle} lead={h.flowLead} />
        <HowDiagram />
        <p className="mx-auto mt-6 flex max-w-3xl gap-3 rounded-2xl border border-brand-200 bg-tint/60 p-5 text-[16px] font-medium leading-relaxed text-ink">
          <Info className="mt-1 h-5 w-5 shrink-0 text-brand-700" aria-hidden="true" />{h.flowNote}
        </p>
      </Section>

      <Section tone="tint" labelledBy="h-principles" size="lg" id="principles" className="scroll-mt-[96px]">
        <BandHead id="h-principles" eyebrow={h.safetyEyebrow} title={h.safetyTitle} lead={h.safetyLead} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2 lg:mt-14">
          {h.safety.map((t, i) => {
            const I = safetyIcons[i];
            return (
              <li key={t} className="flex items-start gap-4 bg-white p-5 sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700"><I className="h-5 w-5" aria-hidden="true" /></span>
                <p className="pt-2 text-[15.5px] leading-relaxed text-ink">{t}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <NeverBand id="h-never" eyebrow={h.neverEyebrow} title={h.neverTitle} lead={h.neverLead} items={h.never}>
        <p className="mt-8 flex max-w-lg gap-3 rounded-2xl bg-white/[0.06] p-5 text-[15.5px] leading-relaxed text-white/85 ring-1 ring-inset ring-white/15"><Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-300" aria-hidden="true" />{h.rulesNote}</p>
      </NeverBand>

      <Section labelledBy="h-faq" size="lg">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div><Eyebrow>FAQ</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{h.detail.faqTitle}</h2></div>
          <FaqList faq={h.faq} />
        </div>
      </Section>
      <CtaBand title={h.ctaTitle} text={h.ctaText} />
    </>
  );
}

/** /agentic-ai/<agent> */
export function AgentDetail({ page }: { page: PageDef }) {
  const { c, locale, path } = useLocale();
  const h = useHub();
  const u = h.detail;
  const all = useAllAgents();
  const code = page.param as AgentCode;
  const a = agentCard(c, code);
  const d = c.agents.details[code];
  const I = agentIcons[a.icon];
  const group = c.agents.groups.find(g => g.agents.some(x => x.code === code))!;
  const name = a.name;
  // An agent URL published before the v3 slugs renders its closest current agent; move the visitor to that URL.
  const navigate = useNavigate();
  const target = path(`agent:${code}`);
  useEffect(() => { if (page.id.startsWith('agent-legacy:')) navigate(target, { replace: true }); }, [page.id, target, navigate]);
  const related = (d.related ?? group.agents.filter(x => x.code !== code).map(x => x.code)).slice(0, 3);
  const cols: { title: string; Icon: LucideIcon; items: string[]; gate?: boolean; lead?: string }[] = [
    { title: u.reads, Icon: Database, items: d.reads },
    { title: u.proposes, Icon: FileCheck2, items: [...d.proposes, ...d.checks].slice(0, 5) },
    { title: u.decides, Icon: UserCheck, items: d.result, gate: true, lead: d.who },
  ];
  return (
    <>
      <ProductHero dark trail={trailFor(page, locale)}
        kicker={<Kicker dark icon={<I className="h-3.5 w-3.5" aria-hidden="true" />}>AI Agent<span className="mx-1.5 text-white/40" aria-hidden="true">/</span>{group.title}</Kicker>}
        title={fill(u.h1, { name })} lead={d.summary}
        aside={d.chat ? <ChatWindow name={name} chat={d.chat} who={d.who} /> : undefined}>
        <SoonLine />
        {a.status && a.status !== 'live' && <p className="mt-6 flex flex-wrap items-center gap-2 text-[15px] text-white/85"><StatusBadge status={a.status} />{a.statusNote}</p>}
        <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/15 text-[15px] ring-1 ring-white/15 sm:grid-cols-2">
          <div className="bg-navy p-4"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{u.module}</dt><dd className="mt-1"><Link to={path(`solution:${a.module}`)} className="font-semibold text-accent-300 underline-offset-4 hover:underline">{c.solutions[a.module].name}</Link></dd></div>
          <div className="bg-navy p-4"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{u.trigger}</dt><dd className="mt-1 text-white">{a.trigger}</dd></div>
          <div className="bg-navy p-4 sm:col-span-2"><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/75">{u.decides}</dt><dd className="mt-1 flex gap-2 text-white"><UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" aria-hidden="true" />{d.who}</dd></div>
        </dl>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <LinkButton to={`${path('demo')}?module=AI`} variant="light" size="lg" event="click_demo" arrow>{h.ctaDemo}</LinkButton>
          <LinkButton to={path('consultation')} variant="white" size="lg" event="click_consultation">{h.ctaConsult}</LinkButton>
        </div>
      </ProductHero>

      {d.pain && (
        <Section labelledBy="h-pain" size="lg">
          <BandHead id="h-pain" eyebrow={u.painEyebrow} title={d.pain.title} lead={d.pain.lead} />
          <NumberedList items={d.pain.points} />
        </Section>
      )}

      <Section tone="tint" labelledBy="h-band" size="lg">
        <BandHead id="h-band" eyebrow={u.bandEyebrow} title={u.bandTitle} lead={a.short} />
        <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {cols.map(({ title, Icon, items, gate, lead }, i) => (
            <li key={title} className={`relative flex flex-col rounded-3xl border p-6 sm:p-7 ${gate ? 'border-brand-700 bg-brand-700 text-white' : 'border-line bg-white'}`}>
              <span className="flex items-center gap-3">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${gate ? 'bg-white text-brand-700' : 'bg-brand-100 text-brand-700'}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className={`text-[19px] font-semibold tracking-[-0.015em] ${gate ? 'text-white' : 'text-ink'}`}>{title}</h3>
              </span>
              {lead && <p className="mt-5 text-[18px] font-semibold leading-snug text-white">{lead}</p>}
              <ul className="mt-4 space-y-2.5">
                {items.map(x => <li key={x} className={`flex gap-2.5 text-[15px] leading-[1.55] ${gate ? 'text-white/90' : 'text-ink'}`}><CheckCircle2 className={`mt-1 h-4 w-4 shrink-0 ${gate ? 'text-accent-200' : 'text-accent-700'}`} aria-hidden="true" /><span>{x}</span></li>)}
              </ul>
              {i < cols.length - 1 && <span className="absolute -right-[19px] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-brand-700 lg:flex" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>}
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="h-example" size="lg">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div className="min-w-0">
            <Eyebrow>{u.scenarioEyebrow}</Eyebrow>
            <h2 id="h-example" className={`${bandTitle} text-ink`}>{fill(u.scenarioTitle, { name })}</h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-muted">{u.scenarioNote}</p>
            <ol className="mt-8">
              {d.example.map((s, i) => (
                <li key={s} className="relative flex gap-5 pb-6 last:pb-0">
                  {i < d.example.length - 1 && <span className="absolute left-[19px] top-11 h-[calc(100%-40px)] w-0.5 rounded-full bg-brand-200" aria-hidden="true" />}
                  <span className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[15px] font-bold ${i === d.example.length - 1 ? 'bg-brand-700 text-white' : 'bg-white text-brand-700 ring-2 ring-brand-200'}`} aria-hidden="true">{i + 1}</span>
                  <p className="min-w-0 flex-1 rounded-2xl border border-line bg-white px-5 py-4 text-[15.5px] leading-[1.6] text-ink">{s}</p>
                </li>
              ))}
            </ol>
          </div>
          {d.screen && <div className="min-w-0 lg:sticky lg:top-[120px] lg:self-start"><AgentWindow crumb={name} screen={d.screen} who={d.who} label={fill(u.screenLabel, { name })} /></div>}
        </div>
        <InlineCta title={fill(u.midTitle, { name })} text={u.midText} source={`agent-${code}`} />
      </Section>

      {d.guards?.length ? (
        <NeverBand id="h-guards" eyebrow={u.guardsEyebrow} title={fill(u.guardsTitle, { name })} items={d.guards.map(text => ({ text }))}>
          <p className="mt-8"><TextLink to={`${path('ai-agents')}#principles`} light>{u.guardsLink}</TextLink></p>
        </NeverBand>
      ) : null}

      {d.modules?.length ? (
        <Section tone="tint" labelledBy="h-modules" size="lg">
          <BandHead id="h-modules" eyebrow={u.modulesEyebrow} title={u.modulesTitle} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{d.modules.map(k => <li key={k} className="min-w-0"><ModuleCard k={k} /></li>)}</ul>
        </Section>
      ) : null}

      <Section labelledBy="h-related" size="lg">
        <BandHead id="h-related" eyebrow={u.relatedEyebrow} title={u.relatedTitle} aside={<p className="mt-1"><TextLink to={path('ai-agents')}>{u.allAgents}</TextLink></p>} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map(k => <AgentTile key={k} a={agentCard(c, k)} n={all.findIndex(x => x.code === k) + 1} level="h3" />)}</ul>
      </Section>

      {d.faq?.length ? (
        <Section tone="tint" labelledBy="h-faq" size="lg">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div><Eyebrow>FAQ</Eyebrow><h2 id="h-faq" className={`${bandTitle} text-ink`}>{u.faqTitle}</h2></div>
            <FaqList faq={d.faq} />
          </div>
        </Section>
      ) : null}
      <CtaBand title={fill(u.ctaTitle, { name })} text={h.ctaText} />
    </>
  );
}
