import { j as jsxRuntimeExports, C as Currency, k as CauseCategory, r as reactExports, i as CauseStatus, b as ue } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-qKIuzWMM.js";
import { I as Input } from "./input-BIbW73hK.js";
import { E as EmptyState } from "./EmptyState-DRpe8M3b.js";
import { B as BookOpen, h as ClipboardCheck, L as Layout } from "./Layout-Bty2-QRa.js";
import { B as Button } from "./button-BAs3XvyD.js";
import { S as StatusBadge } from "./StatusBadge-BgRTK3xg.js";
import { c as createLucideIcon } from "./x-BokeXKHc.js";
import { C as Calendar } from "./calendar-DnrIl2i_.js";
import { R as ReviewModal } from "./ReviewModal-BZAAIcGu.js";
import { d as useApproveCause, e as useRejectCause } from "./useCauses-CcHQvGxf.js";
import { h as usePendingApprovals } from "./useWaqfs-mm6f_p4O.js";
import { a as generateSampleCauses } from "./sampleData-Dwlfrh5p.js";
import { S as Search } from "./search-BdbgBu5N.js";
import "./label-BC6NFawe.js";
import "./separator-Du7EKTTi.js";
import "./circle-check-Cp1A7dip.js";
import "./circle-x-CvBaRe9y.js";
import "./circle-check-big-DEMeMKkC.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode);
function formatCurrency(amount, currency) {
  const n = Number(amount);
  const symbols = {
    [Currency.NGN]: "₦",
    [Currency.USD]: "$",
    [Currency.GBP]: "£",
    [Currency.EUR]: "€"
  };
  if (n >= 1e6)
    return `${symbols[currency]}${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${symbols[currency]}${(n / 1e3).toFixed(0)}K`;
  return `${symbols[currency]}${n.toLocaleString()}`;
}
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
const CATEGORY_LABELS = {
  [CauseCategory.Education]: "Education",
  [CauseCategory.Healthcare]: "Healthcare",
  [CauseCategory.SMEFinancing]: "SME Financing",
  [CauseCategory.Other]: "Other"
};
function CausePendingCard({ cause, onReview }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border-2 border-accent/30 bg-card p-5 hover:border-accent/50 hover:shadow-md transition-smooth geometric-accent-star space-y-4",
      "data-ocid": "pending-cause-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-wrap mb-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "text-xs bg-primary/10 text-primary border-primary/30 flex-shrink-0",
                  children: "Cause"
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm text-foreground truncate", children: cause.name })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: cause.status, className: "flex-shrink-0" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed arabesque-border", children: cause.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-y-1.5 gap-x-4 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-xs border-primary/30 text-primary",
              children: CATEGORY_LABELS[cause.category]
            }
          ) }),
          cause.fundingTarget != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-3.5 w-3.5 text-accent flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: formatCurrency(cause.fundingTarget, Currency.USD) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "target" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground col-span-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "Submitted ",
              formatDate(cause.createdAt)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: onReview,
            className: "bg-accent hover:bg-accent/90 text-accent-foreground font-semibold",
            "data-ocid": "review-pending-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { className: "mr-1.5 h-3.5 w-3.5" }),
              "Review & Decide"
            ]
          }
        )
      ]
    }
  );
}
function ShariahPendingPage() {
  var _a;
  const { data: pending } = usePendingApprovals();
  const approveCause = useApproveCause();
  const rejectCause = useRejectCause();
  const [reviewTarget, setReviewTarget] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const pendingCauses = ((_a = pending == null ? void 0 : pending.causes) == null ? void 0 : _a.length) ? pending.causes : generateSampleCauses().filter(
    (c) => c.status === CauseStatus.UnderReview
  );
  const filteredCauses = reactExports.useMemo(
    () => pendingCauses.filter(
      (c) => c.name.toLowerCase().includes(search.toLowerCase())
    ),
    [pendingCauses, search]
  );
  async function handleApprove(notes) {
    if (!reviewTarget) return;
    try {
      await approveCause.mutateAsync({ id: reviewTarget.entity.id, notes });
      ue.success("Cause approved successfully.");
    } catch {
      ue.error("Approval failed. Please try again.");
    }
    setReviewTarget(null);
  }
  async function handleReject(notes) {
    if (!reviewTarget) return;
    try {
      await rejectCause.mutateAsync({ id: reviewTarget.entity.id, notes });
      ue.success("Cause rejected with notes.");
    } catch {
      ue.error("Rejection failed. Please try again.");
    }
    setReviewTarget(null);
  }
  const isPending = approveCause.isPending || rejectCause.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Layout,
    {
      title: "Pending Reviews",
      subtitle: `${pendingCauses.length} cause${pendingCauses.length !== 1 ? "s" : ""} awaiting Shariah approval`,
      children: [
        reviewTarget && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ReviewModal,
          {
            target: reviewTarget,
            onApprove: handleApprove,
            onReject: handleReject,
            onClose: () => setReviewTarget(null),
            isPending
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Search causes by name…",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                className: "pl-9",
                "data-ocid": "pending-search"
              }
            )
          ] }),
          filteredCauses.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmptyState,
            {
              icon: BookOpen,
              title: "No causes pending review",
              description: search ? `No causes matching "${search}"` : "All causes have been reviewed."
            }
          ),
          filteredCauses.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-heading text-base flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
              "Causes Under Review",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "bg-primary/10 text-primary border-primary/30",
                  children: filteredCauses.length
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filteredCauses.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              CausePendingCard,
              {
                cause: c,
                onReview: () => setReviewTarget({ type: "cause", entity: c })
              },
              c.id.toString()
            )) }) })
          ] })
        ] })
      ]
    }
  );
}
export {
  ShariahPendingPage as default
};
