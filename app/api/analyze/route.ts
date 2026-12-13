import { NextRequest, NextResponse } from "next/server";
import { resolveCompany } from "@/lib/filings";
import { runAnalysisPipeline } from "@/lib/engine";

export async function GET(req: NextRequest) {
  const company = req.nextUrl.searchParams.get("company") || "RELIANCE";
  const dossier = await resolveCompany(company);

  if (!dossier) {
    return NextResponse.json(
      {
        error: `Could not resolve "${company}" in NSE/BSE or SEC EDGAR filings. Try RELIANCE, TCS, INFY.NS, HDFCBANK.NS, BA, or NVDA.`
      },
      { status: 404 }
    );
  }

  const analysis = runAnalysisPipeline(dossier);
  return NextResponse.json(analysis);
}