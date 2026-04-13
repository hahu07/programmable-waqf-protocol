import jsPDF from "jspdf";
import type {
  AggregateForecast,
  BreakevenResult,
  CorpusPreservationMetric,
  HistoricalDataPoint,
  InstrumentBreakdown,
  SensitivityResult,
  WaqfYieldForecast,
  WhatIfScenario,
} from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ForecastExportData {
  aggregate?: AggregateForecast;
  waqfForecast?: WaqfYieldForecast;
  sensitivity: SensitivityResult[];
  whatIfScenarios: WhatIfScenario[];
  corpusPreservation: CorpusPreservationMetric[];
  instrumentBreakdown: InstrumentBreakdown[];
  historicalComparison: HistoricalDataPoint[];
  breakeven: BreakevenResult[];
  waqfNames?: Record<string, string>;
}

// ─── Shared helpers ───────────────────────────────────────────────────────────

function todayISO(): string {
  return new Date().toISOString().split("T")[0] ?? "";
}

function fmtN(val: number, decimals = 0): string {
  return val.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function fmtBig(val: bigint): string {
  const n = Number(val);
  if (n >= 1_000_000_000) return `₦${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `₦${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `₦${(n / 1_000).toFixed(0)}K`;
  return `₦${n.toLocaleString()}`;
}

function safeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9_-]/g, "_").replace(/_+/g, "_");
}

function getScenarioLabel(scenario: unknown): string {
  if (typeof scenario === "object" && scenario !== null) {
    if ("Conservative" in scenario) return "Conservative";
    if ("Moderate" in scenario) return "Moderate";
    if ("Aggressive" in scenario) return "Aggressive";
  }
  return "Unknown";
}

// ─── PDF helpers ─────────────────────────────────────────────────────────────

const C_GREEN = "#16a34a";
const C_GOLD = "#f59e0b";
const C_TEAL = "#0d9488";
const C_WHITE = "#ffffff";
const C_STRIPE = "#f0fdf4";
const C_TEXT = "#1a1a1a";
const C_MUTED = "#6b7280";
const C_BORDER = "#d1fae5";

type RGB = [number, number, number];

function hexToRgb(hex: string): RGB {
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function setFill(doc: jsPDF, hex: string) {
  const [r, g, b] = hexToRgb(hex);
  doc.setFillColor(r, g, b);
}

function setTextColor(doc: jsPDF, hex: string) {
  const [r, g, b] = hexToRgb(hex);
  doc.setTextColor(r, g, b);
}

function setDrawColor(doc: jsPDF, hex: string) {
  const [r, g, b] = hexToRgb(hex);
  doc.setDrawColor(r, g, b);
}

// ─── PDF geometric ornament ───────────────────────────────────────────────────

function drawGeometricBorder(doc: jsPDF, pageW: number) {
  // Draw a row of diamond/triangle ornaments at top of page
  const y = 8;
  const spacing = 12;
  const count = Math.floor(pageW / spacing);

  setFill(doc, C_GREEN);
  setDrawColor(doc, C_GOLD);
  doc.setLineWidth(0.3);

  for (let i = 0; i < count; i++) {
    const cx = i * spacing + spacing / 2;
    // Diamond shape
    doc.triangle(cx, y - 2, cx + 3, y + 1, cx, y + 4, "F");
    doc.triangle(cx, y - 2, cx - 3, y + 1, cx, y + 4, "F");
  }

  // Gold underline
  setDrawColor(doc, C_GOLD);
  doc.setLineWidth(0.8);
  doc.line(15, y + 6, pageW - 15, y + 6);
}

function drawPageHeader(
  doc: jsPDF,
  pageW: number,
  scope: "aggregate" | "individual",
  waqfName?: string,
  pageNum = 1,
  totalPages = 1,
) {
  // Background band
  setFill(doc, C_GREEN);
  doc.rect(0, 0, pageW, 26, "F");

  // Geometric ornament on the band
  setFill(doc, "#ffffff22");
  for (let i = 0; i < 30; i++) {
    const cx = i * 14 + 7;
    doc.triangle(cx, 2, cx + 5, 13, cx - 5, 13, "F");
  }

  // Gold accent line
  setFill(doc, C_GOLD);
  doc.rect(0, 26, pageW, 2, "F");

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  setTextColor(doc, C_WHITE);
  doc.text("Programmable Waqf Protocol — Yield Forecast Report", 15, 14);

  // Subtitle
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  const scopeLabel =
    scope === "aggregate"
      ? "Scope: All Waqfs (Aggregate)"
      : `Scope: ${waqfName ?? "Individual Waqf"}`;
  doc.text(scopeLabel, 15, 21);

  // Page number (right)
  doc.text(`Page ${pageNum} of ${totalPages}`, pageW - 15, 21, {
    align: "right",
  });
}

function drawPageFooter(doc: jsPDF, pageW: number, pageH: number) {
  setDrawColor(doc, C_GOLD);
  doc.setLineWidth(0.5);
  doc.line(15, pageH - 14, pageW - 15, pageH - 14);

  doc.setFontSize(7);
  doc.setFont("helvetica", "italic");
  setTextColor(doc, C_MUTED);
  doc.text(
    "This forecast is based on historical data and admin-configured assumptions. Actual performance may differ.",
    15,
    pageH - 8,
  );
  doc.text("© Programmable Waqf Protocol", pageW - 15, pageH - 8, {
    align: "right",
  });
}

interface SectionCtx {
  doc: jsPDF;
  y: number;
  pageW: number;
  pageH: number;
  scope: "aggregate" | "individual";
  waqfName?: string;
  pageNum: number;
  totalPages: number;
}

function checkPageBreak(ctx: SectionCtx, neededHeight: number): SectionCtx {
  if (ctx.y + neededHeight > ctx.pageH - 20) {
    drawPageFooter(ctx.doc, ctx.pageW, ctx.pageH);
    ctx.doc.addPage();
    ctx.pageNum++;
    drawPageHeader(
      ctx.doc,
      ctx.pageW,
      ctx.scope,
      ctx.waqfName,
      ctx.pageNum,
      ctx.totalPages,
    );
    return { ...ctx, y: 36, pageNum: ctx.pageNum };
  }
  return ctx;
}

function drawSectionHeader(ctx: SectionCtx, title: string): SectionCtx {
  let c = checkPageBreak(ctx, 16);
  c = checkPageBreak(c, 8);

  // Green background for section header
  setFill(c.doc, C_GREEN);
  c.doc.rect(15, c.y, c.pageW - 30, 8, "F");

  // Gold left accent
  setFill(c.doc, C_GOLD);
  c.doc.rect(15, c.y, 3, 8, "F");

  c.doc.setFontSize(9);
  c.doc.setFont("helvetica", "bold");
  setTextColor(c.doc, C_WHITE);
  c.doc.text(title, 22, c.y + 5.5);

  // Gold underline rule
  setDrawColor(c.doc, C_GOLD);
  c.doc.setLineWidth(0.5);
  c.doc.line(15, c.y + 8, c.pageW - 15, c.y + 8);

  return { ...c, y: c.y + 13 };
}

interface ColDef {
  header: string;
  width: number;
  align?: "left" | "right" | "center";
  color?: string;
}

function drawTableHeaders(ctx: SectionCtx, cols: ColDef[]): SectionCtx {
  let c = checkPageBreak(ctx, 10);

  setFill(c.doc, "#e7f9ee");
  c.doc.rect(15, c.y, c.pageW - 30, 8, "F");
  setDrawColor(c.doc, C_BORDER);
  c.doc.setLineWidth(0.3);
  c.doc.rect(15, c.y, c.pageW - 30, 8, "S");

  c.doc.setFont("helvetica", "bold");
  c.doc.setFontSize(7.5);

  let x = 18;
  for (const col of cols) {
    setTextColor(c.doc, col.color ?? C_GREEN);
    const textX =
      col.align === "right"
        ? x + col.width - 2
        : col.align === "center"
          ? x + col.width / 2
          : x;
    c.doc.text(col.header, textX, c.y + 5.5, {
      align: col.align ?? "left",
    });
    x += col.width;
  }
  return { ...c, y: c.y + 8 };
}

function drawTableRow(
  ctx: SectionCtx,
  cols: ColDef[],
  cells: string[],
  isEven: boolean,
  cellColors?: (string | undefined)[],
): SectionCtx {
  let c = checkPageBreak(ctx, 7);

  // Alternating row bg
  setFill(c.doc, isEven ? C_STRIPE : C_WHITE);
  c.doc.rect(15, c.y, c.pageW - 30, 7, "F");

  // Border
  setDrawColor(c.doc, "#e5e7eb");
  c.doc.setLineWidth(0.15);
  c.doc.rect(15, c.y, c.pageW - 30, 7, "S");

  c.doc.setFont("helvetica", "normal");
  c.doc.setFontSize(7);

  let x = 18;
  for (let i = 0; i < cols.length; i++) {
    const col = cols[i]!;
    const cell = cells[i] ?? "";
    const cellColor = cellColors?.[i];
    setTextColor(c.doc, cellColor ?? C_TEXT);
    const textX =
      col.align === "right"
        ? x + col.width - 2
        : col.align === "center"
          ? x + col.width / 2
          : x;
    c.doc.text(cell, textX, c.y + 4.5, { align: col.align ?? "left" });
    x += col.width;
  }
  return { ...c, y: c.y + 7 };
}

// ─── PDF Sections ─────────────────────────────────────────────────────────────

function buildOverviewSection(
  ctx: SectionCtx,
  forecast: AggregateForecast | WaqfYieldForecast | undefined,
): SectionCtx {
  if (!forecast) return ctx;

  let c = drawSectionHeader(ctx, "Section 1 — Overview: Scenario Projections");

  const yr10 = forecast.dataPoints[9];
  const yr25 = forecast.dataPoints[24];
  const total25C = forecast.dataPoints.reduce(
    (s, p) => s + p.conservativeYield,
    BigInt(0),
  );
  const total25M = forecast.dataPoints.reduce(
    (s, p) => s + p.moderateYield,
    BigInt(0),
  );
  const total25A = forecast.dataPoints.reduce(
    (s, p) => s + p.aggressiveYield,
    BigInt(0),
  );

  const cols: ColDef[] = [
    { header: "Scenario", width: 48 },
    { header: "Annual Yield %", width: 38, align: "right" },
    { header: "10-Yr Total Yield", width: 48, align: "right" },
    { header: "25-Yr Total Yield", width: 48, align: "right" },
    { header: "Corpus Value Yr10", width: 48, align: "right" },
  ];

  c = drawTableHeaders(c, cols);

  const rows: [string, string, string, string, string, string, string][] = [
    [
      "Conservative",
      `${forecast.conservativeAnnualPct.toFixed(2)}%`,
      fmtBig(yr10?.conservativeYield ?? BigInt(0)),
      fmtBig(total25C),
      fmtBig(yr10?.corpusValue ?? BigInt(0)),
      C_GREEN,
      "C_GREEN",
    ],
    [
      "Moderate",
      `${forecast.moderateAnnualPct.toFixed(2)}%`,
      fmtBig(yr10?.moderateYield ?? BigInt(0)),
      fmtBig(total25M),
      fmtBig(yr10?.corpusValue ?? BigInt(0)),
      C_GOLD,
      "C_GOLD",
    ],
    [
      "Aggressive",
      `${forecast.aggressiveAnnualPct.toFixed(2)}%`,
      fmtBig(yr10?.aggressiveYield ?? BigInt(0)),
      fmtBig(total25A),
      fmtBig(yr25?.corpusValue ?? BigInt(0)),
      C_TEAL,
      "C_TEAL",
    ],
  ];

  rows.forEach(([scenario, pct, y10, y25Total, corpV, color], idx) => {
    // Colored scenario row background
    const bgHex = idx === 0 ? "#f0fdf4" : idx === 1 ? "#fffbeb" : "#f0fdfa";
    setFill(c.doc, bgHex);
    c.doc.rect(15, c.y, c.pageW - 30, 9, "F");
    setDrawColor(c.doc, C_BORDER);
    c.doc.setLineWidth(0.2);
    c.doc.rect(15, c.y, c.pageW - 30, 9, "S");

    // Colored left strip
    setFill(c.doc, color);
    c.doc.rect(15, c.y, 3, 9, "F");

    c.doc.setFontSize(8);
    c.doc.setFont("helvetica", "bold");
    setTextColor(c.doc, color);
    c.doc.text(scenario, 22, c.y + 6);

    c.doc.setFont("helvetica", "normal");
    setTextColor(c.doc, C_TEXT);
    let x = 18 + 48;
    const vals = [pct, y10, y25Total, corpV];
    for (let vi = 0; vi < vals.length; vi++) {
      const col = cols[vi + 1]!;
      c.doc.text(vals[vi]!, x + col.width - 2, c.y + 6, { align: "right" });
      x += col.width;
    }

    c.y += 9;
  });

  return { ...c, y: c.y + 6 };
}

function buildSensitivitySection(
  ctx: SectionCtx,
  sensitivity: SensitivityResult[],
): SectionCtx {
  let c = drawSectionHeader(ctx, "Section 2 — Sensitivity Analysis");

  // Group by instrument
  const byInstrument = new Map<string, SensitivityResult[]>();
  for (const s of sensitivity) {
    const key = String(s.instrument);
    if (!byInstrument.has(key)) byInstrument.set(key, []);
    byInstrument.get(key)!.push(s);
  }

  const cols: ColDef[] = [
    { header: "Instrument", width: 58 },
    { header: "Yield Delta %", width: 36, align: "right" },
    { header: "10-Yr Corpus Impact", width: 52, align: "right" },
    { header: "Impact %", width: 36, align: "right" },
  ];

  c = drawTableHeaders(c, cols);

  let rowIdx = 0;
  for (const [instrument, results] of byInstrument) {
    const sorted = [...results].sort((a, b) => a.yieldDelta - b.yieldDelta);

    // Group label row
    c = checkPageBreak(c, 6);
    setFill(c.doc, "#f3faf6");
    c.doc.rect(15, c.y, c.pageW - 30, 6, "F");
    c.doc.setFont("helvetica", "bold");
    c.doc.setFontSize(7);
    setTextColor(c.doc, C_GREEN);
    c.doc.text(`▸ ${instrument}`, 19, c.y + 4);
    c = { ...c, y: c.y + 6 };

    for (const r of sorted) {
      const impactColor =
        r.corpusImpact10yr > 0
          ? C_GREEN
          : r.corpusImpact10yr < 0
            ? "#dc2626"
            : C_MUTED;
      const deltaLabel =
        r.yieldDelta > 0 ? `+${r.yieldDelta}%` : `${r.yieldDelta}%`;
      c = drawTableRow(
        c,
        cols,
        [
          instrument,
          deltaLabel,
          `${r.corpusImpact10yr < 0 ? "-" : ""}₦${fmtN(Math.abs(r.corpusImpact10yr))}`,
          `${r.corpusImpactPct >= 0 ? "+" : ""}${r.corpusImpactPct.toFixed(2)}%`,
        ],
        rowIdx % 2 === 0,
        [undefined, C_TEXT, impactColor, impactColor],
      );
      rowIdx++;
    }
  }

  return { ...c, y: c.y + 6 };
}

function buildWhatIfSection(
  ctx: SectionCtx,
  scenarios: WhatIfScenario[],
): SectionCtx {
  let c = drawSectionHeader(
    ctx,
    "Section 3 — What-If Scenarios (10-Year Projections)",
  );

  if (scenarios.length === 0) {
    c.doc.setFontSize(8);
    c.doc.setFont("helvetica", "italic");
    setTextColor(c.doc, C_MUTED);
    c.doc.text("No custom scenarios defined.", 18, c.y + 5);
    return { ...c, y: c.y + 12 };
  }

  const cols: ColDef[] = [
    { header: "Scenario Name", width: 55 },
    { header: "Year", width: 18, align: "center" },
    { header: "Conservative Yield", width: 48, align: "right" },
    { header: "Moderate Yield", width: 45, align: "right" },
    { header: "Aggressive Yield", width: 48, align: "right" },
  ];

  c = drawTableHeaders(c, cols);

  let rowIdx = 0;
  for (const scenario of scenarios) {
    const pts = scenario.forecast.dataPoints.slice(0, 10);
    pts.forEach((pt, i) => {
      c = drawTableRow(
        c,
        cols,
        [
          i === 0 ? scenario.name : "",
          `${Number(pt.year)}`,
          fmtBig(pt.conservativeYield),
          fmtBig(pt.moderateYield),
          fmtBig(pt.aggressiveYield),
        ],
        rowIdx % 2 === 0,
        [C_GREEN, C_MUTED, undefined, undefined, undefined],
      );
      rowIdx++;
    });
  }

  return { ...c, y: c.y + 6 };
}

function buildCorpusSection(
  ctx: SectionCtx,
  metrics: CorpusPreservationMetric[],
): SectionCtx {
  let c = drawSectionHeader(ctx, "Section 4 — Corpus Preservation Confidence");

  const cols: ColDef[] = [
    { header: "Scenario", width: 42 },
    { header: "Min Corpus", width: 46, align: "right" },
    { header: "Max Corpus", width: 46, align: "right" },
    { header: "Preservation %", width: 44, align: "right" },
    { header: "Erosion Risk %", width: 44, align: "right" },
  ];

  c = drawTableHeaders(c, cols);

  metrics.forEach((m, idx) => {
    const label = getScenarioLabel(m.scenario);
    const erosionColor = m.erosionRiskPct > 5 ? "#dc2626" : C_GREEN;
    const scenarioColor =
      label === "Conservative"
        ? C_GREEN
        : label === "Moderate"
          ? C_GOLD
          : C_TEAL;
    c = drawTableRow(
      c,
      cols,
      [
        label,
        `₦${fmtN(m.minCorpus, 0)}`,
        `₦${fmtN(m.maxCorpus, 0)}`,
        `${m.preservationProbabilityPct.toFixed(1)}%`,
        `${m.erosionRiskPct.toFixed(1)}%`,
      ],
      idx % 2 === 0,
      [scenarioColor, undefined, undefined, C_GREEN, erosionColor],
    );
  });

  return { ...c, y: c.y + 6 };
}

function buildInstrumentSection(
  ctx: SectionCtx,
  breakdown: InstrumentBreakdown[],
): SectionCtx {
  let c = drawSectionHeader(ctx, "Section 5 — Instrument Breakdown");

  const cols: ColDef[] = [
    { header: "Instrument", width: 62 },
    { header: "Alloc %", width: 30, align: "right" },
    { header: "25-Yr Cumulative Yield", width: 58, align: "right" },
    { header: "% of Total Yield", width: 44, align: "right" },
  ];

  // Compute allocation pct (use annualContributions[0] as proxy)
  const totalContrib = breakdown.reduce(
    (s, b) => s + (b.annualContributions[0] ?? 0),
    0,
  );

  c = drawTableHeaders(c, cols);

  breakdown.forEach((b, idx) => {
    const allocPct =
      totalContrib > 0
        ? (((b.annualContributions[0] ?? 0) / totalContrib) * 100).toFixed(1)
        : "0.0";
    c = drawTableRow(
      c,
      cols,
      [
        String(b.instrument),
        `${allocPct}%`,
        `₦${fmtN(b.cumulativeYield)}`,
        `${b.pctOfTotalYield.toFixed(1)}%`,
      ],
      idx % 2 === 0,
      [C_GREEN, undefined, undefined, C_TEAL],
    );
  });

  return { ...c, y: c.y + 6 };
}

function buildHistoricalSection(
  ctx: SectionCtx,
  history: HistoricalDataPoint[],
): SectionCtx {
  let c = drawSectionHeader(
    ctx,
    "Section 6 — Historical vs Projected Comparison",
  );

  const cols: ColDef[] = [
    { header: "Year", width: 28, align: "center" },
    { header: "Actual Yield", width: 48, align: "right" },
    { header: "Forecasted Yield", width: 50, align: "right" },
    { header: "Variance %", width: 38, align: "right" },
  ];

  c = drawTableHeaders(c, cols);

  history.forEach((h, idx) => {
    const varColor =
      h.variancePct > 0 ? C_GREEN : h.variancePct < 0 ? "#dc2626" : C_MUTED;
    c = drawTableRow(
      c,
      cols,
      [
        String(Number(h.year)),
        `₦${fmtN(h.actualYield)}`,
        `₦${fmtN(h.forecastedYield)}`,
        `${h.variancePct >= 0 ? "+" : ""}${h.variancePct.toFixed(2)}%`,
      ],
      idx % 2 === 0,
      [undefined, undefined, undefined, varColor],
    );
  });

  return { ...c, y: c.y + 6 };
}

function buildBreakevenSection(
  ctx: SectionCtx,
  breakevenList: BreakevenResult[],
  waqfNames?: Record<string, string>,
): SectionCtx {
  let c = drawSectionHeader(ctx, "Section 7 — Breakeven Analysis");

  if (breakevenList.length === 0) {
    c.doc.setFontSize(8);
    c.doc.setFont("helvetica", "italic");
    setTextColor(c.doc, C_MUTED);
    c.doc.text("No breakeven data available.", 18, c.y + 5);
    return { ...c, y: c.y + 12 };
  }

  const cols: ColDef[] = [
    { header: "Waqf Name", width: 52 },
    { header: "Required Yield %", width: 40, align: "right" },
    { header: "Gap to Conservative", width: 46, align: "right" },
    { header: "Gap to Moderate", width: 42, align: "right" },
    { header: "Gap to Aggressive", width: 44, align: "right" },
  ];

  c = drawTableHeaders(c, cols);

  breakevenList.forEach((b, idx) => {
    const waqfName = waqfNames?.[String(idx)] ?? `Waqf ${idx + 1}`;
    c = drawTableRow(
      c,
      cols,
      [
        waqfName,
        `${b.breakevenYieldPct.toFixed(2)}%`,
        `${b.gapToConservativePct >= 0 ? "+" : ""}${b.gapToConservativePct.toFixed(2)}%`,
        `${b.gapToModeratePct >= 0 ? "+" : ""}${b.gapToModeratePct.toFixed(2)}%`,
        `${b.gapToAggressivePct >= 0 ? "+" : ""}${b.gapToAggressivePct.toFixed(2)}%`,
      ],
      idx % 2 === 0,
      [C_GREEN, C_GOLD, undefined, undefined, C_TEAL],
    );
  });

  // Operational cost note
  const first = breakevenList[0];
  if (first) {
    c = checkPageBreak(c, 16);
    c.doc.setFontSize(7.5);
    c.doc.setFont("helvetica", "italic");
    setTextColor(c.doc, C_MUTED);
    c.doc.text(
      `Operational costs: ₦${fmtN(first.annualOperationalCost)} · Beneficiary distributions: ₦${fmtN(first.annualBeneficiaryDist)} · Shortfall: ₦${fmtN(first.shortfallAmount)}`,
      18,
      c.y + 5,
    );
    c = { ...c, y: c.y + 10 };
  }

  return { ...c, y: c.y + 6 };
}

// ─── PDF Generation ───────────────────────────────────────────────────────────

export async function generateForecastPDF(
  scope: "aggregate" | "individual",
  data: ForecastExportData,
  waqfName?: string,
): Promise<void> {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // We use a 2-pass approach: first pass to count pages, second to render
  // For simplicity we render directly and patch page numbers after
  const forecast = scope === "aggregate" ? data.aggregate : data.waqfForecast;

  // Cover page
  drawGeometricBorder(doc, pageW);

  // Main title block
  setFill(doc, C_GREEN);
  doc.rect(15, 18, pageW - 30, 20, "F");
  setFill(doc, C_GOLD);
  doc.rect(15, 38, pageW - 30, 1.5, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  setTextColor(doc, C_WHITE);
  doc.text("Programmable Waqf Protocol", pageW / 2, 29, { align: "center" });
  doc.setFontSize(12);
  doc.text("Yield Forecast Report", pageW / 2, 37, { align: "center" });

  // Subtitle box
  setFill(doc, "#f0fdf4");
  doc.rect(pageW / 2 - 60, 44, 120, 18, "F");
  setDrawColor(doc, C_GREEN);
  doc.setLineWidth(0.5);
  doc.rect(pageW / 2 - 60, 44, 120, 18, "S");

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  setTextColor(doc, C_TEXT);
  const scopeLabel =
    scope === "aggregate"
      ? "Scope: All Waqfs (Aggregate View)"
      : `Scope: ${waqfName ?? "Individual Waqf"}`;
  doc.text(scopeLabel, pageW / 2, 52, { align: "center" });
  doc.setFontSize(8);
  setTextColor(doc, C_MUTED);
  doc.text(`Generated: ${new Date().toLocaleString("en-GB")}`, pageW / 2, 58, {
    align: "center",
  });

  // Cover disclaimer
  doc.setFontSize(7.5);
  doc.setFont("helvetica", "italic");
  setTextColor(doc, C_MUTED);
  doc.text(
    "This forecast is based on historical data and admin-configured assumptions. Actual performance may differ.",
    pageW / 2,
    pageH - 12,
    { align: "center" },
  );

  // Sections — add new page per major section for clean layout
  doc.addPage();

  let ctx: SectionCtx = {
    doc,
    y: 36,
    pageW,
    pageH,
    scope,
    waqfName,
    pageNum: 2,
    totalPages: 10, // estimate; jsPDF doesn't support true total pages easily
  };

  drawPageHeader(doc, pageW, scope, waqfName, ctx.pageNum, ctx.totalPages);

  ctx = buildOverviewSection(ctx, forecast);

  ctx = checkPageBreak(ctx, 40);
  if (ctx.y > 40) {
    drawPageFooter(doc, pageW, pageH);
    doc.addPage();
    ctx.pageNum++;
    drawPageHeader(doc, pageW, scope, waqfName, ctx.pageNum, ctx.totalPages);
    ctx = { ...ctx, y: 36 };
  }

  ctx = buildSensitivitySection(ctx, data.sensitivity);

  drawPageFooter(doc, pageW, pageH);
  doc.addPage();
  ctx.pageNum++;
  drawPageHeader(doc, pageW, scope, waqfName, ctx.pageNum, ctx.totalPages);
  ctx = { ...ctx, y: 36 };

  ctx = buildWhatIfSection(ctx, data.whatIfScenarios);

  ctx = checkPageBreak(ctx, 40);
  ctx = buildCorpusSection(ctx, data.corpusPreservation);

  drawPageFooter(doc, pageW, pageH);
  doc.addPage();
  ctx.pageNum++;
  drawPageHeader(doc, pageW, scope, waqfName, ctx.pageNum, ctx.totalPages);
  ctx = { ...ctx, y: 36 };

  ctx = buildInstrumentSection(ctx, data.instrumentBreakdown);

  ctx = checkPageBreak(ctx, 40);
  ctx = buildHistoricalSection(ctx, data.historicalComparison);

  drawPageFooter(doc, pageW, pageH);
  doc.addPage();
  ctx.pageNum++;
  drawPageHeader(doc, pageW, scope, waqfName, ctx.pageNum, ctx.totalPages);
  ctx = { ...ctx, y: 36 };

  ctx = buildBreakevenSection(ctx, data.breakeven, data.waqfNames);

  drawPageFooter(doc, pageW, pageH);

  const dateStr = todayISO();
  const scopePart =
    scope === "aggregate" ? "Aggregate" : safeFilename(waqfName ?? "Waqf");
  doc.save(`WaqfForecastReport_${scopePart}_${dateStr}.pdf`);
}

// ─── CSV Generation ───────────────────────────────────────────────────────────

function csvEscape(val: string | number): string {
  const str = String(val);
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function csvRow(cells: (string | number)[]): string {
  return cells.map(csvEscape).join(",");
}

export function generateForecastCSV(
  scope: "aggregate" | "individual",
  data: ForecastExportData,
  waqfName?: string,
): void {
  const dateStr = todayISO();
  const scopeLabel =
    scope === "aggregate" ? "Aggregate" : (waqfName ?? "Individual Waqf");
  const rows: string[] = [];

  // ── Metadata header ────────────────────────────────────────────────────────
  rows.push("# Programmable Waqf Protocol - Yield Forecast Report");
  rows.push(`# Export Date: ${dateStr}`);
  rows.push(`# Scope: ${scopeLabel}`);
  rows.push(
    "# Disclaimer: This forecast is based on historical data and admin-configured assumptions. Actual performance may differ.",
  );
  rows.push("");

  const forecast = scope === "aggregate" ? data.aggregate : data.waqfForecast;

  // ── Section: Overview ──────────────────────────────────────────────────────
  rows.push("# Overview");
  rows.push(
    csvRow([
      "Scenario",
      "Annual Yield %",
      "10-Yr Total Yield (NGN)",
      "25-Yr Total Yield (NGN)",
      "Corpus Value Yr10 (NGN)",
    ]),
  );

  if (forecast) {
    const yr10 = forecast.dataPoints[9];
    const total25C = forecast.dataPoints.reduce(
      (s, p) => s + p.conservativeYield,
      BigInt(0),
    );
    const total25M = forecast.dataPoints.reduce(
      (s, p) => s + p.moderateYield,
      BigInt(0),
    );
    const total25A = forecast.dataPoints.reduce(
      (s, p) => s + p.aggressiveYield,
      BigInt(0),
    );

    rows.push(
      csvRow([
        "Conservative",
        forecast.conservativeAnnualPct.toFixed(2),
        String(yr10?.conservativeYield ?? 0),
        String(total25C),
        String(yr10?.corpusValue ?? 0),
      ]),
    );
    rows.push(
      csvRow([
        "Moderate",
        forecast.moderateAnnualPct.toFixed(2),
        String(yr10?.moderateYield ?? 0),
        String(total25M),
        String(yr10?.corpusValue ?? 0),
      ]),
    );
    rows.push(
      csvRow([
        "Aggressive",
        forecast.aggressiveAnnualPct.toFixed(2),
        String(yr10?.aggressiveYield ?? 0),
        String(total25A),
        String(forecast.dataPoints[24]?.corpusValue ?? 0),
      ]),
    );
  }
  rows.push("");

  // ── Section: Sensitivity Analysis ─────────────────────────────────────────
  rows.push("# Sensitivity Analysis");
  rows.push(
    csvRow(["Instrument", "Yield Delta %", "10-Yr Corpus Impact", "Impact %"]),
  );
  for (const s of data.sensitivity) {
    rows.push(
      csvRow([
        String(s.instrument),
        s.yieldDelta > 0 ? `+${s.yieldDelta}` : String(s.yieldDelta),
        s.corpusImpact10yr,
        s.corpusImpactPct.toFixed(2),
      ]),
    );
  }
  rows.push("");

  // ── Section: What-If Scenarios ─────────────────────────────────────────────
  rows.push("# What-If Scenarios");
  rows.push(
    csvRow([
      "Scenario Name",
      "Year",
      "Conservative Yield",
      "Moderate Yield",
      "Aggressive Yield",
    ]),
  );
  for (const scenario of data.whatIfScenarios) {
    const pts = scenario.forecast.dataPoints.slice(0, 10);
    for (const pt of pts) {
      rows.push(
        csvRow([
          scenario.name,
          String(Number(pt.year)),
          String(pt.conservativeYield),
          String(pt.moderateYield),
          String(pt.aggressiveYield),
        ]),
      );
    }
  }
  rows.push("");

  // ── Section: Corpus Preservation ──────────────────────────────────────────
  rows.push("# Corpus Preservation");
  rows.push(
    csvRow([
      "Scenario",
      "Min Corpus",
      "Max Corpus",
      "Preservation %",
      "Erosion Risk %",
    ]),
  );
  for (const m of data.corpusPreservation) {
    rows.push(
      csvRow([
        getScenarioLabel(m.scenario),
        m.minCorpus.toFixed(0),
        m.maxCorpus.toFixed(0),
        m.preservationProbabilityPct.toFixed(1),
        m.erosionRiskPct.toFixed(1),
      ]),
    );
  }
  rows.push("");

  // ── Section: Instrument Breakdown ─────────────────────────────────────────
  rows.push("# Instrument Breakdown");
  rows.push(
    csvRow([
      "Instrument",
      "Allocation %",
      "25-Yr Cumulative Yield",
      "% of Total Yield",
    ]),
  );
  const totalContrib = data.instrumentBreakdown.reduce(
    (s, b) => s + (b.annualContributions[0] ?? 0),
    0,
  );
  for (const b of data.instrumentBreakdown) {
    const allocPct =
      totalContrib > 0
        ? (((b.annualContributions[0] ?? 0) / totalContrib) * 100).toFixed(1)
        : "0.0";
    rows.push(
      csvRow([
        String(b.instrument),
        allocPct,
        b.cumulativeYield,
        b.pctOfTotalYield.toFixed(1),
      ]),
    );
  }
  rows.push("");

  // ── Section: Historical Comparison ────────────────────────────────────────
  rows.push("# Historical Comparison");
  rows.push(csvRow(["Year", "Actual Yield", "Forecasted Yield", "Variance %"]));
  for (const h of data.historicalComparison) {
    rows.push(
      csvRow([
        String(Number(h.year)),
        h.actualYield,
        h.forecastedYield,
        h.variancePct.toFixed(2),
      ]),
    );
  }
  rows.push("");

  // ── Section: Breakeven Analysis ────────────────────────────────────────────
  rows.push("# Breakeven Analysis");
  rows.push(
    csvRow([
      "Waqf Name",
      "Required Yield %",
      "Gap to Conservative",
      "Gap to Moderate",
      "Gap to Aggressive",
    ]),
  );
  data.breakeven.forEach((b, idx) => {
    const name = data.waqfNames?.[String(idx)] ?? `Waqf ${idx + 1}`;
    rows.push(
      csvRow([
        name,
        b.breakevenYieldPct.toFixed(2),
        b.gapToConservativePct.toFixed(2),
        b.gapToModeratePct.toFixed(2),
        b.gapToAggressivePct.toFixed(2),
      ]),
    );
  });
  rows.push("");

  // ── Download ───────────────────────────────────────────────────────────────
  const csvContent = rows.join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  const scopePart =
    scope === "aggregate" ? "Aggregate" : safeFilename(waqfName ?? "Waqf");
  anchor.href = url;
  anchor.download = `WaqfForecastReport_${scopePart}_${dateStr}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
