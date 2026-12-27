export type EpistemicStatus = 'fact' | 'assumption' | 'proposal';
export type PhaseHorizon = 'foundation' | 'mvp' | 'growth' | 'longterm';

export interface BlueprintChapterMeta {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  horizon: PhaseHorizon;
  summary: string;
}

export interface StakeholderRole {
  id: string;
  titleAr: string;
  titleEn: string;
  positioning: string;
  coreNote: string;
  capabilities: {
    text: string;
    horizon: PhaseHorizon;
    status: EpistemicStatus;
  }[];
  tiers?: {
    name: string;
    includes: string[];
  }[];
}

export interface PlatformModule {
  id: string;
  code: string;
  titleAr: string;
  titleEn: string;
  group: string;
  purpose: string;
  keyBoundary: string;
  horizon: PhaseHorizon;
  precondition: string;
}

export interface RevenueStream {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  payer: string;
  valueDelivered: string;
  collectionTiming: string;
  modelType: 'recurring' | 'transactional' | 'hybrid';
  modelTypeLabel: string;
  costsAndRisks: string;
  licensingAndLegal: string;
  horizon: PhaseHorizon;
  epistemic: EpistemicStatus;
}

export interface UserJourney {
  id: number;
  titleAr: string;
  actor: string;
  secondaryParties: string[];
  steps: string[];
  requiredData: string[];
  potentialRevenue: string;
  legalOrOperationalNote: string;
  horizon: PhaseHorizon;
}

export interface GovernmentEntity {
  id: string;
  nameAr: string;
  nameEn: string;
  jurisdiction: string;
  availablePublicly: string;
  needsAgreement: string;
  status: 'public-info' | 'agreement-required' | 'legislative-evolving';
  statusLabel: string;
}

export interface CompetitorEntry {
  id: string;
  name: string;
  category:
    | 'portals'
    | 'hybrid'
    | 'developer-saas'
    | 'crm'
    | 'management-fractional'
    | 'marketing-agencies'
    | 'gov-digital';
  categoryLabel: string;
  audience: string;
  services: string;
  revenueModel: string;
  strengths: string;
  weaknesses: string;
  missingGap: string;
  opportunity: string;
}

export interface RiskItem {
  id: string;
  number: string;
  category: string;
  title: string;
  likelihood: 'مرتفعة' | 'متوسطة' | 'منخفضة';
  impact: 'حرج' | 'مرتفع' | 'متوسط';
  description: string;
  mitigation: string;
  owner: string;
}

export interface RoadmapStage {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  horizon: PhaseHorizon;
  objective: string;
  deliverables: string[];
  decisionGate: string;
  noGoCondition: string;
}

export interface OpenDecision {
  id: string;
  domain: string;
  question: string;
  whyItMatters: string;
  options: string[];
  priority: 'عاجل' | 'متوسط' | 'مؤجل';
}

export interface SourceReference {
  id: number;
  title: string;
  publisher: string;
  date: string;
  type: 'رسمي / تشريعي' | 'سوقي / بحثي' | 'منصة / شركة';
  url?: string;
  note: string;
}
