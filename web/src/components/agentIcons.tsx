import type { LucideIcon } from 'lucide-react';
import {
  BookOpenCheck, BrainCircuit, CalendarMinus, ClipboardList, Crosshair, FileSignature, Gauge, IdCard, Library,
  ReceiptText, ShieldCheck, TimerReset, UserPlus, Wallet,
} from 'lucide-react';
import type { AgentIcon } from '../content/types';

/** One line icon per AI agent (menu, agent pages). Lives outside pages/Agents.tsx so the header does not pull that page in. */
export const agentIcons: Record<AgentIcon, LucideIcon> = {
  director: BrainCircuit, profile: IdCard, contract: FileSignature, clock: TimerReset, leave: CalendarMinus, payroll: Wallet,
  insurance: ShieldCheck, tax: ReceiptText, recruit: UserPlus, training: BookOpenCheck, kpi: Gauge, okr: Crosshair, task: ClipboardList,
  knowledge: Library,
};
