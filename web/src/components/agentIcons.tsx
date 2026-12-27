import type { LucideIcon } from 'lucide-react';
import {
  ArrowLeftRight, Award, BarChart3, BookOpenCheck, BrainCircuit, CalendarClock, CalendarMinus, ClipboardCheck, ClipboardList, Crosshair,
  FilePen, FileSignature, Gauge, IdCard, Library, Megaphone, MessagesSquare, Receipt, ReceiptText, Settings2, ShieldAlert, ShieldCheck,
  TimerReset, UserPlus, Wallet,
} from 'lucide-react';
import type { AgentIcon } from '../content/types';

/** One line icon per AI agent (menu, agent pages). Lives outside pages/Agents.tsx so the header does not pull that page in. */
export const agentIcons: Record<AgentIcon, LucideIcon> = {
  director: BrainCircuit, profile: IdCard, contract: FileSignature, clock: TimerReset, leave: CalendarMinus, payroll: Wallet,
  insurance: ShieldCheck, tax: ReceiptText, recruit: UserPlus, training: BookOpenCheck, kpi: Gauge, okr: Crosshair, task: ClipboardList,
  knowledge: Library, payslip: Receipt, shift: CalendarClock, chat: MessagesSquare, request: FilePen, approval: ClipboardCheck,
  lifecycle: ArrowLeftRight, talent: Award, news: Megaphone, report: BarChart3, setup: Settings2, security: ShieldAlert,
};
