import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ClipboardList, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "../../components/EmptyState";
import { Layout } from "../../components/Layout";
import { ClaimReviewCard } from "../../components/admin/ClaimReviewCard";
import { useListClaims, useReviewClaim } from "../../hooks/useClaims";
import { ClaimDecision, ClaimStatus, Currency } from "../../types";
import type { Claim } from "../../types";

const BENEFICIARY_NAMES: Record<string, string> = {
  "aaaaa-aa": "Fatimah Ibrahim",
  "bbbbb-bb": "Hassan Musa",
  "ccccc-cc": "Aisha Bello",
};

const WAQF_NAMES: Record<string, string> = {
  "1": "Al-Noor Education Waqf",
  "2": "Baitul Shifa Healthcare Waqf",
  "3": "Taqwa SME Growth Waqf",
};

function buildSampleClaims(): Claim[] {
  const NOW = BigInt(Date.now()) * BigInt(1_000_000);
  const DAY = BigInt(86_400_000_000_000);
  const fakeP = (s: string) =>
    ({
      toText: () => s,
      isAnonymous: () => false,
      toUint8Array: () => new Uint8Array(),
      compareTo: () => "eq" as const,
      toJSON: () => s,
      toString: () => s,
    }) as unknown as import("@icp-sdk/core/principal").Principal;

  return [
    {
      id: BigInt(4),
      status: ClaimStatus.ShariahReview,
      waqfId: BigInt(1),
      amount: BigInt(875_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(5),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: undefined,
    },
    {
      id: BigInt(6),
      status: ClaimStatus.ShariahReview,
      waqfId: BigInt(2),
      amount: BigInt(2_000_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(10),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: undefined,
    },
  ];
}

export default function ShariahClaimsReviewPage() {
  const { data: liveClaims, isLoading } = useListClaims(
    ClaimStatus.ShariahReview,
  );
  const reviewClaim = useReviewClaim();

  const claims = liveClaims?.length ? liveClaims : buildSampleClaims();

  async function handleApprove(claimId: bigint, notes: string) {
    try {
      await reviewClaim.mutateAsync({
        claimId,
        decision: ClaimDecision.Approve,
        notes,
      });
      toast.success("Claim approved (Binding)", {
        description: "Disbursement will be released to the beneficiary.",
      });
    } catch {
      toast.error("Approval failed", { description: "Please try again." });
    }
  }

  async function handleReject(claimId: bigint, notes: string) {
    try {
      await reviewClaim.mutateAsync({
        claimId,
        decision: ClaimDecision.Reject,
        notes,
      });
      toast.success("Claim rejected (Binding)", {
        description: "Rejection is recorded in the immutable audit trail.",
      });
    } catch {
      toast.error("Rejection failed", { description: "Please try again." });
    }
  }

  return (
    <Layout
      title="Claims — Shariah Board"
      subtitle="Step 2 of 2 — Binding Shariah approval"
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-heading font-semibold text-base">
              Pending Shariah Approval
            </h2>
            <p className="text-xs text-muted-foreground">
              Admin has approved — awaiting Shariah Board final signature
            </p>
          </div>
          {!isLoading && (
            <Badge
              variant="outline"
              className="ml-auto border-primary/30 text-primary bg-primary/5"
              data-ocid="shariah-claims-count-badge"
            >
              {claims.length} pending
            </Badge>
          )}
        </div>

        {/* Binding authority notice */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-primary mb-1">
                Binding Decision Authority
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                These claims have already received Admin approval (Step 1). Your
                decision here is{" "}
                <strong className="text-foreground">final and binding</strong>.
                Approval releases the disbursement. Rejection is permanent and
                requires detailed notes for the immutable audit trail.
              </p>
            </div>
          </div>
        </div>

        {/* Claims grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-40 w-full rounded-xl" />
            ))}
          </div>
        ) : claims.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="No claims awaiting Shariah approval"
            description="Claims approved by the Admin will appear here for your final binding signature."
          />
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            data-ocid="shariah-claims-grid"
          >
            {claims.map((claim) => (
              <ClaimReviewCard
                key={claim.id.toString()}
                claim={claim}
                beneficiaryName={
                  BENEFICIARY_NAMES[claim.beneficiaryId.toText()] ?? undefined
                }
                waqfName={WAQF_NAMES[claim.waqfId.toString()] ?? undefined}
                isBinding
                onApprove={handleApprove}
                onReject={handleReject}
                isPending={reviewClaim.isPending}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
