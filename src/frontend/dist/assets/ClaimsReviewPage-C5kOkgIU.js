import { t as ClaimStatus, j as jsxRuntimeExports, v as ClaimDecision, b as ue, C as Currency } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { E as EmptyState } from "./EmptyState-DRpe8M3b.js";
import { L as Layout, g as ClipboardList } from "./Layout-Bty2-QRa.js";
import { C as ClaimReviewCard } from "./ClaimReviewCard-B5YtKRHm.js";
import { u as useListClaims, a as useReviewClaim } from "./useClaims-mV-_VLfz.js";
import { I as Info } from "./info-Cx8x4nTK.js";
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
const BENEFICIARY_NAMES = {
  "aaaaa-aa": "Fatimah Ibrahim",
  "bbbbb-bb": "Hassan Musa",
  "ccccc-cc": "Aisha Bello"
};
const WAQF_NAMES = {
  "1": "Al-Noor Education Waqf",
  "2": "Baitul Shifa Healthcare Waqf",
  "3": "Taqwa SME Growth Waqf"
};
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
      id: BigInt(1),
      status: ClaimStatus.UnderReview,
      waqfId: BigInt(1),
      amount: BigInt(625e3),
      currency: Currency.NGN,
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(3),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: void 0
    },
    {
      id: BigInt(2),
      status: ClaimStatus.UnderReview,
      waqfId: BigInt(2),
      amount: BigInt(12e5),
      currency: Currency.NGN,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(7),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: void 0
    },
    {
      id: BigInt(3),
      status: ClaimStatus.UnderReview,
      waqfId: BigInt(3),
      amount: BigInt(45e4),
      currency: Currency.NGN,
      beneficiaryId: fakeP("ccccc-cc"),
      submissionDate: NOW - DAY * BigInt(1),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: void 0
    }
  ];
}
function AdminClaimsReviewPage() {
  const { data: liveClaims, isLoading } = useListClaims(
    ClaimStatus.UnderReview
  );
  const reviewClaim = useReviewClaim();
  const claims = (liveClaims == null ? void 0 : liveClaims.length) ? liveClaims : buildSampleClaims();
  async function handleApprove(claimId, notes) {
    try {
      await reviewClaim.mutateAsync({
        claimId,
        decision: ClaimDecision.Approve,
        notes
      });
      ue.success("Claim approved", {
        description: "Routed to Shariah Board for final signature."
      });
    } catch {
      ue.error("Approval failed", { description: "Please try again." });
    }
  }
  async function handleReject(claimId, notes) {
    try {
      await reviewClaim.mutateAsync({
        claimId,
        decision: ClaimDecision.Reject,
        notes
      });
      ue.success("Claim rejected", {
        description: "The beneficiary will be notified."
      });
    } catch {
      ue.error("Rejection failed", { description: "Please try again." });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Claims Review", subtitle: "Step 1 of 2 — Admin signature", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading font-semibold text-base", children: "Awaiting Admin Review" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Approve to forward to Shariah Board, or reject with notes" })
      ] }),
      !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "outline",
          className: "ml-auto border-primary/30 text-primary bg-primary/5",
          "data-ocid": "claims-count-badge",
          children: [
            claims.length,
            " pending"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-border bg-muted/30 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Sequential multi-signature:" }),
        " ",
        "Admin approves first. Once approved, the claim automatically advances to the Shariah Board for final binding approval. Both signatures are required before disbursement is released."
      ] })
    ] }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-xl" }, i)) }) : claims.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: ClipboardList,
        title: "No claims pending",
        description: "All submitted claims have been reviewed. New claims from beneficiaries will appear here."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
        "data-ocid": "claims-grid",
        children: claims.map((claim) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ClaimReviewCard,
          {
            claim,
            beneficiaryName: BENEFICIARY_NAMES[claim.beneficiaryId.toText()] ?? void 0,
            waqfName: WAQF_NAMES[claim.waqfId.toString()] ?? void 0,
            onApprove: handleApprove,
            onReject: handleReject,
            isPending: reviewClaim.isPending
          },
          claim.id.toString()
        ))
      }
    )
  ] }) });
}
export {
  AdminClaimsReviewPage as default
};
