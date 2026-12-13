export interface AnnualMetric {
  year: number;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingIncome: number;
  netIncome: number;
  ebitda: number;
  totalAssets: number;
  totalDebt: number;
  shareholdersEquity: number;
  operatingCashFlow: number;
  receivables: number;
  inventory: number;
  sourceDoc: string;
  pageRef: string;
  tableRef: string;
}

export interface CommentaryClaim {
  id: string;
  section: string;
  quote: string;
  claimedDirection: "positive" | "negative" | "neutral";
  metricKey: keyof AnnualMetric | "grossMargin" | "dso";
  sourceDoc: string;
  pageRef: string;
}

export interface VerifiedFinding {
  id: string;
  category: "CONTRADICTION" | "ANOMALY" | "VERIFIED_CLAIM" | "RISK_FACTOR";
  severity: "HIGH" | "MEDIUM" | "LOW";
  title: string;
  summary: string;
  calculatedProof: string;
  formulaUsed: string;
  citation: {
    document: string;
    page: string;
    table?: string;
    verbatimQuote?: string;
  };
  confidenceScore: number;
  uncertaintyNote?: string;
}

export interface KnowledgeNode {
  id: string;
  label: string;
  type: "ENTITY" | "METRIC" | "RISK" | "FILING";
}

export interface KnowledgeEdge {
  source: string;
  target: string;
  relation: string;
}

export interface CompanyDossier {
  ticker: string;
  name: string;
  sector: string;
  cik: string;
  currency: string;
  unitLabel: string;
  financials: AnnualMetric[];
  commentary: CommentaryClaim[];
  riskFactors: { title: string; detail: string; doc: string; page: string }[];
  entities: { nodes: KnowledgeNode[]; edges: KnowledgeEdge[] };
}

export interface EvalMetric {
  metric: string;
  measure: string;
  score: string;
  method: string;
}

export interface AnalysisResponse {
  dossier: CompanyDossier;
  ratios: {
    year: number;
    grossMargin: number;
    operatingMargin: number;
    netMargin: number;
    roe: number;
    debtToEquity: number;
    dso: number;
    revenueYoY: number | null;
  }[];
  findings: VerifiedFinding[];
  benchmarks: EvalMetric[];
  pipelineTelemetry: {
    extractionLatencyMs: number;
    verificationPassRate: number;
    unsupportedClaimsBlocked: number;
    dataCompleteness: number;
  };
}