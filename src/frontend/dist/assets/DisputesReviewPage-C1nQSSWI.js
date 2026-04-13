import { z as DisputeStatus, j as jsxRuntimeExports, G as DisputeDecision, b as ue, r as reactExports } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-B63pxnC9.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { E as EmptyState } from "./EmptyState-DRpe8M3b.js";
import { L as Layout, d as Scale, e as ScrollText, B as BookOpen } from "./Layout-Bty2-QRa.js";
import { d as useListDisputes, e as useReviewDisputeShariah } from "./useDisputes-DLxje11A.js";
import { c as createLucideIcon } from "./x-BokeXKHc.js";
import { U as User } from "./user-D4RUTJhY.js";
import { C as Calendar } from "./calendar-DnrIl2i_.js";
import { G as Gavel } from "./gavel-CuFpBvET.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as CircleX } from "./circle-x-CvBaRe9y.js";
import "./index-C18hCNjy.js";
import "./index-DfeCb--O.js";
import "./index-DfaodXJo.js";
import "./index-DyAPvYuF.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "M12 8v4", key: "1got3b" }],
  ["path", { d: "M12 16h.01", key: "1drbdi" }]
];
const ShieldAlert = createLucideIcon("shield-alert", __iconNode);
function makePrincipal(s) {
  return {
    toText: () => s,
    isAnonymous: () => false,
    toUint8Array: () => new Uint8Array(),
    compareTo: () => "eq",
    toJSON: () => s,
    toString: () => s
  };
}
const NOW = BigInt(Date.now()) * BigInt(1e6);
const DAY = BigInt(864e11);
const SAMPLE_ESCALATED = [
  {
    id: BigInt(101),
    waqfId: BigInt(3),
    raisedBy: makePrincipal("aaaaa-aa"),
    title: "Investment Instrument Objection",
    description: "Co-donor Hamza Al-Farsi objects to the unilateral selection of Musharakah ventures as the primary instrument, which falls outside the agreed conservative risk profile stipulated in the original waqf deed (Section 4.3). The current allocation contradicts the explicit written agreement signed by all co-donors at waqf inception.",
    evidence: "Original waqf deed (Muharram 1446), signed investment policy document, email correspondence dated 14 Safar 1446, and independent Shariah finance advisory opinion.",
    status: DisputeStatus.Escalated,
    mediationNotes: "Admin reviewed the original deed and attempted mediation over two sessions. Both parties remain in disagreement over interpretation of 'conservative risk profile'. No consensus reached. Escalating to Shariah Board for binding adjudication.",
    createdAt: NOW - DAY * BigInt(21),
    updatedAt: NOW - DAY * BigInt(4)
  },
  {
    id: BigInt(102),
    waqfId: BigInt(5),
    raisedBy: makePrincipal("bbbbb-bb"),
    title: "Yield Allocation Percentage Dispute",
    description: "Co-donor Maryam Usman disputes the allocation of 70% of quarterly yield to Cause #3 (Orphan Care Fund), arguing the original agreement capped cause allocations at 50% per cause. She asserts the additional 20% should be reinvested into the corpus to preserve the waqf's perpetual character.",
    evidence: "Signed co-donor agreement (Rajab 1445), waqf registration certificate, two prior yield distribution records showing the 50% cap was respected, and a legal opinion from an Islamic finance jurist.",
    status: DisputeStatus.Escalated,
    mediationNotes: "Admin attempted mediation and reviewed cause allocation records. Disputing co-donor and trustee interpret the clause differently. Admin was unable to reach a binding interpretation. Shariah Board ruling required on the correct interpretation of the 50% cap clause.",
    createdAt: NOW - DAY * BigInt(14),
    updatedAt: NOW - DAY * BigInt(2)
  }
];
const SAMPLE_HISTORY = [
  {
    id: BigInt(98),
    waqfId: BigInt(2),
    raisedBy: makePrincipal("ccccc-cc"),
    title: "Beneficiary Inclusion Objection",
    description: "Co-donor objected to inclusion of a new beneficiary family branch added by the trustee without full co-donor consent.",
    evidence: "Waqf deed, trustee communications, family registration document.",
    status: DisputeStatus.Resolved,
    mediationNotes: "Admin held two sessions with both parties. Trustee acknowledged the procedural gap.",
    rulingNotes: "The Shariah Board finds that beneficiary amendments require unanimous co-donor consent under the principles of *shura*. The trustee must obtain written consent before any beneficiary list modification. The newly added beneficiary branch is confirmed eligible pending co-donor ratification.",
    rulingBy: makePrincipal("ddddd-dd"),
    createdAt: NOW - DAY * BigInt(60),
    updatedAt: NOW - DAY * BigInt(45)
  },
  {
    id: BigInt(97),
    waqfId: BigInt(1),
    raisedBy: makePrincipal("eeeee-ee"),
    title: "Corpus Reinvestment Rate Disagreement",
    description: "Co-donor disputed the admin's decision to reinvest 100% of surplus yield back into the corpus without prior co-donor approval.",
    evidence: "Quarterly financial report, co-donor communication log.",
    status: DisputeStatus.Closed,
    mediationNotes: "Mediation unsuccessful — parties could not agree on rate.",
    rulingNotes: "The Shariah Board closes this dispute without resolution as the co-donor failed to provide the required Shariah-based evidence within the stipulated 30-day window. The matter is closed and may be re-raised with proper documentation.",
    rulingBy: makePrincipal("ddddd-dd"),
    createdAt: NOW - DAY * BigInt(90),
    updatedAt: NOW - DAY * BigInt(70)
  }
];
const WAQF_NAMES = {
  "1": "Al-Nur Education Waqf",
  "2": "Al-Rahma Family Waqf",
  "3": "Barakah Joint Ventures",
  "4": "Amanah Business Waqf",
  "5": "Al-Khair Community Waqf"
};
function waqfLabel(waqfId) {
  return WAQF_NAMES[waqfId.toString()] ?? `Waqf #${waqfId}`;
}
function formatDate(ts) {
  return new Date(Number(ts / BigInt(1e6))).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function DisputeStatusBadge({ status }) {
  const map = {
    [DisputeStatus.Open]: {
      label: "Open",
      className: "bg-muted text-muted-foreground border-border"
    },
    [DisputeStatus.UnderReview]: {
      label: "Under Review",
      className: "bg-accent/15 text-accent border-yellow-300"
    },
    [DisputeStatus.Mediation]: {
      label: "Mediation",
      className: "bg-accent/15 text-accent border-yellow-300"
    },
    [DisputeStatus.Escalated]: {
      label: "Escalated",
      className: "bg-destructive/10 text-destructive border-destructive/30"
    },
    [DisputeStatus.Resolved]: {
      label: "Resolved",
      className: "bg-primary/10 text-primary border-primary/30"
    },
    [DisputeStatus.Closed]: {
      label: "Closed",
      className: "bg-muted/60 text-muted-foreground border-border"
    }
  };
  const { label, className } = map[status] ?? map[DisputeStatus.Open];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${className}`,
      children: label
    }
  );
}
function EscalatedDisputeCard({
  dispute,
  isPending,
  onRuling
}) {
  const [rulingText, setRulingText] = reactExports.useState("");
  const [isSubmitting, setIsSubmitting] = reactExports.useState(false);
  async function handleDecision(decision) {
    if (!rulingText.trim()) {
      ue.error("Ruling required", {
        description: "You must provide a ruling and reasoning before issuing a decision."
      });
      return;
    }
    setIsSubmitting(true);
    try {
      await onRuling(dispute.id, decision, rulingText.trim());
    } finally {
      setIsSubmitting(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl border border-border bg-card shadow-sm overflow-hidden",
      "data-ocid": `shariah-dispute-card-${dispute.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative px-6 pt-5 pb-4 bg-gradient-to-r from-destructive/5 via-accent/5 to-transparent border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-3 right-4 opacity-20 pointer-events-none select-none text-[40px] text-[#f59e0b]",
              "aria-hidden": "true",
              children: "✦"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DisputeStatusBadge, { status: dispute.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "border-yellow-300 bg-yellow-50 text-[#f59e0b] text-xs font-semibold",
                children: waqfLabel(dispute.waqfId)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground leading-snug", children: dispute.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mt-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5" }),
              "Raised by: ",
              dispute.raisedBy.toText().slice(0, 12),
              "…"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5" }),
              "Escalated: ",
              formatDate(dispute.updatedAt)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-3.5 w-3.5" }),
              "Dispute #",
              dispute.id.toString()
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: "Dispute Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: dispute.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: "Supporting Evidence" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-muted/40 border border-border px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed italic", children: dispute.evidence }) })
          ] }),
          dispute.mediationNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollText, { className: "h-3.5 w-3.5" }),
              "Admin Mediation Notes"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 arabesque-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: dispute.mediationNotes }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "geometric-divider" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground uppercase tracking-wider mb-1 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Gavel, { className: "h-3.5 w-3.5 text-primary" }),
              "Ruling & Reasoning",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive ml-1", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "This ruling is binding and will be permanently recorded on the immutable audit trail." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                rows: 4,
                placeholder: "State your ruling clearly, citing relevant Shariah principles and the evidence reviewed. Your reasoning will be visible to all parties.",
                value: rulingText,
                onChange: (e) => setRulingText(e.target.value),
                className: "resize-none text-sm",
                "data-ocid": `ruling-textarea-${dispute.id}`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                className: "flex-1 min-w-[180px] bg-primary hover:bg-primary/90 text-primary-foreground gap-2",
                disabled: isPending || isSubmitting || !rulingText.trim(),
                onClick: () => handleDecision(DisputeDecision.Resolve),
                "data-ocid": `ruling-resolve-btn-${dispute.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                  "Issue Binding Ruling — Resolve"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                className: "flex-1 min-w-[160px] gap-2",
                disabled: isPending || isSubmitting || !rulingText.trim(),
                onClick: () => handleDecision(DisputeDecision.Close),
                "data-ocid": `ruling-close-btn-${dispute.id}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" }),
                  "Close Without Resolution"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function HistoryDisputeCard({ dispute }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-2xl border border-border bg-card shadow-sm overflow-hidden",
      "data-ocid": `shariah-history-card-${dispute.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative px-6 pt-5 pb-4 bg-muted/30 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-3 right-4 opacity-15 pointer-events-none select-none text-[36px] text-[#f59e0b]",
              "aria-hidden": "true",
              children: "✦"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-start gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DisputeStatusBadge, { status: dispute.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "border-yellow-300 bg-yellow-50 text-[#f59e0b] text-xs font-semibold",
                children: waqfLabel(dispute.waqfId)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-base text-foreground leading-snug", children: dispute.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 mt-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5" }),
              "Raised by: ",
              dispute.raisedBy.toText().slice(0, 12),
              "…"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5" }),
              "Filed: ",
              formatDate(dispute.createdAt)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1", children: "Dispute Summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed line-clamp-3", children: dispute.description })
          ] }),
          dispute.rulingNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-primary uppercase tracking-wider mb-2 flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Gavel, { className: "h-3.5 w-3.5" }),
              "Shariah Board Ruling"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg border border-primary/25 bg-primary/5 px-4 py-3 arabesque-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: dispute.rulingNotes }) })
          ] }),
          dispute.rulingBy && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-3 w-3" }),
            "Ruled by: ",
            dispute.rulingBy.toText().slice(0, 16),
            "…"
          ] })
        ] })
      ]
    }
  );
}
function DisputeCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pt-5 pb-4 border-b border-border space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-28 rounded-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 flex-1 rounded-md" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 flex-1 rounded-md" })
      ] })
    ] })
  ] });
}
function ShariahDisputesReviewPage() {
  const { data: escalatedData, isLoading: loadingEscalated } = useListDisputes(
    null,
    null,
    DisputeStatus.Escalated
  );
  const { data: resolvedData, isLoading: loadingResolved } = useListDisputes(
    null,
    null,
    DisputeStatus.Resolved
  );
  const { data: closedData, isLoading: loadingClosed } = useListDisputes(
    null,
    null,
    DisputeStatus.Closed
  );
  const reviewShariah = useReviewDisputeShariah();
  const escalated = escalatedData && escalatedData.length > 0 ? escalatedData.filter((d) => d.status === DisputeStatus.Escalated) : SAMPLE_ESCALATED;
  const history = [
    ...resolvedData ?? [],
    ...closedData ?? []
  ].filter(
    (d) => d.status === DisputeStatus.Resolved || d.status === DisputeStatus.Closed
  );
  const historyFinal = history.length > 0 ? history : SAMPLE_HISTORY;
  const loadingHistory = loadingResolved || loadingClosed;
  async function handleRuling(disputeId, decision, notes) {
    try {
      await reviewShariah.mutateAsync({ disputeId, decision, notes });
      const label = decision === DisputeDecision.Resolve ? "Binding ruling issued — dispute resolved" : "Dispute closed without resolution";
      ue.success(label, {
        description: decision === DisputeDecision.Resolve ? "The ruling has been recorded permanently on the audit trail." : "The dispute has been closed. Parties may re-raise with new evidence."
      });
    } catch {
      ue.error("Failed to issue ruling", {
        description: "An error occurred. Please try again."
      });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Dispute Arbitration",
      subtitle: "Shariah Board — escalated co-donor dispute queue",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6 max-w-5xl mx-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden border border-border bg-card shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none select-none opacity-[0.04]",
              "aria-hidden": "true",
              style: {
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpolygon points='30,4 36,18 51,18 40,27 44,42 30,34 16,42 20,27 9,18 24,18' fill='%23f59e0b'/%3E%3C/svg%3E")`,
                backgroundSize: "60px 60px"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative px-6 py-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl bg-primary/10 border border-primary/25 p-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-6 w-6 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground leading-tight", children: "Dispute Arbitration" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-24 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f59e0b]/30 mt-1" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground leading-relaxed max-w-2xl", children: [
              "As the Shariah Board, you are the",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "final arbitrator" }),
              " for unresolved co-donor disputes. Your ruling is binding and will be recorded on the",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "immutable audit trail" }),
              ". All decisions must be grounded in Shariah principles and the evidence presented by the disputing parties."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "queue", "data-ocid": "shariah-disputes-tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "bg-muted/40 border border-border rounded-xl p-1 gap-1 w-full sm:w-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "queue",
                className: "rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm flex items-center gap-2",
                "data-ocid": "tab-escalated-queue",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "h-4 w-4" }),
                  "Arbitration Queue",
                  !loadingEscalated && escalated.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-1 h-5 px-1.5 bg-destructive text-destructive-foreground text-[10px]", children: escalated.length })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "history",
                className: "rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm flex items-center gap-2",
                "data-ocid": "tab-disputes-history",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ScrollText, { className: "h-4 w-4" }),
                  "Ruling History"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "queue", className: "mt-4 space-y-4", children: loadingEscalated ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DisputeCardSkeleton, {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx(DisputeCardSkeleton, {})
          ] }) : escalated.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: Scale,
              title: "No escalated disputes awaiting review",
              description: "All co-donor disputes are currently being handled at the admin mediation level. Disputes escalated to the Shariah Board will appear here.",
              className: "py-20"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "space-y-4",
              "data-ocid": "shariah-disputes-escalated-list",
              children: escalated.map((dispute) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                EscalatedDisputeCard,
                {
                  dispute,
                  isPending: reviewShariah.isPending,
                  onRuling: handleRuling
                },
                dispute.id.toString()
              ))
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "history", className: "mt-4 space-y-4", children: loadingHistory ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DisputeCardSkeleton, {}) }) : historyFinal.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: ScrollText,
              title: "No ruling history yet",
              description: "Disputes resolved or closed by the Shariah Board will appear here for reference.",
              className: "py-20"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "space-y-4",
              "data-ocid": "shariah-disputes-history-list",
              children: historyFinal.map((dispute) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                HistoryDisputeCard,
                {
                  dispute
                },
                dispute.id.toString()
              ))
            }
          ) })
        ] })
      ] })
    }
  );
}
export {
  ShariahDisputesReviewPage as default
};
