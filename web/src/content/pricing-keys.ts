// Plan keys and types, kept out of the per-language content chunks so pages can import them cheaply.
// No prices are published anywhere: every plan is "contact for a quote".
export type DeploymentModel = 'saas' | 'onprem';
export type SaasPlanKey = 'starter' | 'business' | 'professional' | 'enterprise';
export type OnPremPlanKey = 'standard' | 'professional' | 'enterprise' | 'custom';
export const saasPlanKeys: SaasPlanKey[] = ['starter', 'business', 'professional', 'enterprise'];
export const onpremPlanKeys: OnPremPlanKey[] = ['standard', 'professional', 'enterprise', 'custom'];
/** Value sent to the lead API (LeadRules.Packages). */
export const packageValue = (model: DeploymentModel, key: string) => (model === 'saas' ? key.toUpperCase() : `ONPREM_${key.toUpperCase()}`);
export const packageValues = [...saasPlanKeys.map(k => packageValue('saas', k)), ...onpremPlanKeys.map(k => packageValue('onprem', k)), 'UNSURE'];

/** live = in the product · service = delivered by the HROnline team (implementation, training…) · roadmap = planned. */
export type ScopeNote = 'live' | 'service' | 'roadmap';
export interface PlanItem { text: string; note?: ScopeNote }
export interface PlanContent { name: string; tagline: string; audience: string; includesPrev?: string; items: PlanItem[]; cta: string; recommended?: boolean }
