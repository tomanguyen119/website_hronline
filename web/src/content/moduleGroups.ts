import type { SolutionKey } from '../i18n/routes';

/** How the 23 modules are grouped in menus, the features hub and the home "ecosystem" map. Labels: ui.groups. */
export type ModuleGroupId = 'core' | 'time' | 'talent' | 'work' | 'data';
export const moduleGroups: { id: ModuleGroupId; keys: SolutionKey[] }[] = [
  { id: 'core', keys: ['core-hr', 'documents', 'esign', 'assets'] },
  { id: 'time', keys: ['attendance', 'shifts', 'requests', 'payroll', 'insurance-tax'] },
  { id: 'talent', keys: ['recruitment', 'training', 'performance', 'rewards'] },
  { id: 'work', keys: ['workflow', 'tasks', 'work-reports', 'teams', 'comms', 'calendar'] },
  { id: 'data', keys: ['analytics', 'nocode', 'mobile', 'ai'] },
];
export const groupOf = (k: SolutionKey): ModuleGroupId => moduleGroups.find(g => g.keys.includes(k))!.id;
