export type SkillCategory = 
  | 'coreCS'
  | 'languages'
  | 'web'
  | 'data'
  | 'cloudDevOps'
  | 'testing';

export interface ExtractedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloudDevOps: string[];
  testing: string[];
}

export interface RoundChecklist {
  round: number;
  title: string;
  items: string[];
}

export interface DayPlan {
  day: number;
  title: string;
  tasks: string[];
}

export type SkillConfidence = 'know' | 'practice';

export interface SkillConfidenceMap {
  [skill: string]: SkillConfidence;
}

export type CompanySize = 'startup' | 'mid' | 'enterprise';

export interface CompanyIntel {
  name: string;
  industry: string;
  size: CompanySize;
  sizeLabel: string;
  hiringFocus: string;
}

export interface RoundMapping {
  round: number;
  title: string;
  description: string;
  whyItMatters: string;
  focusAreas: string[];
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: ExtractedSkills;
  checklist: RoundChecklist[];
  plan: DayPlan[];
  questions: string[];
  readinessScore: number;
  skillConfidenceMap?: SkillConfidenceMap;
  adjustedScore?: number;
  companyIntel?: CompanyIntel;
  roundMapping?: RoundMapping[];
}

export interface HistoryEntry extends AnalysisResult {}
