import { t as ClaimStatus, j as jsxRuntimeExports, v as ClaimDecision, b as ue, C as Currency } from "./index-NLdnOD_h.js";
import { B as Badge } from "./badge-BKUnmdFS.js";
import { S as Skeleton } from "./skeleton-DeCu89Yr.js";
import { E as EmptyState } from "./EmptyState-DRpe8M3b.js";
import { L as Layout, S as ShieldCheck, g as ClipboardList } from "./Layout-Bty2-QRa.js";
import { C as ClaimReviewCard } from "./ClaimReviewCard-B5YtKRHm.js";
import { u as useListClaims, a as useReviewClaim } from "./useClaims-mV-_VLfz.js";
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
      id: BigInt(4),
      status: ClaimStatus.ShariahReview,
      waqfId: BigInt(1),
      amount: BigInt(875e3),
      currency: Currency.NGN,
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(5),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: void 0
    },
    {
      id: BigInt(6),
      status: ClaimStatus.ShariahReview,
      waqfId: BigInt(2),
      amount: BigInt(2e6),
      currency: Currency.NGN,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(10),
      adminSignature: void 0,
      shariahSignature: void 0,
      disbursementId: void 0,
      rejectionNotes: void 0
    }
  ];
}
function ShariahClaimsReviewPage() {
  const { data: liveClaims, isLoading } = useListClaims(
    ClaimStatus.ShariahReview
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
      ue.success("Claim approved (Binding)", {
        description: "Disbursement will be released to the beneficiary."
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
      ue.success("Claim rejected (Binding)", {
        description: "Rejection is recorded in the immutable audit trail."
      });
    } catch {
      ue.error("Rejection failed", { description: "Please try again." });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Layout,
    {
      title: "Claims — Shariah Board",
      subtitle: "Step 2 of 2 — Binding Shariah approval",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-primary/10 p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-heading font-semibold text-base", children: "Pending Shariah Approval" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Admin has approved — awaiting Shariah Board final signature" })
          ] }),
          !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Badge,
            {
              variant: "outline",
              className: "ml-auto border-primary/30 text-primary bg-primary/5",
              "data-ocid": "shariah-claims-count-badge",
              children: [
                claims.length,
                " pending"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "h-4 w-4 text-primary mt-0.5 flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary mb-1", children: "Binding Decision Authority" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed", children: [
              "These claims have already received Admin approval (Step 1). Your decision here is",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "final and binding" }),
              ". Approval releases the disbursement. Rejection is permanent and requires detailed notes for the immutable audit trail."
            ] })
          ] })
        ] }) }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-xl" }, i)) }) : claims.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: ClipboardList,
            title: "No claims awaiting Shariah approval",
            description: "Claims approved by the Admin will appear here for your final binding signature."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4",
            "data-ocid": "shariah-claims-grid",
            children: claims.map((claim) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              ClaimReviewCard,
              {
                claim,
                beneficiaryName: BENEFICIARY_NAMES[claim.beneficiaryId.toText()] ?? void 0,
                waqfName: WAQF_NAMES[claim.waqfId.toString()] ?? void 0,
                isBinding: true,
                onApprove: handleApprove,
                onReject: handleReject,
                isPending: reviewClaim.isPending
              },
              claim.id.toString()
            ))
          }
        )
      ] })
    }
  );
}
export {
  ShariahClaimsReviewPage as default
};
