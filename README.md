# finintel

Financial statement verification and anomaly detection engine built with Next.js and TypeScript. Extracts multi-year audited figures from SEC EDGAR XBRL filings and NSE/BSE annual time-series feeds, recalculates ratios deterministically, and audits management commentary against reported numbers.

## Architecture

- **Ingestion (`lib/filings.ts`)**: Resolves US issuers via SEC EDGAR `companyfacts` XBRL endpoints and Indian equities via NSE/BSE annual time-series feeds, alongside curated deep-audit dossiers (`RELIANCE`, `TCS`, `BA`, `NVDA`).
- **Verification Engine (`lib/engine.ts`)**: Computes margins, YoY growth, DSO shifts, and operating cash flow vs. net income divergence without LLM arithmetic. Flags contradictions when MD&A claims diverge from audited statements and attaches explicit uncertainty bounds when qualitative text is absent.
- **Evaluation Matrix (`lib/eval.ts`)**: Measures field extraction accuracy, deterministic calculation accuracy, page/accession citation grounding, and latency.
- **Dashboard (`app/`, `components/`)**: Displays 5-year trajectories, normalized financial ledgers, source-grounded audit cards, and an interactive entity-risk relationship graph.

## Local Setup

```bash
npm install
npm run dev

Open `http://localhost:3000` in your browser.