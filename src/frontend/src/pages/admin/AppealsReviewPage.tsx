import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { FileCheck2, ShieldOff } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "../../components/EmptyState";
import { Layout } from "../../components/Layout";
import { AppealReviewCard } from "../../components/admin/AppealReviewCard";
import { useListAppeals, useReviewAppeal } from "../../hooks/useAppeals";
import { useListClaims } from "../../hooks/useClaims";
import {
  AppealDecision,
  AppealGrounds,
  AppealStatus,
  ClaimStatus,
  Currency,
} from "../../types";
import type { Appeal, Claim } from "../../types";

/** Fallback sample appeals for the Admin Review queue */
function buildSampleAppeals(): Appeal[] {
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
      claimId: BigInt(3),
      status: AppealStatus.AdminReview,
      grounds: AppealGrounds.CalculationError,
      caseDescription:
        "The disbursement amount was calculated based on an outdated allocation percentage. The correct share should be 45%, not 30% as was applied. Supporting ledger attached.",
      supportingNotes: "Reference ledger entry #2024-0987",
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(2),
      decisionDate: undefined,
      adminDecision: undefined,
      shariahDecision: undefined,
      decisionNotes: undefined,
    },
    {
      id: BigInt(2),
      claimId: BigInt(5),
      status: AppealStatus.AdminReview,
      grounds: AppealGrounds.DelayedPayment,
      caseDescription:
        "My approved claim from three months ago was never disbursed. No communication was received explaining the delay. I am requesting immediate action.",
      supportingNotes: undefined,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(5),
      decisionDate: undefined,
      adminDecision: undefined,
      shariahDecision: undefined,
      decisionNotes: undefined,
    },
  ];
}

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
      id: BigInt(3),
      status: ClaimStatus.Approved,
      waqfId: BigInt(1),
      amount: BigInt(450_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(30),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: undefined,
    },
    {
      id: BigInt(5),
      status: ClaimStatus.Approved,
      waqfId: BigInt(2),
      amount: BigInt(800_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(90),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: undefined,
    },
  ];
}

export default function AdminAppealsReviewPage() {
  const { data: liveAppeals, isLoading } = useListAppeals(
    null,
    null,
    AppealStatus.AdminReview,
  );
  const { data: allClaims } = useListClaims(null, null);
  const reviewAppeal = useReviewAppeal();

  const appeals = liveAppeals?.length ? liveAppeals : buildSampleAppeals();
  const claims: Claim[] = allClaims?.length ? allClaims : buildSampleClaims();

  function getClaimForAppeal(appeal: Appeal): Claim | undefined {
    return claims.find((c) => c.id === appeal.claimId);
  }

  async function handleDecision(
    appealId: bigint,
    decision: AppealDecision,
    notes: string,
  ) {
    try {
      await reviewAppeal.mutateAsync({ appealId, decision, notes });
      const label =
        decision === AppealDecision.Accept
          ? "accepted"
          : decision === AppealDecision.Escalate
            ? "escalated to Shariah Board"
            : "rejected";
      toast.success(`Appeal ${label}`, {
        description: "The audit trail has been updated.",
      });
    } catch {
      toast.error("Action failed", { description: "Please try again." });
    }
  }

  return (
    <Layout title="Appeals Review" subtitle="Appeals awaiting admin decision">
      <div className="p-6 space-y-6">
        {/* Header row */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-accent/10 p-2">
            <FileCheck2 className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h2 className="text-heading font-semibold text-base">
              Pending Appeals
            </h2>
            <p className="text-xs text-muted-foreground">
              Review, accept, reject, or escalate beneficiary appeals
            </p>
          </div>
          {!isLoading && (
            <Badge
              variant="outline"
              className="ml-auto border-accent/30 text-accent bg-accent/5"
              data-ocid="appeals-count-badge"
            >
              {appeals.length} pending
            </Badge>
          )}
        </div>

        {/* Stage info */}
        <div className="rounded-xl border border-border bg-muted/30 p-4">
          <div className="flex items-start gap-3">
            <ShieldOff className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">
                Admin Stage:
              </span>{" "}
              You may Accept (routes claim back to re-signature queue), Reject
              (with required notes), or Escalate to the Shariah Board for a
              binding ruling.
            </p>
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-44 w-full rounded-xl" />
            ))}
          </div>
        ) : appeals.length === 0 ? (
          <EmptyState
            icon={FileCheck2}
            title="No appeals pending"
            description="All beneficiary appeals have been reviewed. New appeals from the beneficiary portal will appear here."
          />
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            data-ocid="appeals-grid"
          >
            {appeals.map((appeal) => {
              const claim = getClaimForAppeal(appeal);
              return (
                <AppealReviewCard
                  key={appeal.id.toString()}
                  appeal={appeal}
                  claimAmount={claim?.amount}
                  claimCurrency={claim?.currency}
                  showEscalate
                  onDecision={handleDecision}
                  isPending={reviewAppeal.isPending}
                />
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
