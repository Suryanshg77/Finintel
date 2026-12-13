export interface LineItemMap {
  revenue: string;
  grossRevenue?: string;
  ebitda: string;
  consolidatedProfit?: string;
  ownerProfit: string;
  receivables: string;
  inventory: string;
}

export interface AnnualMetric {
  year: number;
  grossRevenue?: number;
  revenue: number;
  cogs: number;
  grossProfit: number;
  operatingIncome: number;
  consolidatedNetProfit?: number;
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

export type FindingCategory =
  | "NUMERICAL_INCONSISTENCY"
  | "NARRATIVE_DIVERGENCE"
  | "FINANCIAL_ANOMALY"
  | "VERIFIED_CLAIM"
  | "RISK_FACTOR";

export interface VerifiedFinding {
  id: string;
  category: FindingCategory;
  evidenceType: "VERIFIED_FACT" | "ANALYTICAL_INTERPRETATION";
  severity: "HIGH" | "MEDIUM" | "LOW";
  title: string;
  summary: string;
  calculatedProof: string;
  formulaUsed: string;
  citation: {
    document: string;
    page: string;
    table?: string;
    lineItem?: string;
    verbatimQuote?: string;
    excerptRows?: { label: string; value: string; highlight?: boolean }[];
  };
  confidenceDimensions: {
    sourceGrounding: "AUDITED_TABLE_ROW" | "XBRL_SCHEMA_TAG" | "QUALITATIVE_DISCLOSURE";
    arithmeticProof: "DETERMINISTIC_MATCH" | "NON_QUANTIFIED";
    basisAlignment: "CONSOLIDATED_EXACT" | "SEGMENT_VS_CONSOLIDATED";
  };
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
  basis: "Consolidated" | "Standalone";
  verificationTier: "AUDITED_ANNUAL_REPORT" | "LIVE_SEC_XBRL" | "LIVE_EXCHANGE_FEED";
  currency: string;
  unitLabel: string;
  lineItems: LineItemMap;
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