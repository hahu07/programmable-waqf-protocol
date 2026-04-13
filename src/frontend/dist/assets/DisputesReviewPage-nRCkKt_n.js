import { r as reactExports, z as DisputeStatus, j as jsxRuntimeExports, G as DisputeDecision, b as ue } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { I as Input } from "./input-BIbW73hK.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { T as Textarea } from "./textarea-DN6e-g49.js";
import { E as EmptyState } from "./EmptyState-DRpe8M3b.js";
import { L as Layout, d as Scale, b as TriangleAlert } from "./Layout-Bty2-QRa.js";
import { b as useAllDisputesQuery, c as useReviewDisputeAdmin } from "./useDisputes-DLxje11A.js";
import { C as Clock } from "./clock-Ce7VK6Hr.js";
import { S as Search } from "./search-BdbgBu5N.js";
import { C as CircleCheck } from "./circle-check-Cp1A7dip.js";
import { C as CircleX } from "./circle-x-CvBaRe9y.js";
import { c as createLucideIcon, S as Shield } from "./x-BokeXKHc.js";
import { a as ChevronUp, C as ChevronDown } from "./chevron-up-DNiBIG-X.js";
import { G as Gavel } from "./gavel-CuFpBvET.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }],
  ["path", { d: "M12 7v6", key: "lw1j43" }],
  ["path", { d: "M9 10h6", key: "9gxzsh" }]
];
const MessageSquarePlus = createLucideIcon("message-square-plus", __iconNode);
function fakeP(s) {
  return {
    toText: () => s,
    isAnonymous: () => false,
    toUint8Array: () => new Uint8Array(),
    compareTo: () => "eq",
    toJSON: () => s,
    toString: () => s
  };
}
function buildSampleDisputes() {
  const NOW = BigInt(Date.now()) * BigInt(1e6);
  const DAY = BigInt(864e11);
  return [
    {
      id: BigInt(1),
      status: DisputeStatus.Open,
      title: "Unfair Yield Distribution Allocation",
      description: "Co-donor Ahmad Al-Farouq disputes the current yield distribution formula, claiming it does not reflect his proportional contribution of 60% to the joint waqf corpus. The formula applied appears to distribute yield equally, contrary to the original co-donor agreement.",
      evidence: "Original co-donor agreement dated 15 March 2023, ledger entries showing individual contributions, signed deed of endowment with distribution schedule.",
      raisedBy: fakeP("aaaaa-aa"),
      waqfId: BigInt(2),
      createdAt: NOW - DAY * BigInt(2),
      updatedAt: NOW - DAY * BigInt(2),
      mediationNotes: void 0,
      rulingNotes: void 0,
      rulingBy: void 0
    },
    {
      id: BigInt(2),
      status: DisputeStatus.UnderReview,
      title: "Investment Instrument Objection — Musharakah Venture",
      description: "Co-donor Mariam Suleiman objects to the allocation of 25% of the joint corpus to the Musharakah Venture instrument on grounds that it was not unanimously agreed upon. She contends that any allocation above 15% to equity-linked instruments requires full co-donor consensus.",
      evidence: "Joint Investment Policy document (Clause 4.3), email correspondence with trustee dated 10 January 2024, previous board meeting minutes.",
      raisedBy: fakeP("bbbbb-bb"),
      waqfId: BigInt(2),
      createdAt: NOW - DAY * BigInt(6),
      updatedAt: NOW - DAY * BigInt(4),
      mediationNotes: "Initial review completed. Trustee has been contacted for clarification on the investment approval process. Awaiting their formal response before proposing mediation terms.",
      rulingNotes: void 0,
      rulingBy: void 0
    },
    {
      id: BigInt(3),
      status: DisputeStatus.Mediation,
      title: "Cause Allocation Change Without Consent",
      description: "Co-donor Ibrahim Hassan disputes a unilateral change to the cause allocation that redirected 10% of yield from Al-Noor Education to the newly created Baitul Shifa Healthcare cause. This change was made without consulting all co-donors.",
      evidence: "Cause allocation history screenshot, original waqf deed specifying education as primary cause, trustee communication log.",
      raisedBy: fakeP("ccccc-cc"),
      waqfId: BigInt(3),
      createdAt: NOW - DAY * BigInt(14),
      updatedAt: NOW - DAY * BigInt(3),
      mediationNotes: "Mediation session held on 5 April 2026. Both parties presented their positions. The trustee acknowledged the procedural gap and proposed restoring the original allocation pending a formal co-donor vote. Co-donor Ibrahim has conditionally accepted; awaiting written confirmation.",
      rulingNotes: void 0,
      rulingBy: void 0
    },
    {
      id: BigInt(4),
      status: DisputeStatus.Escalated,
      title: "Corpus Withdrawal Request — Policy Violation Alleged",
      description: "Co-donor Fatimah Okonkwo alleges that a recent partial corpus withdrawal of NGN 5,000,000 violates the irrevocability clause of the Joint Waqf deed. She is requesting the amount be returned to the corpus and the action be formally reversed.",
      evidence: "Waqf deed irrevocability clause (Section 2.1), transaction record showing the withdrawal, correspondence from trustee providing justification.",
      raisedBy: fakeP("dddddd-dd"),
      waqfId: BigInt(3),
      createdAt: NOW - DAY * BigInt(21),
      updatedAt: NOW - DAY * BigInt(7),
      mediationNotes: "Admin mediation was attempted but co-donor rejected the proposed resolution. Matter has been formally escalated to the Shariah Board for a binding ruling on the Waqf irrevocability principle.",
      rulingNotes: void 0,
      rulingBy: void 0
    },
    {
      id: BigInt(5),
      status: DisputeStatus.Resolved,
      title: "Beneficiary Eligibility Criteria Amendment",
      description: "Co-donor Yusuf Adeyemi disputed the amendment to beneficiary eligibility criteria that narrowed the qualifying age range from 18–60 to 25–55, thereby excluding some existing beneficiaries.",
      evidence: "Original and amended beneficiary eligibility policy, list of affected beneficiaries, trustee communication records.",
      raisedBy: fakeP("eeeee-ee"),
      waqfId: BigInt(2),
      createdAt: NOW - DAY * BigInt(45),
      updatedAt: NOW - DAY * BigInt(10),
      mediationNotes: "Trustee agreed to grandfather existing beneficiaries who were enrolled under the previous criteria. New criteria will apply only to future applicants.",
      rulingNotes: void 0,
      rulingBy: void 0
    },
    {
      id: BigInt(6),
      status: DisputeStatus.Closed,
      title: "Duplicate Contribution Record Dispute",
      description: "Co-donor Bilal Umar raised a concern about a duplicate entry in the contribution ledger showing an additional NGN 200,000 contribution that was not made.",
      evidence: "Bank statement for the relevant period, waqf contribution ledger extract.",
      raisedBy: fakeP("ffffff-ff"),
      waqfId: BigInt(2),
      createdAt: NOW - DAY * BigInt(60),
      updatedAt: NOW - DAY * BigInt(30),
      mediationNotes: "Ledger review confirmed the entry was a data import error. Duplicate record removed. Corpus balance corrected.",
      rulingNotes: void 0,
      rulingBy: void 0
    }
  ];
}
const WAQF_NAMES = {
  "1": "Al-Noor Education Waqf",
  "2": "Baitul Rahma Joint Waqf",
  "3": "Taqwa Community Joint Waqf"
};
const DONOR_NAMES = {
  "aaaaa-aa": "Ahmad Al-Farouq",
  "bbbbb-bb": "Mariam Suleiman",
  "ccccc-cc": "Ibrahim Hassan",
  "dddddd-dd": "Fatimah Okonkwo",
  "eeeee-ee": "Yusuf Adeyemi",
  "ffffff-ff": "Bilal Umar"
};
const STATUS_CONFIG = {
  [DisputeStatus.Open]: {
    label: "Open",
    badgeClass: "bg-yellow-50 text-yellow-700 border-yellow-300",
    icon: Clock,
    filterLabel: "Open"
  },
  [DisputeStatus.UnderReview]: {
    label: "Under Review",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    icon: Search,
    filterLabel: "Under Review"
  },
  [DisputeStatus.Mediation]: {
    label: "Mediation",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    icon: MessageSquarePlus,
    filterLabel: "Mediation"
  },
  [DisputeStatus.Escalated]: {
    label: "Escalated",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    icon: TriangleAlert,
    filterLabel: "Escalated"
  },
  [DisputeStatus.Resolved]: {
    label: "Resolved",
    badgeClass: "bg-green-50 text-green-700 border-green-200",
    icon: CircleCheck,
    filterLabel: "Resolved"
  },
  [DisputeStatus.Closed]: {
    label: "Closed",
    badgeClass: "bg-muted text-muted-foreground border-border",
    icon: CircleX,
    filterLabel: "Closed"
  }
};
function StatCard({ label, count, colorClass, icon: Icon }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `rounded-xl border p-4 flex items-center gap-3 ${colorClass}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold leading-tight", children: count }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium opacity-80", children: label })
        ] })
      ]
    }
  );
}
function DisputeCard({ dispute, onAction, isPending }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const [activeAction, setActiveAction] = reactExports.useState(null);
  const [noteText, setNoteText] = reactExports.useState("");
  const cfg = STATUS_CONFIG[dispute.status];
  const Icon = cfg.icon;
  const waqfName = WAQF_NAMES[dispute.waqfId.toString()] ?? `Waqf #${dispute.waqfId.toString()}`;
  const raisedByText = dispute.raisedBy.toText();
  const donorName = DONOR_NAMES[raisedByText] ?? `${raisedByText.slice(0, 12)}…`;
  const createdDate = new Date(
    Number(dispute.createdAt / BigInt(1e6))
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
  async function handleConfirm() {
    if (!activeAction) return;
    const decision = activeAction === "resolve" ? DisputeDecision.Resolve : DisputeDecision.Escalate;
    await onAction(dispute.id, decision, noteText);
    setActiveAction(null);
    setNoteText("");
  }
  async function handleAcknowledge() {
    await onAction(dispute.id, DisputeDecision.Acknowledge, "");
  }
  const isReadOnly = dispute.status === DisputeStatus.Escalated || dispute.status === DisputeStatus.Resolved || dispute.status === DisputeStatus.Closed;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border border-border bg-card shadow-sm overflow-hidden",
      "data-ocid": "dispute-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground line-clamp-2 leading-snug", children: dispute.title }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: `status-badge text-xs flex-shrink-0 border ${cfg.badgeClass}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3 w-3 mr-1" }),
                  cfg.label
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-yellow-300 bg-yellow-50 text-[#f59e0b] font-medium", children: waqfName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: donorName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: createdDate })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: dispute.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setExpanded((v) => !v),
              className: "flex items-center gap-1 text-xs text-primary font-medium hover:underline transition-smooth",
              "data-ocid": "dispute-expand-toggle",
              "aria-expanded": expanded,
              children: [
                expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3.5 w-3.5" }),
                expanded ? "Collapse" : "View details"
              ]
            }
          )
        ] }),
        expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-muted/20 p-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-1 uppercase tracking-wide", children: "Full Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: dispute.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-1 uppercase tracking-wide", children: "Evidence Submitted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed arabesque-border", children: dispute.evidence })
          ] }),
          dispute.mediationNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-1 uppercase tracking-wide", children: "Mediation Notes" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed bg-primary/5 border border-primary/20 rounded-lg px-3 py-2", children: dispute.mediationNotes })
          ] }),
          dispute.rulingNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-foreground mb-1 uppercase tracking-wide", children: "Shariah Board Ruling" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed bg-accent/5 border border-accent/20 rounded-lg px-3 py-2", children: dispute.rulingNotes })
          ] }),
          !isReadOnly && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-1 border-t border-border space-y-3", children: [
            dispute.status === DisputeStatus.Open && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                size: "sm",
                variant: "outline",
                className: "w-full text-xs",
                onClick: handleAcknowledge,
                disabled: isPending,
                "data-ocid": "dispute-acknowledge-btn",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3.5 w-3.5 mr-1.5" }),
                  "Acknowledge — Begin Review"
                ]
              }
            ),
            (dispute.status === DisputeStatus.UnderReview || dispute.status === DisputeStatus.Mediation) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  className: "flex-1 text-xs bg-primary text-primary-foreground",
                  onClick: () => setActiveAction(
                    activeAction === "resolve" ? null : "resolve"
                  ),
                  "data-ocid": "dispute-resolve-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Gavel, { className: "h-3.5 w-3.5 mr-1.5" }),
                    dispute.status === DisputeStatus.UnderReview ? "Add Notes & Resolve" : "Mark Resolved"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "sm",
                  variant: "outline",
                  className: "flex-1 text-xs border-red-200 text-red-700 hover:bg-red-50",
                  onClick: () => setActiveAction(
                    activeAction === "escalate" ? null : "escalate"
                  ),
                  "data-ocid": "dispute-escalate-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3.5 w-3.5 mr-1.5" }),
                    "Escalate to Shariah Board"
                  ]
                }
              )
            ] }),
            activeAction && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 animate-in fade-in slide-in-from-top-2 duration-200", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  placeholder: activeAction === "resolve" ? "Add mediation notes and resolution summary…" : "State grounds for escalation to Shariah Board…",
                  value: noteText,
                  onChange: (e) => setNoteText(e.target.value),
                  className: "text-xs min-h-[80px] resize-none",
                  "data-ocid": "dispute-note-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    className: `flex-1 text-xs ${activeAction === "resolve" ? "bg-primary text-primary-foreground" : "bg-red-600 text-white hover:bg-red-700"}`,
                    onClick: handleConfirm,
                    disabled: isPending || !noteText.trim(),
                    "data-ocid": "dispute-confirm-btn",
                    children: isPending ? "Submitting…" : activeAction === "resolve" ? "Confirm Resolution" : "Confirm Escalation"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "text-xs",
                    onClick: () => {
                      setActiveAction(null);
                      setNoteText("");
                    },
                    children: "Cancel"
                  }
                )
              ] })
            ] })
          ] }),
          dispute.status === DisputeStatus.Escalated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-3.5 w-3.5 flex-shrink-0" }),
            "Awaiting Shariah Board ruling — no further admin action required"
          ] }),
          dispute.status === DisputeStatus.Resolved && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5 flex-shrink-0" }),
            "Dispute resolved"
          ] }),
          dispute.status === DisputeStatus.Closed && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded-lg border border-border bg-muted px-3 py-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5 flex-shrink-0" }),
            "Dispute closed"
          ] })
        ] })
      ]
    }
  );
}
const FILTER_OPTIONS = [
  { value: "All", label: "All" },
  { value: DisputeStatus.Open, label: "Open" },
  { value: DisputeStatus.UnderReview, label: "Under Review" },
  { value: DisputeStatus.Mediation, label: "Mediation" },
  { value: DisputeStatus.Escalated, label: "Escalated" },
  { value: DisputeStatus.Resolved, label: "Resolved" },
  { value: DisputeStatus.Closed, label: "Closed" }
];
function AdminDisputesReviewPage() {
  const { data: liveDisputes, isLoading } = useAllDisputesQuery();
  const reviewDispute = useReviewDisputeAdmin();
  const [statusFilter, setStatusFilter] = reactExports.useState("All");
  const [searchQuery, setSearchQuery] = reactExports.useState("");
  const disputes = (liveDisputes == null ? void 0 : liveDisputes.length) ? liveDisputes : buildSampleDisputes();
  const counts = {
    open: disputes.filter((d) => d.status === DisputeStatus.Open).length,
    underReview: disputes.filter((d) => d.status === DisputeStatus.UnderReview).length,
    escalated: disputes.filter((d) => d.status === DisputeStatus.Escalated).length,
    resolved: disputes.filter(
      (d) => d.status === DisputeStatus.Resolved || d.status === DisputeStatus.Closed
    ).length
  };
  const filtered = disputes.filter((d) => {
    const matchesStatus = statusFilter === "All" || d.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const waqfName = (WAQF_NAMES[d.waqfId.toString()] ?? "").toLowerCase();
    const matchesSearch = !q || d.title.toLowerCase().includes(q) || waqfName.includes(q);
    return matchesStatus && matchesSearch;
  });
  async function handleAction(id, decision, notes) {
    try {
      await reviewDispute.mutateAsync({ disputeId: id, decision, notes });
      const label = {
        [DisputeDecision.Acknowledge]: "acknowledged",
        [DisputeDecision.Mediate]: "moved to mediation",
        [DisputeDecision.Escalate]: "escalated to Shariah Board",
        [DisputeDecision.Resolve]: "resolved",
        [DisputeDecision.Close]: "closed"
      };
      ue.success(`Dispute ${label[decision]}`, {
        description: "The audit trail has been updated."
      });
    } catch {
      ue.error("Action failed", { description: "Please try again." });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Dispute Mediation Queue",
      subtitle: "Joint Waqf co-donor dispute management",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2.5 geometric-accent-star", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Scale, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Dispute Mediation Queue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Review, mediate, and resolve co-donor disputes for Joint Waqf structures" })
          ] }),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "ml-auto border-primary/30 text-primary bg-primary/5 text-sm",
              "data-ocid": "disputes-total-badge",
              children: [
                disputes.length,
                " total"
              ]
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-2 md:grid-cols-4 gap-3",
            "data-ocid": "disputes-stats-bar",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Open",
                  count: counts.open,
                  colorClass: "bg-yellow-50 border-yellow-200 text-yellow-700",
                  icon: Clock
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Under Review",
                  count: counts.underReview,
                  colorClass: "bg-blue-50 border-blue-200 text-blue-700",
                  icon: Search
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Escalated",
                  count: counts.escalated,
                  colorClass: "bg-red-50 border-red-200 text-red-700",
                  icon: TriangleAlert
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Resolved / Closed",
                  count: counts.resolved,
                  colorClass: "bg-green-50 border-green-200 text-green-700",
                  icon: CircleCheck
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col sm:flex-row gap-3",
            "data-ocid": "disputes-filter-bar",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: FILTER_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setStatusFilter(opt.value),
                  className: `px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border ${statusFilter === opt.value ? "bg-primary text-primary-foreground border-primary" : "bg-muted/40 text-muted-foreground border-border hover:bg-muted"}`,
                  "data-ocid": `filter-${opt.value.toLowerCase()}`,
                  children: opt.label
                },
                opt.value
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative sm:ml-auto sm:w-56", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "Search by title or waqf…",
                    value: searchQuery,
                    onChange: (e) => setSearchQuery(e.target.value),
                    className: "pl-8 text-xs h-8",
                    "data-ocid": "disputes-search-input"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "geometric-divider" }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full rounded-xl" }, i)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: Scale,
            title: "No disputes to review",
            description: "No disputes match your current filters. New co-donor disputes from Joint Waqf structures will appear here.",
            "data-ocid": "disputes-empty-state"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
            "data-ocid": "disputes-list",
            children: filtered.map((dispute) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              DisputeCard,
              {
                dispute,
                onAction: handleAction,
                isPending: reviewDispute.isPending
              },
              dispute.id.toString()
            ))
          }
        )
      ] })
    }
  );
}
export {
  AdminDisputesReviewPage as default
};
