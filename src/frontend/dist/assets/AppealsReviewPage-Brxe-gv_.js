import { w as AppealStatus, j as jsxRuntimeExports, x as AppealDecision, b as ue, y as AppealGrounds, C as Currency, t as ClaimStatus } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { E as EmptyState } from "./EmptyState-DRpe8M3b.js";
import { L as Layout, S as ShieldCheck } from "./Layout-Bty2-QRa.js";
import { F as FileCheck2, A as AppealReviewCard } from "./AppealReviewCard-DhnMyCwn.js";
import { u as useListAppeals, a as useReviewAppeal } from "./useAppeals-DLSL57my.js";
import { u as useListClaims } from "./useClaims-mV-_VLfz.js";
import "./x-BokeXKHc.js";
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
      id: BigInt(10),
      claimId: BigInt(7),
      status: AppealStatus.ShariahReview,
      grounds: AppealGrounds.EligibilityDispute,
      caseDescription: "The admin rejected my claim citing ineligibility, but I have documentation confirming my status as a designated beneficiary under the waqf deed. This requires Shariah Board adjudication.",
      supportingNotes: "Deed reference: Section 4.2, Exhibit B",
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(4),
      decisionDate: void 0,
      adminDecision: void 0,
      shariahDecision: void 0,
      decisionNotes: void 0
    },
    {
      id: BigInt(11),
      claimId: BigInt(9),
      status: AppealStatus.ShariahReview,
      grounds: AppealGrounds.CalculationError,
      caseDescription: "The yield distribution formula used does not conform to the Murabaha profit-sharing ratio specified in the waqf instrument. Requesting Shariah-compliant recalculation.",
      supportingNotes: void 0,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(8),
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
      id: BigInt(7),
      status: ClaimStatus.Rejected,
      waqfId: BigInt(1),
      amount: BigInt(9e5),
      currency: Currency.NGN,
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(15),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: "Eligibility not confirmed"
    },
    {
      id: BigInt(9),
      status: ClaimStatus.Approved,
      waqfId: BigInt(2),
      amount: BigInt(15e5),
      currency: Currency.NGN,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(95),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: void 0
    }
  ];
}
function ShariahAppealsReviewPage() {
  const { data: liveAppeals, isLoading } = useListAppeals(
    null,
    null,
    AppealStatus.ShariahReview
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
      const label = decision === AppealDecision.Accept ? "accepted (binding ruling)" : "rejected (binding ruling)";
      ue.success(`Appeal ${label}`, {
        description: decision === AppealDecision.Accept ? "Claim returned to approval queue for re-signature." : "Ruling recorded in the immutable audit trail."
      });
    } catch {
      ue.error("Action failed", { description: "Please try again." });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Appeals — Shariah Board",
      subtitle: "Binding rulings on escalated appeals",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileCheck2, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading font-semibold text-base", children: "Escalated Appeals" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Binding rulings — recorded permanently on-chain" })
          ] }),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "ml-auto border-primary/30 text-primary bg-primary/5",
              "data-ocid": "shariah-appeals-count-badge",
              children: [
                appeals.length,
                " escalated"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary mb-1", children: "Binding Decision Authority" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
              "All rulings issued here are",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "binding and permanent" }),
              ". Accepting an appeal will return the original claim to the approval queue for full re-signature by both Admin and Shariah Board. Rejecting will close the appeal. All decisions are cryptographically sealed on the Internet Computer."
            ] })
          ] })
        ] }) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full rounded-xl" }, i)) }) : appeals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: FileCheck2,
            title: "No escalated appeals",
            description: "No appeals have been escalated to the Shariah Board. Escalations from the Admin review queue will appear here."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
            "data-ocid": "shariah-appeals-grid",
            children: appeals.map((appeal) => {
              const claim = getClaimForAppeal(appeal);
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                AppealReviewCard,
                {
                  appeal,
                  claimAmount: claim == null ? void 0 : claim.amount,
                  claimCurrency: claim == null ? void 0 : claim.currency,
                  isBinding: true,
                  showEscalate: false,
                  onDecision: handleDecision,
                  isPending: reviewAppeal.isPending
                },
                appeal.id.toString()
              );
            })
          }
        )
      ] })
    }
  );
}
export {
  ShariahAppealsReviewPage as default
};
