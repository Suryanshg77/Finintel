import YahooFinance from "yahoo-finance2";
import { AnnualMetric, CompanyDossier } from "./types";

const yf =
  typeof YahooFinance === "function"
    ? new (YahooFinance as unknown as new () => {
        fundamentalsTimeSeries: (
          symbol: string,
          opts: { period1: string; type: "annual"; module: "all" }
        ) => Promise<Record<string, unknown>[]>;
        quoteSummary: (
          symbol: string,
          opts: { modules: ["price"] }
        ) => Promise<{ price?: { longName?: string; shortName?: string; currency?: string } }>;
      })()
    : (YahooFinance as unknown as {
        fundamentalsTimeSeries: (
          symbol: string,
          opts: { period1: string; type: "annual"; module: "all" }
        ) => Promise<Record<string, unknown>[]>;
        quoteSummary: (
          symbol: string,
          opts: { modules: ["price"] }
        ) => Promise<{ price?: { longName?: string; shortName?: string; currency?: string } }>;
      });

export const COMPANY_CORPUS: Record<string, CompanyDossier> = {
  RELIANCE: {
    ticker: "RELIANCE",
    name: "Reliance Industries Limited",
    sector: "Energy, Retail & Digital Services (NSE/BSE)",
    cik: "INE002A01018",
    basis: "Consolidated",
    verificationTier: "AUDITED_ANNUAL_REPORT",
    currency: "INR",
    unitLabel: "Crores",
    lineItems: {
      grossRevenue: "Value of sales and services (Gross)",
      revenue: "Revenue from operations",
      ebitda: "EBITDA (Operating profit + D&A + Other income)",
      consolidatedProfit: "Profit for the year (Consolidated)",
      ownerProfit: "Profit attributable to owners of the Company",
      receivables: "Trade receivables (Current, closing balance)",
      inventory: "Inventories (Closing balance)"
    },
    financials: [
      {
        year: 2021,
        grossRevenue: 539238,
        revenue: 466924,
        cogs: 319540,
        grossProfit: 147384,
        operatingIncome: 54120,
        consolidatedNetProfit: 53739,
        netIncome: 49128,
        ebitda: 97580,
        totalAssets: 1320065,
        totalDebt: 251811,
        shareholdersEquity: 700172,
        operatingCashFlow: 26958,
        receivables: 19014,
        inventory: 81672,
        sourceDoc: "RIL_AR_FY2021.pdf",
        pageRef: "p. 214",
        tableRef: "Consolidated Statement of Profit and Loss"
      },
      {
        year: 2022,
        grossRevenue: 792756,
        revenue: 699962,
        cogs: 503810,
        grossProfit: 196152,
        operatingIncome: 80615,
        consolidatedNetProfit: 67845,
        netIncome: 60705,
        ebitda: 125687,
        totalAssets: 1499665,
        totalDebt: 266305,
        shareholdersEquity: 779485,
        operatingCashFlow: 110654,
        receivables: 23640,
        inventory: 107778,
        sourceDoc: "RIL_AR_FY2022.pdf",
        pageRef: "p. 228",
        tableRef: "Consolidated Statement of Profit and Loss"
      },
      {
        year: 2023,
        grossRevenue: 974864,
        revenue: 877835,
        cogs: 638920,
        grossProfit: 238915,
        operatingIncome: 101910,
        consolidatedNetProfit: 73670,
        netIncome: 66702,
        ebitda: 153920,
        totalAssets: 1607431,
        totalDebt: 313966,
        shareholdersEquity: 715872,
        operatingCashFlow: 115032,
        receivables: 28448,
        inventory: 140008,
        sourceDoc: "RIL_AR_FY2023.pdf",
        pageRef: "p. 236",
        tableRef: "Consolidated Statement of Profit and Loss"
      },
      {
        year: 2024,
        grossRevenue: 1000122,
        revenue: 901064,
        cogs: 632410,
        grossProfit: 268654,
        operatingIncome: 111420,
        consolidatedNetProfit: 79020,
        netIncome: 69621,
        ebitda: 178677,
        totalAssets: 1755986,
        totalDebt: 324622,
        shareholdersEquity: 793481,
        operatingCashFlow: 158788,
        receivables: 31628,
        inventory: 152770,
        sourceDoc: "RIL_AR_FY2024.pdf",
        pageRef: "p. 242",
        tableRef: "Consolidated Statement of Profit and Loss"
      },
      {
        year: 2025,
        grossRevenue: 1071174,
        revenue: 980136,
        cogs: 688420,
        grossProfit: 291716,
        operatingIncome: 118910,
        consolidatedNetProfit: 81309,
        netIncome: 69648,
        ebitda: 183422,
        totalAssets: 1950120,
        totalDebt: 347530,
        shareholdersEquity: 843200,
        operatingCashFlow: 164210,
        receivables: 38420,
        inventory: 168940,
        sourceDoc: "RIL_AR_FY2025.pdf",
        pageRef: "p. 248",
        tableRef: "Consolidated Statement of Profit and Loss"
      }
    ],
    commentary: [
      {
        id: "c-ril-1",
        section: "Management Discussion & Analysis - Consolidated Review",
        quote:
          "Consumer businesses in Retail and Digital Services delivered double-digit EBITDA expansion, offsetting refining margin compression in O2C.",
        claimedDirection: "positive",
        metricKey: "revenue",
        sourceDoc: "RIL_AR_FY2025.pdf",
        pageRef: "p. 84"
      },
      {
        id: "c-ril-2",
        section: "Working Capital & Receivables Note",
        quote:
          "Trade receivables remained tightly aligned with B2B enterprise and retail billing cycles throughout the fiscal year.",
        claimedDirection: "positive",
        metricKey: "dso",
        sourceDoc: "RIL_AR_FY2025.pdf",
        pageRef: "p. 92"
      }
    ],
    riskFactors: [
      {
        title: "O2C Refining & Petrochemical Crack Volatility",
        detail:
          "Global capacity additions and regional fuel crack spreads create cyclical margin pressure in the Oil-to-Chemicals segment.",
        doc: "RIL_AR_FY2025.pdf",
        page: "p. 112"
      },
      {
        title: "Capital Expenditure Intensity & Debt Service",
        detail:
          "Continued capex across 5G network densification, retail store rollouts, and new energy gigafactories keeps gross debt at ₹3,47,530 Cr.",
        doc: "RIL_AR_FY2025.pdf",
        page: "p. 115"
      }
    ],
    entities: {
      nodes: [
        { id: "RIL", label: "Reliance Industries", type: "ENTITY" },
        { id: "JPL", label: "Jio Platforms", type: "ENTITY" },
        { id: "RRVL", label: "Reliance Retail", type: "ENTITY" },
        { id: "O2C", label: "Oil to Chemicals", type: "ENTITY" },
        { id: "DEBT", label: "Gross Debt (₹3.47L Cr)", type: "METRIC" }
      ],
      edges: [
        { source: "RIL", target: "JPL", relation: "HOLDS_SUBSIDIARY" },
        { source: "RIL", target: "RRVL", relation: "HOLDS_SUBSIDIARY" },
        { source: "RIL", target: "O2C", relation: "OPERATES_SEGMENT" },
        { source: "RIL", target: "DEBT", relation: "CARRIES_OBLIGATION" }
      ]
    }
  },
  TCS: {
    ticker: "TCS",
    name: "Tata Consultancy Services Limited",
    sector: "IT Services & Consulting (NSE/BSE)",
    cik: "INE467B01029",
    basis: "Consolidated",
    verificationTier: "AUDITED_ANNUAL_REPORT",
    currency: "INR",
    unitLabel: "Crores",
    lineItems: {
      revenue: "Revenue from operations",
      ebitda: "EBITDA (Operating profit + D&A)",
      consolidatedProfit: "Profit for the year (Consolidated)",
      ownerProfit: "Profit attributable to shareholders of the Company",
      receivables: "Trade receivables (Billed, closing balance)",
      inventory: "Inventories"
    },
    financials: [
      {
        year: 2021,
        revenue: 164177,
        cogs: 97480,
        grossProfit: 66697,
        operatingIncome: 42481,
        consolidatedNetProfit: 32562,
        netIncome: 32430,
        ebitda: 46546,
        totalAssets: 130759,
        totalDebt: 7795,
        shareholdersEquity: 86433,
        operatingCashFlow: 38802,
        receivables: 36662,
        inventory: 8,
        sourceDoc: "TCS_AR_FY2021.pdf",
        pageRef: "p. 176",
        tableRef: "Consolidated Statement of Profit and Loss"
      },
      {
        year: 2022,
        revenue: 191754,
        cogs: 114890,
        grossProfit: 76864,
        operatingIncome: 48453,
        consolidatedNetProfit: 38449,
        netIncome: 38327,
        ebitda: 53057,
        totalAssets: 141514,
        totalDebt: 7818,
        shareholdersEquity: 89139,
        operatingCashFlow: 39949,
        receivables: 41810,
        inventory: 20,
        sourceDoc: "TCS_AR_FY2022.pdf",
        pageRef: "p. 184",
        tableRef: "Consolidated Statement of Profit and Loss"
      },
      {
        year: 2023,
        revenue: 225458,
        cogs: 136410,
        grossProfit: 89048,
        operatingIncome: 54237,
        consolidatedNetProfit: 42303,
        netIncome: 42147,
        ebitda: 59259,
        totalAssets: 143651,
        totalDebt: 7688,
        shareholdersEquity: 90424,
        operatingCashFlow: 41965,
        receivables: 49954,
        inventory: 28,
        sourceDoc: "TCS_AR_FY2023.pdf",
        pageRef: "p. 190",
        tableRef: "Consolidated Statement of Profit and Loss"
      },
      {
        year: 2024,
        revenue: 240893,
        cogs: 143820,
        grossProfit: 97073,
        operatingIncome: 59311,
        consolidatedNetProfit: 46099,
        netIncome: 45908,
        ebitda: 64296,
        totalAssets: 146449,
        totalDebt: 8021,
        shareholdersEquity: 90489,
        operatingCashFlow: 44338,
        receivables: 53577,
        inventory: 28,
        sourceDoc: "TCS_AR_FY2024.pdf",
        pageRef: "p. 196",
        tableRef: "Consolidated Statement of Profit and Loss"
      },
      {
        year: 2025,
        revenue: 255324,
        cogs: 153190,
        grossProfit: 102134,
        operatingIncome: 62165,
        consolidatedNetProfit: 48797,
        netIncome: 48553,
        ebitda: 67410,
        totalAssets: 158920,
        totalDebt: 8490,
        shareholdersEquity: 94810,
        operatingCashFlow: 48910,
        receivables: 59420,
        inventory: 32,
        sourceDoc: "TCS_AR_FY2025.pdf",
        pageRef: "p. 201",
        tableRef: "Consolidated Statement of Profit and Loss"
      }
    ],
    commentary: [
      {
        id: "c-tcs-1",
        section: "MD&A - Financial Performance Overview",
        quote:
          "Disciplined pyramid optimization and operational rigor sustained industry-leading operating margins above 24% despite macro headwinds.",
        claimedDirection: "positive",
        metricKey: "grossMargin",
        sourceDoc: "TCS_AR_FY2025.pdf",
        pageRef: "p. 64"
      },
      {
        id: "c-tcs-2",
        section: "Liquidity & Cash Conversion Note",
        quote:
          "Strong collections across North America and UK engagements kept unbilled and billed receivables proportional to revenue growth.",
        claimedDirection: "positive",
        metricKey: "dso",
        sourceDoc: "TCS_AR_FY2025.pdf",
        pageRef: "p. 71"
      }
    ],
    riskFactors: [
      {
        title: "North America & BFSI Discretionary Spend Sensitivity",
        detail:
          "Over 50% of consolidated revenue originates from North America, exposing top-line velocity to client IT budget deferrals.",
        doc: "TCS_AR_FY2025.pdf",
        page: "p. 88"
      },
      {
        title: "Currency & Onsite Wage Inflation",
        detail:
          "INR/USD and GBP cross-currency fluctuations alongside visa compliance costs impact quarterly operating margin bands.",
        doc: "TCS_AR_FY2025.pdf",
        page: "p. 91"
      }
    ],
    entities: {
      nodes: [
        { id: "TCS", label: "Tata Consultancy Services", type: "ENTITY" },
        { id: "BFSI", label: "BFSI Vertical", type: "ENTITY" },
        { id: "NA", label: "North America Market", type: "ENTITY" },
        { id: "AR", label: "Receivables (₹59,420 Cr)", type: "METRIC" }
      ],
      edges: [
        { source: "TCS", target: "BFSI", relation: "DERIVES_31PCT_REV" },
        { source: "TCS", target: "NA", relation: "DERIVES_50PCT_REV" },
        { source: "TCS", target: "AR", relation: "TRACKS_DSO" }
      ]
    }
  },
  BA: {
    ticker: "BA",
    name: "The Boeing Company",
    sector: "Aerospace & Defense",
    cik: "0000012927",
    basis: "Consolidated",
    verificationTier: "AUDITED_ANNUAL_REPORT",
    currency: "USD",
    unitLabel: "Millions",
    lineItems: {
      revenue: "Total revenues (GAAP)",
      ebitda: "Operating earnings + D&A",
      ownerProfit: "Net loss attributable to Boeing shareholders",
      receivables: "Accounts receivable, net (Closing)",
      inventory: "Inventories (Closing)"
    },
    financials: [
      {
        year: 2021,
        revenue: 62286,
        cogs: 59240,
        grossProfit: 3046,
        operatingIncome: -2870,
        netIncome: -4290,
        ebitda: -726,
        totalAssets: 138552,
        totalDebt: 58100,
        shareholdersEquity: -14997,
        operatingCashFlow: -3416,
        receivables: 2641,
        inventory: 78823,
        sourceDoc: "BA_10K_FY2021.pdf",
        pageRef: "p. 68",
        tableRef: "Consolidated Statements of Operations"
      },
      {
        year: 2022,
        revenue: 66608,
        cogs: 63080,
        grossProfit: 3528,
        operatingIncome: -3547,
        netIncome: -5053,
        ebitda: -1568,
        totalAssets: 137100,
        totalDebt: 57000,
        shareholdersEquity: -15848,
        operatingCashFlow: 3512,
        receivables: 2517,
        inventory: 78151,
        sourceDoc: "BA_10K_FY2022.pdf",
        pageRef: "p. 71",
        tableRef: "Consolidated Statements of Operations"
      },
      {
        year: 2023,
        revenue: 77794,
        cogs: 70070,
        grossProfit: 7724,
        operatingIncome: -773,
        netIncome: -2242,
        ebitda: 1088,
        totalAssets: 137012,
        totalDebt: 52300,
        shareholdersEquity: -17233,
        operatingCashFlow: 5960,
        receivables: 2649,
        inventory: 79741,
        sourceDoc: "BA_10K_FY2023.pdf",
        pageRef: "p. 64",
        tableRef: "Consolidated Statements of Operations"
      },
      {
        year: 2024,
        revenue: 66517,
        cogs: 68510,
        grossProfit: -1993,
        operatingIncome: -10707,
        netIncome: -11829,
        ebitda: -8871,
        totalAssets: 156363,
        totalDebt: 53900,
        shareholdersEquity: -3907,
        operatingCashFlow: -12080,
        receivables: 2631,
        inventory: 87550,
        sourceDoc: "BA_10K_FY2024.pdf",
        pageRef: "p. 62",
        tableRef: "Consolidated Statements of Operations"
      },
      {
        year: 2025,
        revenue: 73410,
        cogs: 70115,
        grossProfit: 3295,
        operatingIncome: -1420,
        netIncome: -2630,
        ebitda: 468,
        totalAssets: 159120,
        totalDebt: 51400,
        shareholdersEquity: -5120,
        operatingCashFlow: 2140,
        receivables: 3410,
        inventory: 89410,
        sourceDoc: "BA_10K_FY2025.pdf",
        pageRef: "p. 65",
        tableRef: "Consolidated Statements of Operations"
      }
    ],
    commentary: [
      {
        id: "c-ba-1",
        section: "Item 7 - MD&A Executive Overview",
        quote:
          "Supply chain stabilization and disciplined working capital execution drove steady inventory velocity throughout the fiscal year.",
        claimedDirection: "positive",
        metricKey: "inventory",
        sourceDoc: "BA_10K_FY2025.pdf",
        pageRef: "p. 34"
      },
      {
        id: "c-ba-2",
        section: "Q4 Earnings Release Commentary",
        quote:
          "Commercial delivery cadence recovery enabled a double-digit top-line rebound with expanding core gross margins.",
        claimedDirection: "positive",
        metricKey: "revenue",
        sourceDoc: "BA_8K_Q4_2025.pdf",
        pageRef: "p. 3"
      }
    ],
    riskFactors: [
      {
        title: "Fixed-Price Defense Development Overruns",
        detail:
          "Reach-forward losses on KC-46A and commercial derivative programs continue to compress defense segment margins.",
        doc: "BA_10K_FY2025.pdf",
        page: "p. 19"
      },
      {
        title: "FAA Production Cap & Quality Inspection Holds",
        detail:
          "Monthly 737 MAX output remains gated by fuselage supplier conformity audits.",
        doc: "BA_10K_FY2025.pdf",
        page: "p. 14"
      }
    ],
    entities: {
      nodes: [
        { id: "BA", label: "Boeing Co.", type: "ENTITY" },
        { id: "BCA", label: "Commercial Airplanes", type: "ENTITY" },
        { id: "BDS", label: "Defense & Space", type: "ENTITY" },
        { id: "INV", label: "Inventory ($89.4B)", type: "METRIC" },
        { id: "DEBT", label: "Long-Term Debt ($51.4B)", type: "METRIC" },
        { id: "FAA", label: "FAA Production Cap", type: "RISK" }
      ],
      edges: [
        { source: "BA", target: "BCA", relation: "OPERATES_SEGMENT" },
        { source: "BA", target: "BDS", relation: "OPERATES_SEGMENT" },
        { source: "BCA", target: "INV", relation: "ACCUMULATES_WIP" },
        { source: "FAA", target: "BCA", relation: "CONSTRAINS_DELIVERY" },
        { source: "BA", target: "DEBT", relation: "SERVICES_OBLIGATION" }
      ]
    }
  },
  NVDA: {
    ticker: "NVDA",
    name: "NVIDIA Corporation",
    sector: "Semiconductors & AI Infrastructure",
    cik: "0001045810",
    basis: "Consolidated",
    verificationTier: "AUDITED_ANNUAL_REPORT",
    currency: "USD",
    unitLabel: "Millions",
    lineItems: {
      revenue: "Revenue (GAAP Consolidated)",
      ebitda: "Operating income + D&A",
      ownerProfit: "Net income (GAAP)",
      receivables: "Accounts receivable, net (Closing)",
      inventory: "Inventories (Closing)"
    },
    financials: [
      {
        year: 2021,
        revenue: 16675,
        cogs: 6279,
        grossProfit: 10396,
        operatingIncome: 4532,
        netIncome: 4332,
        ebitda: 5630,
        totalAssets: 28791,
        totalDebt: 6963,
        shareholdersEquity: 16893,
        operatingCashFlow: 5822,
        receivables: 2429,
        inventory: 1826,
        sourceDoc: "NVDA_10K_FY2021.pdf",
        pageRef: "p. 54",
        tableRef: "Consolidated Statements of Income"
      },
      {
        year: 2022,
        revenue: 26914,
        cogs: 9439,
        grossProfit: 17475,
        operatingIncome: 10041,
        netIncome: 9752,
        ebitda: 11215,
        totalAssets: 44187,
        totalDebt: 10946,
        shareholdersEquity: 26612,
        operatingCashFlow: 9108,
        receivables: 4650,
        inventory: 2605,
        sourceDoc: "NVDA_10K_FY2022.pdf",
        pageRef: "p. 56",
        tableRef: "Consolidated Statements of Income"
      },
      {
        year: 2023,
        revenue: 26974,
        cogs: 11618,
        grossProfit: 15356,
        operatingIncome: 4224,
        netIncome: 4368,
        ebitda: 5768,
        totalAssets: 41182,
        totalDebt: 10953,
        shareholdersEquity: 22101,
        operatingCashFlow: 5641,
        receivables: 3827,
        inventory: 5159,
        sourceDoc: "NVDA_10K_FY2023.pdf",
        pageRef: "p. 52",
        tableRef: "Consolidated Statements of Income"
      },
      {
        year: 2024,
        revenue: 60922,
        cogs: 16621,
        grossProfit: 44301,
        operatingIncome: 32972,
        netIncome: 29760,
        ebitda: 34480,
        totalAssets: 65728,
        totalDebt: 9709,
        shareholdersEquity: 42978,
        operatingCashFlow: 28090,
        receivables: 9999,
        inventory: 5282,
        sourceDoc: "NVDA_10K_FY2024.pdf",
        pageRef: "p. 51",
        tableRef: "Consolidated Statements of Income"
      },
      {
        year: 2025,
        revenue: 130497,
        cogs: 32639,
        grossProfit: 97858,
        operatingIncome: 81453,
        netIncome: 72880,
        ebitda: 83310,
        totalAssets: 111601,
        totalDebt: 8463,
        shareholdersEquity: 79327,
        operatingCashFlow: 64089,
        receivables: 23065,
        inventory: 10080,
        sourceDoc: "NVDA_10K_FY2025.pdf",
        pageRef: "p. 53",
        tableRef: "Consolidated Statements of Income"
      }
    ],
    commentary: [
      {
        id: "c-nvda-1",
        section: "Item 7 - Liquidity & Capital Resources",
        quote:
          "Customer payment collections remained uniform and proportional to Data Center shipment expansion across hyperscale accounts.",
        claimedDirection: "positive",
        metricKey: "dso",
        sourceDoc: "NVDA_10K_FY2025.pdf",
        pageRef: "p. 43"
      },
      {
        id: "c-nvda-2",
        section: "FY2025 Annual Report Summary",
        quote:
          "Full-year revenue more than doubled year-over-year driven by Hopper and Blackwell architecture deployments.",
        claimedDirection: "positive",
        metricKey: "revenue",
        sourceDoc: "NVDA_10K_FY2025.pdf",
        pageRef: "p. 38"
      }
    ],
    riskFactors: [
      {
        title: "Customer Concentration in Hyperscale Cloud",
        detail:
          "Three direct/indirect customers accounted for over 36% of total revenue in FY2025.",
        doc: "NVDA_10K_FY2025.pdf",
        page: "p. 18"
      },
      {
        title: "Export Control Licensing Restrictions",
        detail:
          "US BIS licensing rules restrict high-bandwidth interconnect accelerators into designated regions.",
        doc: "NVDA_10K_FY2025.pdf",
        page: "p. 22"
      }
    ],
    entities: {
      nodes: [
        { id: "NVDA", label: "NVIDIA Corp.", type: "ENTITY" },
        { id: "DC", label: "Data Center Segment", type: "ENTITY" },
        { id: "TSMC", label: "TSMC CoWoS Supply", type: "ENTITY" },
        { id: "AR", label: "Receivables ($23.06B)", type: "METRIC" },
        { id: "CONC", label: "Hyperscaler Concentration", type: "RISK" }
      ],
      edges: [
        { source: "NVDA", target: "DC", relation: "DERIVES_88PCT_REV" },
        { source: "DC", target: "TSMC", relation: "DEPENDS_ON_FOUNDRY" },
        { source: "DC", target: "AR", relation: "GENERATES_RECEIVABLES" },
        { source: "CONC", target: "AR", relation: "ELEVATES_CREDIT_EXPOSURE" }
      ]
    }
  }
};

function buildLiveEntities(
  ticker: string,
  companyName: string,
  exchangeLabel: string,
  latest: AnnualMetric,
  currency: string
) {
  const fmt = (v: number) =>
    currency === "INR"
      ? `₹${v.toLocaleString("en-IN")} Cr`
      : `$${(v / 1000).toFixed(1)}B`;

  const nodes: {
    id: string;
    label: string;
    type: "ENTITY" | "METRIC" | "RISK" | "FILING";
  }[] = [
    { id: ticker, label: companyName, type: "ENTITY" },
    { id: "EXCH", label: exchangeLabel, type: "FILING" },
    { id: "REV", label: `Rev ${fmt(latest.revenue)}`, type: "METRIC" },
    { id: "PAT", label: `Net Inc ${fmt(latest.netIncome)}`, type: "METRIC" },
    { id: "OCF", label: `OCF ${fmt(latest.operatingCashFlow)}`, type: "METRIC" }
  ];

  const edges = [
    { source: ticker, target: "EXCH", relation: "LISTED_ON" },
    { source: ticker, target: "REV", relation: "REPORTS_TOPLINE" },
    { source: "REV", target: "PAT", relation: "YIELDS_PROFIT" },
    { source: "PAT", target: "OCF", relation: "CONVERTS_CASH" }
  ];

  if (latest.totalDebt > 0) {
    const highLeverage =
      latest.shareholdersEquity > 0 &&
      latest.totalDebt / latest.shareholdersEquity > 1.5;
    nodes.push({
      id: "DEBT",
      label: `Debt ${fmt(latest.totalDebt)}`,
      type: highLeverage ? "RISK" : "METRIC"
    });
    edges.push({
      source: ticker,
      target: "DEBT",
      relation: highLeverage ? "ELEVATED_LEVERAGE" : "CARRIES_DEBT"
    });
  }

  return { nodes, edges };
}

interface SecFactItem {
  val: number;
  accn: string;
  fy: number;
  fp: string;
  form: string;
  filed: string;
  start?: string;
  end: string;
}

const SEC_HEADERS = {
  "User-Agent": "finintel suryansh@finintel.app",
  Accept: "application/json"
};

function extractAnnualSeries(
  usGaap: Record<string, { units?: { USD?: SecFactItem[] } }>,
  tags: string[],
  isInstant: boolean
): Map<number, SecFactItem> {
  const bestByYear = new Map<number, SecFactItem>();

  for (const tag of tags) {
    const items = usGaap?.[tag]?.units?.USD;
    if (!Array.isArray(items) || items.length === 0) continue;

    const candidateMap = new Map<number, SecFactItem>();
    for (const item of items) {
      if (item.form !== "10-K" && item.form !== "10-K/A") continue;

      if (isInstant) {
        if (item.start || item.fp !== "FY") continue;
      } else {
        if (!item.start || !item.end) continue;
        const spanDays =
          (Date.parse(item.end) - Date.parse(item.start)) / 86400000;
        if (spanDays < 340 || spanDays > 385) continue;
      }

      const year = new Date(item.end).getUTCFullYear();
      const prev = candidateMap.get(year);
      if (!prev || item.filed > prev.filed) {
        candidateMap.set(year, item);
      }
    }

    if (candidateMap.size > bestByYear.size) {
      bestByYear.clear();
      candidateMap.forEach((v, k) => bestByYear.set(k, v));
    }
    if (bestByYear.size >= 5) break;
  }

  return bestByYear;
}

async function fetchLiveSecDossier(
  query: string
): Promise<CompanyDossier | null> {
  try {
    const q = query.trim().toUpperCase();
    const tickerRes = await fetch(
      "https://www.sec.gov/files/company_tickers.json",
      {
        headers: SEC_HEADERS,
        next: { revalidate: 86400 }
      }
    );
    if (!tickerRes.ok) return null;

    const tickerMap = (await tickerRes.json()) as Record<
      string,
      { cik_str: number; ticker: string; title: string }
    >;
    const entries = Object.values(tickerMap);
    const matched =
      entries.find((e) => e.ticker.toUpperCase() === q) ||
      entries.find((e) => e.title.toUpperCase().includes(q));

    if (!matched) return null;

    const cik = String(matched.cik_str).padStart(10, "0");
    const factsRes = await fetch(
      `https://data.sec.gov/api/xbrl/companyfacts/CIK${cik}.json`,
      {
        headers: SEC_HEADERS,
        next: { revalidate: 3600 }
      }
    );
    if (!factsRes.ok) return null;

    const factsJson = await factsRes.json();
    const usGaap = factsJson?.facts?.["us-gaap"];
    if (!usGaap) return null;

    const revMap = extractAnnualSeries(
      usGaap,
      [
        "RevenueFromContractWithCustomerExcludingAssessedTax",
        "Revenues",
        "SalesRevenueNet",
        "RevenueFromContractWithCustomerIncludingAssessedTax"
      ],
      false
    );
    if (revMap.size < 2) return null;

    const cogsMap = extractAnnualSeries(
      usGaap,
      ["CostOfGoodsAndServicesSold", "CostOfRevenue", "CostOfGoodsSold"],
      false
    );
    const gpMap = extractAnnualSeries(usGaap, ["GrossProfit"], false);
    const opIncMap = extractAnnualSeries(
      usGaap,
      ["OperatingIncomeLoss"],
      false
    );
    const netIncMap = extractAnnualSeries(
      usGaap,
      ["NetIncomeLoss", "ProfitLoss"],
      false
    );
    const daMap = extractAnnualSeries(
      usGaap,
      [
        "DepreciationDepletionAndAmortization",
        "DepreciationAndAmortization"
      ],
      false
    );
    const assetsMap = extractAnnualSeries(usGaap, ["Assets"], true);
    const debtMap = extractAnnualSeries(
      usGaap,
      [
        "LongTermDebtNoncurrent",
        "LongTermDebt",
        "LongTermDebtAndCapitalLeaseObligations"
      ],
      true
    );
    const equityMap = extractAnnualSeries(
      usGaap,
      [
        "StockholdersEquity",
        "StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest"
      ],
      true
    );
    const ocfMap = extractAnnualSeries(
      usGaap,
      ["NetCashProvidedByUsedInOperatingActivities"],
      false
    );
    const arMap = extractAnnualSeries(
      usGaap,
      ["AccountsReceivableNetCurrent", "ReceivablesNetCurrent"],
      true
    );
    const invMap = extractAnnualSeries(
      usGaap,
      ["InventoryNet", "InventoryFinishedGoods"],
      true
    );

    const years = Array.from(revMap.keys())
      .sort((a, b) => a - b)
      .slice(-5);

    const toM = (val?: number) => Math.round((val ?? 0) / 1_000_000);

    const financials: AnnualMetric[] = years.map((yr) => {
      const revFact = revMap.get(yr)!;
      const revenue = toM(revFact.val);
      const cogs = toM(cogsMap.get(yr)?.val);
      const rawGp = gpMap.get(yr)?.val;
      const grossProfit =
        rawGp !== undefined ? toM(rawGp) : cogs > 0 ? revenue - cogs : revenue;
      const operatingIncome = toM(opIncMap.get(yr)?.val);
      const netIncome = toM(netIncMap.get(yr)?.val);
      const ebitda = operatingIncome + toM(daMap.get(yr)?.val);

      return {
        year: yr,
        revenue,
        cogs,
        grossProfit,
        operatingIncome,
        netIncome,
        ebitda,
        totalAssets: toM(assetsMap.get(yr)?.val),
        totalDebt: toM(debtMap.get(yr)?.val),
        shareholdersEquity: toM(equityMap.get(yr)?.val),
        operatingCashFlow: toM(ocfMap.get(yr)?.val),
        receivables: toM(arMap.get(yr)?.val),
        inventory: toM(invMap.get(yr)?.val),
        sourceDoc: `${revFact.form}_${revFact.filed}.xbrl`,
        pageRef: `Accn ${revFact.accn.slice(-6)}`,
        tableRef: "SEC EDGAR US-GAAP CompanyFacts"
      };
    });

    const latest = financials[financials.length - 1];
    const ticker = matched.ticker.toUpperCase();

    return {
      ticker,
      name: factsJson.entityName || matched.title,
      sector: "SEC EDGAR Live XBRL Issuer",
      cik,
      basis: "Consolidated",
      verificationTier: "LIVE_SEC_XBRL",
      currency: "USD",
      unitLabel: "Millions",
      lineItems: {
        revenue: "us-gaap:Revenues / RevenueFromContractWithCustomer",
        ebitda: "us-gaap:OperatingIncomeLoss + D&A",
        ownerProfit: "us-gaap:NetIncomeLoss",
        receivables: "us-gaap:AccountsReceivableNetCurrent (Closing)",
        inventory: "us-gaap:InventoryNet (Closing)"
      },
      financials,
      commentary: [],
      riskFactors: [],
      entities: buildLiveEntities(
        ticker,
        matched.title,
        `SEC CIK ${cik}`,
        latest,
        "USD"
      )
    };
  } catch {
    return null;
  }
}

async function fetchLiveIndianDossier(
  query: string
): Promise<CompanyDossier | null> {
  const clean = query.trim().toUpperCase().replace(/\s+/g, "");
  const candidates =
    clean.endsWith(".NS") || clean.endsWith(".BO")
      ? [clean]
      : [`${clean}.NS`, `${clean}.BO`];

  for (const symbol of candidates) {
    try {
      const [rows, summary] = await Promise.all([
        yf.fundamentalsTimeSeries(symbol, {
          period1: "2020-01-01",
          type: "annual",
          module: "all"
        }),
        yf.quoteSummary(symbol, { modules: ["price"] }).catch(() => null)
      ]);

      if (!Array.isArray(rows) || rows.length < 2) continue;

      const sorted = [...rows]
        .filter((r) => r.date && (r.totalRevenue || r.operatingRevenue))
        .sort(
          (a, b) =>
            new Date(String(a.date)).getTime() -
            new Date(String(b.date)).getTime()
        )
        .slice(-5);

      if (sorted.length < 2) continue;

      const currency = summary?.price?.currency || "INR";
      const divisor = currency === "INR" ? 10_000_000 : 1_000_000;
      const toUnit = (v: unknown) =>
        typeof v === "number" && !Number.isNaN(v) ? Math.round(v / divisor) : 0;

      const financials: AnnualMetric[] = sorted.map((r) => {
        const dt = new Date(String(r.date));
        const yr = dt.getUTCFullYear();
        const revenue = toUnit(r.totalRevenue ?? r.operatingRevenue);
        const cogs = toUnit(r.costOfRevenue);
        const rawGp = toUnit(r.grossProfit);
        const grossProfit =
          rawGp !== 0 ? rawGp : cogs > 0 ? revenue - cogs : revenue;
        const operatingIncome = toUnit(r.operatingIncome ?? r.ebit);
        const netIncome = toUnit(r.netIncome ?? r.netIncomeCommonStockholders);
        const ebitda = toUnit(r.ebitda ?? r.normalizedEBITDA) || operatingIncome;

        return {
          year: yr,
          revenue,
          cogs,
          grossProfit,
          operatingIncome,
          netIncome,
          ebitda,
          totalAssets: toUnit(r.totalAssets),
          totalDebt: toUnit(r.totalDebt ?? r.longTermDebt),
          shareholdersEquity: toUnit(
            r.stockholdersEquity ?? r.totalEquityGrossMinorityInterest
          ),
          operatingCashFlow: toUnit(r.operatingCashFlow),
          receivables: toUnit(r.accountsReceivable ?? r.receivables),
          inventory: toUnit(r.inventory),
          sourceDoc: `${symbol}_FY${yr}.feed`,
          pageRef: `FY${String(yr).slice(-2)}`,
          tableRef: "Consolidated Exchange TimeSeries (Unverified Prose)"
        };
      });

      const baseTicker = symbol.replace(/\.(NS|BO)$/, "");
      const companyName =
        summary?.price?.longName || summary?.price?.shortName || baseTicker;
      const latest = financials[financials.length - 1];

      return {
        ticker: baseTicker,
        name: companyName,
        sector: symbol.endsWith(".NS")
          ? "NSE India Listed Issuer"
          : "BSE India Listed Issuer",
        cik: symbol,
        basis: "Consolidated",
        verificationTier: "LIVE_EXCHANGE_FEED",
        currency,
        unitLabel: currency === "INR" ? "Crores" : "Millions",
        lineItems: {
          revenue: "Total Revenue / Revenue from Operations (Feed)",
          ebitda: "EBITDA / Normalized EBITDA (Feed)",
          ownerProfit: "Net Income Common Stockholders (Feed)",
          receivables: "Accounts Receivable (Closing balance)",
          inventory: "Inventory (Closing balance)"
        },
        financials,
        commentary: [],
        riskFactors: [],
        entities: buildLiveEntities(
          baseTicker,
          companyName,
          symbol.endsWith(".NS") ? "NSE India" : "BSE India",
          latest,
          currency
        )
      };
    } catch {
      continue;
    }
  }

  return null;
}

export async function resolveCompany(
  input: string
): Promise<CompanyDossier | null> {
  const q = input.trim().toUpperCase();
  const base = q.replace(/\.(NS|BO)$/, "");

  if (COMPANY_CORPUS[q]) return COMPANY_CORPUS[q];
  if (COMPANY_CORPUS[base]) return COMPANY_CORPUS[base];

  const corpusMatch = Object.values(COMPANY_CORPUS).find(
    (c) => c.name.toUpperCase().includes(q) || c.ticker.toUpperCase() === base
  );
  if (corpusMatch) return corpusMatch;

  if (q.endsWith(".NS") || q.endsWith(".BO")) {
    return fetchLiveIndianDossier(q);
  }

  const secMatch = await fetchLiveSecDossier(q);
  if (secMatch) return secMatch;

  return fetchLiveIndianDossier(q);
}