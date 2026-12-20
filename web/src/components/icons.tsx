import type { LucideIcon } from 'lucide-react';
import {
  Award, BarChart3, Bot, CalendarCheck2, CalendarDays, Clock, FileSignature, FileText, FolderOpen, GitBranch, GraduationCap, Landmark,
  ListChecks, MessagesSquare, NotebookPen, Package, Smartphone, Target, UserSearch, Users, UsersRound, Wallet, Wand2,
} from 'lucide-react';
import type { SolutionKey } from '../i18n/routes';

/** One line icon per module (menus, cards, module pages). */
export const solutionIcons: Record<SolutionKey, LucideIcon> = {
  'core-hr': Users, attendance: Clock, shifts: CalendarCheck2, requests: FileText, payroll: Wallet, 'insurance-tax': Landmark,
  recruitment: UserSearch, training: GraduationCap, performance: Target, rewards: Award, workflow: GitBranch, documents: FolderOpen,
  esign: FileSignature, assets: Package, tasks: ListChecks, 'work-reports': NotebookPen, teams: UsersRound, comms: MessagesSquare,
  calendar: CalendarDays, analytics: BarChart3, nocode: Wand2, mobile: Smartphone, ai: Bot,
};

export function SolutionIcon({ k, className = 'h-6 w-6' }: { k: SolutionKey; className?: string }) {
  const I = solutionIcons[k];
  return <I className={className} strokeWidth={1.75} aria-hidden="true" />;
}
