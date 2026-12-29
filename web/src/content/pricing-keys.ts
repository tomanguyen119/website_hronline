// Plan keys and types, kept out of the per-language content chunks so pages can import them cheaply.
// No prices are published anywhere: every plan is "contact for a quote".

/** Deployment option. 'cloud' = On Cloud (HROnline runs the infrastructure), 'onprem' = On Premise (installed on the customer's servers). */
export type DeploymentModel = 'cloud' | 'onprem';
export const deploymentModels: DeploymentModel[] = ['cloud', 'onprem'];
export type CloudPlanKey = 'starter' | 'standard' | 'professional' | 'enterprise';
export type OnPremPlanKey = 'standard' | 'professional' | 'enterprise' | 'custom';
export const cloudPlanKeys: CloudPlanKey[] = ['starter', 'standard', 'professional', 'enterprise'];
export const onpremPlanKeys: OnPremPlanKey[] = ['standard', 'professional', 'enterprise', 'custom'];
export const planKeysOf = (m: DeploymentModel): string[] => (m === 'cloud' ? cloudPlanKeys : onpremPlanKeys);

/** Value sent to the lead API (LeadRules.Packages): CLOUD_STARTER … ONPREM_CUSTOM. */
export const packageValue = (model: DeploymentModel, key: string) => `${model === 'cloud' ? 'CLOUD' : 'ONPREM'}_${key.toUpperCase()}`;
export const packageValues = [...cloudPlanKeys.map(k => packageValue('cloud', k)), ...onpremPlanKeys.map(k => packageValue('onprem', k)), 'UNSURE'];
/** Codes used before the On Cloud / On Premise split (old links, saved bookmarks): still accepted, mapped to the Cloud plans. */
export const legacyPackages: Record<string, string> = {
  STARTER: 'CLOUD_STARTER', BUSINESS: 'CLOUD_STANDARD', PROFESSIONAL: 'CLOUD_PROFESSIONAL', ENTERPRISE: 'CLOUD_ENTERPRISE',
};
/** Normalises a ?package= value: current code, legacy code (mapped) or undefined. */
export const normalisePackage = (v: string | null | undefined): string | undefined => {
  const p = (v || '').trim().toUpperCase();
  if ((packageValues as string[]).includes(p)) return p;
  return legacyPackages[p];
};
/** Deployment value of the lead API (LeadRules.Deployments) for a package code. */
export const deploymentOfPackage = (pkg: string): 'SAAS' | 'ONPREM' | undefined =>
  pkg.startsWith('ONPREM') ? 'ONPREM' : pkg.startsWith('CLOUD') ? 'SAAS' : undefined;

/** live = in the product · service = delivered by the HROnline team (implementation, training…) · setup = needs a contract, device or account on the customer's side. */
export type ScopeNote = 'live' | 'service' | 'setup';
export interface PlanItem { text: string; note?: ScopeNote }
export interface PlanContent {
  name: string; tagline: string; audience: string;
  /** Guide headcount range – shown as a guide, never a limit. */
  headcount: string;
  includesPrev?: string; items: PlanItem[]; cta: string; recommended?: boolean;
}
/** A comparison cell: included, not included, or delivered as a service. */
export type Cell = boolean | 'service';
/** A group of rows in a plan comparison table (e.g. "People and time"). */
export interface CompareGroup { group: string; rows: { label: string; plans: Cell[] }[] }
