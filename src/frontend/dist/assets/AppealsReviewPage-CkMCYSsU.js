import { w as AppealStatus, j as jsxRuntimeExports, x as AppealDecision, b as ue, y as AppealGrounds, C as Currency, t as ClaimStatus } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { E as EmptyState } from "./EmptyState-DRpe8M3b.js";
import { L as Layout } from "./Layout-Bty2-QRa.js";
import { F as FileCheck2, A as AppealReviewCard } from "./AppealReviewCard-DhnMyCwn.js";
import { u as useListAppeals, a as useReviewAppeal } from "./useAppeals-DLSL57my.js";
import { u as useListClaims } from "./useClaims-mV-_VLfz.js";
import { c as createLucideIcon } from "./x-BokeXKHc.js";
import "./button-BAs3XvyD.js";
import "./card-qKIuzWMM.js";
import "./dialog-BndN302w.js";
import "./index-C18hCNjy.js";
import "./index-C315ZKXR.js";
import "./index-DyAPvYuF.js";
import "./label-BC6NFawe.js";
import "./textarea-DN6e-g49.js";
import "./clock-Ce7VK6Hr.js";
import "./circle-x-CvBaRe9y.js";
import "./circle-check-Cp1A7dip.js";
import "./loader-circle-C5j-HC5B.js";
import "./useMutation-Cu0zlA2H.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m2 2 20 20", key: "1ooewy" }],
  [
    "path",
    {
      d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71",
      key: "1jlk70"
    }
  ],
  [
    "path",
    {
      d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264",
      key: "18rp1v"
    }
  ]
];
const ShieldOff = createLucideIcon("shield-off", __iconNode);
function buildSampleAppeals() {
  const NOW = BigInt(Date.now()) * BigInt(1e6);
  const DAY = BigInt(864e11);
  const fakeP = (s) => ({
    toText: () => s,
    isAnonymous: () => false,
    toUint8Array: () => new Uint8Array(),
    compareTo: () => "eq",
    toJSON: () => s,
    toString: () => s
  });
  return [
    {
      id: BigInt(1),
      claimId: BigInt(3),
      status: AppealStatus.AdminReview,
      grounds: AppealGrounds.CalculationError,
      caseDescription: "The disbursement amount was calculated based on an outdated allocation percentage. The correct share should be 45%, not 30% as was applied. Supporting ledger attached.",
      supportingNotes: "Reference ledger entry #2024-0987",
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(2),
      decisionDate: void 0,
      adminDecision: void 0,
      shariahDecision: void 0,
      decisionNotes: void 0
    },
    {
      id: BigInt(2),
      claimId: BigInt(5),
      status: AppealStatus.AdminReview,
      grounds: AppealGrounds.DelayedPayment,
      caseDescription: "My approved claim from three months ago was never disbursed. No communication was received explaining the delay. I am requesting immediate action.",
      supportingNotes: void 0,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(5),
      decisionDate: void 0,
      adminDecision: void 0,
      shariahDecision: void 0,
      decisionNotes: void 0
    }
  ];
}
function buildSampleClaims() {
  const NOW = BigInt(Date.now()) * BigInt(1e6);
  const DAY = BigInt(864e11);
  const fakeP = (s) => ({
    toText: () => s,
    isAnonymous: () => false,
    toUint8Array: () => new Uint8Array(),
    compareTo: () => "eq",
    toJSON: () => s,
    toString: () => s
  });
  return [
    {
      id: BigInt(3),
      status: ClaimStatus.Approved,
      waqfId: BigInt(1),
      amount: BigInt(45e4),
      currency: Currency.NGN,
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(30),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: void 0
    },
    {
      id: BigInt(5),
      status: ClaimStatus.Approved,
      waqfId: BigInt(2),
      amount: BigInt(8e5),
      currency: Currency.NGN,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(90),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: void 0
    }
  ];
}
function AdminAppealsReviewPage() {
  const { data: liveAppeals, isLoading } = useListAppeals(
    null,
    null,
    AppealStatus.AdminReview
  );
  const { data: allClaims } = useListClaims(null, null);
  const reviewAppeal = useReviewAppeal();
  const appeals = (liveAppeals == null ? void 0 : liveAppeals.length) ? liveAppeals : buildSampleAppeals();
  const claims = (allClaims == null ? void 0 : allClaims.length) ? allClaims : buildSampleClaims();
  function getClaimForAppeal(appeal) {
    return claims.find((c) => c.id === appeal.claimId);
  }
  async function handleDecision(appealId, decision, notes) {
    try {
      await reviewAppeal.mutateAsync({ appealId, decision, notes });
      const label = decision === AppealDecision.Accept ? "accepted" : decision === AppealDecision.Escalate ? "escalated to Shariah Board" : "rejected";
      ue.success(`Appeal ${label}`, {
        description: "The audit trail has been updated."
      });
    } catch {
      ue.error("Action failed", { description: "Please try again." });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Appeals Review", subtitle: "Appeals awaiting admin decision", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-accent/10 p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileCheck2, { className: "h-5 w-5 text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading font-semibold text-base", children: "Pending Appeals" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Review, accept, reject, or escalate beneficiary appeals" })
      ] }),
      !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "outline",
          className: "ml-auto border-accent/30 text-accent bg-accent/5",
          "data-ocid": "appeals-count-badge",
          children: [
            appeals.length,
            " pending"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-muted/30 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldOff, { className: "h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Admin Stage:" }),
        " ",
        "You may Accept (routes claim back to re-signature queue), Reject (with required notes), or Escalate to the Shariah Board for a binding ruling."
      ] })
    ] }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full rounded-xl" }, i)) }) : appeals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: FileCheck2,
        title: "No appeals pending",
        description: "All beneficiary appeals have been reviewed. New appeals from the beneficiary portal will appear here."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
        "data-ocid": "appeals-grid",
        children: appeals.map((appeal) => {
          const claim = getClaimForAppeal(appeal);
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            AppealReviewCard,
            {
              appeal,
              claimAmount: claim == null ? void 0 : claim.amount,
              claimCurrency: claim == null ? void 0 : claim.currency,
              showEscalate: true,
              onDecision: handleDecision,
              isPending: reviewAppeal.isPending
            },
            appeal.id.toString()
          );
        })
      }
    )
  ] }) });
}
export {
  AdminAppealsReviewPage as default
};
