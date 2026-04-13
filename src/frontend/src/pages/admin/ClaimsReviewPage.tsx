import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ClipboardList, Info } from "lucide-react";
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

/** Fallback sample claims for Admin → UnderReview queue */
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
      id: BigInt(1),
      status: ClaimStatus.UnderReview,
      waqfId: BigInt(1),
      amount: BigInt(625_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(3),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: undefined,
    },
    {
      id: BigInt(2),
      status: ClaimStatus.UnderReview,
      waqfId: BigInt(2),
      amount: BigInt(1_200_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(7),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: undefined,
    },
    {
      id: BigInt(3),
      status: ClaimStatus.UnderReview,
      waqfId: BigInt(3),
      amount: BigInt(450_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("ccccc-cc"),
      submissionDate: NOW - DAY * BigInt(1),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: undefined,
    },
  ];
}

export default function AdminClaimsReviewPage() {
  const { data: liveClaims, isLoading } = useListClaims(
    ClaimStatus.UnderReview,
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
      toast.success("Claim approved", {
        description: "Routed to Shariah Board for final signature.",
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
      toast.success("Claim rejected", {
        description: "The beneficiary will be notified.",
      });
    } catch {
      toast.error("Rejection failed", { description: "Please try again." });
    }
  }

  return (
    <Layout title="Claims Review" subtitle="Step 1 of 2 — Admin signature">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <ClipboardList className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-heading font-semibold text-base">
              Awaiting Admin Review
            </h2>
            <p className="text-xs text-muted-foreground">
              Approve to forward to Shariah Board, or reject with notes
            </p>
          </div>
          {!isLoading && (
            <Badge
              variant="outline"
              className="ml-auto border-primary/30 text-primary bg-primary/5"
              data-ocid="claims-count-badge"
            >
              {claims.length} pending
            </Badge>
          )}
        </div>

        {/* Sequential flow info */}
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="flex items-start gap-3">
            <Info className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">
                Sequential multi-signature:
              </span>{" "}
              Admin approves first. Once approved, the claim automatically
              advances to the Shariah Board for final binding approval. Both
              signatures are required before disbursement is released.
            </p>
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
            title="No claims pending"
            description="All submitted claims have been reviewed. New claims from beneficiaries will appear here."
          />
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            data-ocid="claims-grid"
          >
            {claims.map((claim) => (
              <ClaimReviewCard
                key={claim.id.toString()}
                claim={claim}
                beneficiaryName={
                  BENEFICIARY_NAMES[claim.beneficiaryId.toText()] ?? undefined
                }
                waqfName={WAQF_NAMES[claim.waqfId.toString()] ?? undefined}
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
