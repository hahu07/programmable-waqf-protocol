import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { FileCheck2, ShieldCheck } from "lucide-react";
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
      id: BigInt(10),
      claimId: BigInt(7),
      status: AppealStatus.ShariahReview,
      grounds: AppealGrounds.EligibilityDispute,
      caseDescription:
        "The admin rejected my claim citing ineligibility, but I have documentation confirming my status as a designated beneficiary under the waqf deed. This requires Shariah Board adjudication.",
      supportingNotes: "Deed reference: Section 4.2, Exhibit B",
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(4),
      decisionDate: undefined,
      adminDecision: undefined,
      shariahDecision: undefined,
      decisionNotes: undefined,
    },
    {
      id: BigInt(11),
      claimId: BigInt(9),
      status: AppealStatus.ShariahReview,
      grounds: AppealGrounds.CalculationError,
      caseDescription:
        "The yield distribution formula used does not conform to the Murabaha profit-sharing ratio specified in the waqf instrument. Requesting Shariah-compliant recalculation.",
      supportingNotes: undefined,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(8),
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
      id: BigInt(7),
      status: ClaimStatus.Rejected,
      waqfId: BigInt(1),
      amount: BigInt(900_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("aaaaa-aa"),
      submissionDate: NOW - DAY * BigInt(15),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: "Eligibility not confirmed",
    },
    {
      id: BigInt(9),
      status: ClaimStatus.Approved,
      waqfId: BigInt(2),
      amount: BigInt(1_500_000),
      currency: Currency.NGN,
      beneficiaryId: fakeP("bbbbb-bb"),
      submissionDate: NOW - DAY * BigInt(95),
      adminSignature: undefined,
      shariahSignature: undefined,
      disbursementId: undefined,
      rejectionNotes: undefined,
    },
  ];
}

export default function ShariahAppealsReviewPage() {
  const { data: liveAppeals, isLoading } = useListAppeals(
    null,
    null,
    AppealStatus.ShariahReview,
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
          ? "accepted (binding ruling)"
          : "rejected (binding ruling)";
      toast.success(`Appeal ${label}`, {
        description:
          decision === AppealDecision.Accept
            ? "Claim returned to approval queue for re-signature."
            : "Ruling recorded in the immutable audit trail.",
      });
    } catch {
      toast.error("Action failed", { description: "Please try again." });
    }
  }

  return (
    <Layout
      title="Appeals — Shariah Board"
      subtitle="Binding rulings on escalated appeals"
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <FileCheck2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-heading font-semibold text-base">
              Escalated Appeals
            </h2>
            <p className="text-xs text-muted-foreground">
              Binding rulings — recorded permanently on-chain
            </p>
          </div>
          {!isLoading && (
            <Badge
              variant="outline"
              className="ml-auto border-primary/30 text-primary bg-primary/5"
              data-ocid="shariah-appeals-count-badge"
            >
              {appeals.length} escalated
            </Badge>
          )}
        </div>

        {/* Binding notice */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-primary mb-1">
                Binding Decision Authority
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All rulings issued here are{" "}
                <strong className="text-foreground">
                  binding and permanent
                </strong>
                . Accepting an appeal will return the original claim to the
                approval queue for full re-signature by both Admin and Shariah
                Board. Rejecting will close the appeal. All decisions are
                cryptographically sealed on the Internet Computer.
              </p>
            </div>
          </div>
        </div>

        {/* Appeals grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-44 w-full rounded-xl" />
            ))}
          </div>
        ) : appeals.length === 0 ? (
          <EmptyState
            icon={FileCheck2}
            title="No escalated appeals"
            description="No appeals have been escalated to the Shariah Board. Escalations from the Admin review queue will appear here."
          />
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            data-ocid="shariah-appeals-grid"
          >
            {appeals.map((appeal) => {
              const claim = getClaimForAppeal(appeal);
              return (
                <AppealReviewCard
                  key={appeal.id.toString()}
                  appeal={appeal}
                  claimAmount={claim?.amount}
                  claimCurrency={claim?.currency}
                  isBinding
                  showEscalate={false}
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
