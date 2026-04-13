import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Gavel,
  Scale,
  ScrollText,
  ShieldAlert,
  User,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../../components/EmptyState";
import { Layout } from "../../components/Layout";
import {
  useListDisputes,
  useReviewDisputeShariah,
} from "../../hooks/useDisputes";
import { DisputeDecision, DisputeStatus } from "../../types";
import type { Dispute } from "../../types";

// ─── Sample data (fallback when backend returns empty) ───────────────────────

function makePrincipal(s: string) {
  return {
    toText: () => s,
    isAnonymous: () => false,
    toUint8Array: () => new Uint8Array(),
    compareTo: () => "eq" as const,
    toJSON: () => s,
    toString: () => s,
  } as unknown as import("@icp-sdk/core/principal").Principal;
}

const NOW = BigInt(Date.now()) * BigInt(1_000_000);
const DAY = BigInt(86_400_000_000_000);

const SAMPLE_ESCALATED: Dispute[] = [
  {
    id: BigInt(101),
    waqfId: BigInt(3),
    raisedBy: makePrincipal("aaaaa-aa"),
    title: "Investment Instrument Objection",
    description:
      "Co-donor Hamza Al-Farsi objects to the unilateral selection of Musharakah ventures as the primary instrument, which falls outside the agreed conservative risk profile stipulated in the original waqf deed (Section 4.3). The current allocation contradicts the explicit written agreement signed by all co-donors at waqf inception.",
    evidence:
      "Original waqf deed (Muharram 1446), signed investment policy document, email correspondence dated 14 Safar 1446, and independent Shariah finance advisory opinion.",
    status: DisputeStatus.Escalated,
    mediationNotes:
      "Admin reviewed the original deed and attempted mediation over two sessions. Both parties remain in disagreement over interpretation of 'conservative risk profile'. No consensus reached. Escalating to Shariah Board for binding adjudication.",
    createdAt: NOW - DAY * BigInt(21),
    updatedAt: NOW - DAY * BigInt(4),
  },
  {
    id: BigInt(102),
    waqfId: BigInt(5),
    raisedBy: makePrincipal("bbbbb-bb"),
    title: "Yield Allocation Percentage Dispute",
    description:
      "Co-donor Maryam Usman disputes the allocation of 70% of quarterly yield to Cause #3 (Orphan Care Fund), arguing the original agreement capped cause allocations at 50% per cause. She asserts the additional 20% should be reinvested into the corpus to preserve the waqf's perpetual character.",
    evidence:
      "Signed co-donor agreement (Rajab 1445), waqf registration certificate, two prior yield distribution records showing the 50% cap was respected, and a legal opinion from an Islamic finance jurist.",
    status: DisputeStatus.Escalated,
    mediationNotes:
      "Admin attempted mediation and reviewed cause allocation records. Disputing co-donor and trustee interpret the clause differently. Admin was unable to reach a binding interpretation. Shariah Board ruling required on the correct interpretation of the 50% cap clause.",
    createdAt: NOW - DAY * BigInt(14),
    updatedAt: NOW - DAY * BigInt(2),
  },
];

const SAMPLE_HISTORY: Dispute[] = [
  {
    id: BigInt(98),
    waqfId: BigInt(2),
    raisedBy: makePrincipal("ccccc-cc"),
    title: "Beneficiary Inclusion Objection",
    description:
      "Co-donor objected to inclusion of a new beneficiary family branch added by the trustee without full co-donor consent.",
    evidence:
      "Waqf deed, trustee communications, family registration document.",
    status: DisputeStatus.Resolved,
    mediationNotes:
      "Admin held two sessions with both parties. Trustee acknowledged the procedural gap.",
    rulingNotes:
      "The Shariah Board finds that beneficiary amendments require unanimous co-donor consent under the principles of *shura*. The trustee must obtain written consent before any beneficiary list modification. The newly added beneficiary branch is confirmed eligible pending co-donor ratification.",
    rulingBy: makePrincipal("ddddd-dd"),
    createdAt: NOW - DAY * BigInt(60),
    updatedAt: NOW - DAY * BigInt(45),
  },
  {
    id: BigInt(97),
    waqfId: BigInt(1),
    raisedBy: makePrincipal("eeeee-ee"),
    title: "Corpus Reinvestment Rate Disagreement",
    description:
      "Co-donor disputed the admin's decision to reinvest 100% of surplus yield back into the corpus without prior co-donor approval.",
    evidence: "Quarterly financial report, co-donor communication log.",
    status: DisputeStatus.Closed,
    mediationNotes: "Mediation unsuccessful — parties could not agree on rate.",
    rulingNotes:
      "The Shariah Board closes this dispute without resolution as the co-donor failed to provide the required Shariah-based evidence within the stipulated 30-day window. The matter is closed and may be re-raised with proper documentation.",
    rulingBy: makePrincipal("ddddd-dd"),
    createdAt: NOW - DAY * BigInt(90),
    updatedAt: NOW - DAY * BigInt(70),
  },
];

// ─── Waqf name map ────────────────────────────────────────────────────────────

const WAQF_NAMES: Record<string, string> = {
  "1": "Al-Nur Education Waqf",
  "2": "Al-Rahma Family Waqf",
  "3": "Barakah Joint Ventures",
  "4": "Amanah Business Waqf",
  "5": "Al-Khair Community Waqf",
};

function waqfLabel(waqfId: bigint): string {
  return WAQF_NAMES[waqfId.toString()] ?? `Waqf #${waqfId}`;
}

function formatDate(ts: bigint): string {
  return new Date(Number(ts / BigInt(1_000_000))).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ─── Dispute status badge ─────────────────────────────────────────────────────

function DisputeStatusBadge({ status }: { status: DisputeStatus }) {
  const map: Record<DisputeStatus, { label: string; className: string }> = {
    [DisputeStatus.Open]: {
      label: "Open",
      className: "bg-muted text-muted-foreground border-border",
    },
    [DisputeStatus.UnderReview]: {
      label: "Under Review",
      className: "bg-accent/15 text-accent border-yellow-300",
    },
    [DisputeStatus.Mediation]: {
      label: "Mediation",
      className: "bg-accent/15 text-accent border-yellow-300",
    },
    [DisputeStatus.Escalated]: {
      label: "Escalated",
      className: "bg-destructive/10 text-destructive border-destructive/30",
    },
    [DisputeStatus.Resolved]: {
      label: "Resolved",
      className: "bg-primary/10 text-primary border-primary/30",
    },
    [DisputeStatus.Closed]: {
      label: "Closed",
      className: "bg-muted/60 text-muted-foreground border-border",
    },
  };
  const { label, className } = map[status] ?? map[DisputeStatus.Open];
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border ${className}`}
    >
      {label}
    </span>
  );
}

// ─── Escalated dispute card with ruling form ──────────────────────────────────

interface EscalatedCardProps {
  dispute: Dispute;
  isPending: boolean;
  onRuling: (
    disputeId: bigint,
    decision: DisputeDecision,
    notes: string,
  ) => Promise<void>;
}

function EscalatedDisputeCard({
  dispute,
  isPending,
  onRuling,
}: EscalatedCardProps) {
  const [rulingText, setRulingText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleDecision(decision: DisputeDecision) {
    if (!rulingText.trim()) {
      toast.error("Ruling required", {
        description:
          "You must provide a ruling and reasoning before issuing a decision.",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      await onRuling(dispute.id, decision, rulingText.trim());
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
      data-ocid={`shariah-dispute-card-${dispute.id}`}
    >
      {/* Card header */}
      <div className="relative px-6 pt-5 pb-4 bg-gradient-to-r from-destructive/5 via-accent/5 to-transparent border-b border-border">
        {/* Geometric star accent */}
        <div
          className="absolute top-3 right-4 opacity-20 pointer-events-none select-none text-[40px] text-[#f59e0b]"
          aria-hidden="true"
        >
          ✦
        </div>
        <div className="flex flex-wrap items-start gap-2 mb-2">
          <DisputeStatusBadge status={dispute.status} />
          <Badge
            variant="outline"
            className="border-yellow-300 bg-yellow-50 text-[#f59e0b] text-xs font-semibold"
          >
            {waqfLabel(dispute.waqfId)}
          </Badge>
        </div>
        <h3 className="font-display font-bold text-lg text-foreground leading-snug">
          {dispute.title}
        </h3>
        <div className="flex flex-wrap gap-4 mt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="h-3.5 w-3.5" />
            Raised by: {dispute.raisedBy.toText().slice(0, 12)}…
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Escalated: {formatDate(dispute.updatedAt)}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            Dispute #{dispute.id.toString()}
          </span>
        </div>
      </div>

      <div className="px-6 py-5 space-y-5">
        {/* Full dispute description */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Dispute Description
          </p>
          <p className="text-sm text-foreground leading-relaxed">
            {dispute.description}
          </p>
        </div>

        {/* Evidence */}
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Supporting Evidence
          </p>
          <div className="rounded-lg bg-muted/40 border border-border px-4 py-3">
            <p className="text-sm text-foreground leading-relaxed italic">
              {dispute.evidence}
            </p>
          </div>
        </div>

        {/* Admin mediation notes */}
        {dispute.mediationNotes && (
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <ScrollText className="h-3.5 w-3.5" />
              Admin Mediation Notes
            </p>
            <div className="rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 arabesque-border">
              <p className="text-sm text-foreground leading-relaxed">
                {dispute.mediationNotes}
              </p>
            </div>
          </div>
        )}

        {/* Geometric divider */}
        <div className="geometric-divider" />

        {/* Ruling form */}
        <div>
          <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <Gavel className="h-3.5 w-3.5 text-primary" />
            Ruling &amp; Reasoning
            <span className="text-destructive ml-1">*</span>
          </p>
          <p className="text-xs text-muted-foreground mb-2">
            This ruling is binding and will be permanently recorded on the
            immutable audit trail.
          </p>
          <Textarea
            rows={4}
            placeholder="State your ruling clearly, citing relevant Shariah principles and the evidence reviewed. Your reasoning will be visible to all parties."
            value={rulingText}
            onChange={(e) => setRulingText(e.target.value)}
            className="resize-none text-sm"
            data-ocid={`ruling-textarea-${dispute.id}`}
          />
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 pt-1">
          <Button
            className="flex-1 min-w-[180px] bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
            disabled={isPending || isSubmitting || !rulingText.trim()}
            onClick={() => handleDecision(DisputeDecision.Resolve)}
            data-ocid={`ruling-resolve-btn-${dispute.id}`}
          >
            <CheckCircle2 className="h-4 w-4" />
            Issue Binding Ruling — Resolve
          </Button>
          <Button
            variant="outline"
            className="flex-1 min-w-[160px] gap-2"
            disabled={isPending || isSubmitting || !rulingText.trim()}
            onClick={() => handleDecision(DisputeDecision.Close)}
            data-ocid={`ruling-close-btn-${dispute.id}`}
          >
            <XCircle className="h-4 w-4" />
            Close Without Resolution
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── History card (read-only) ─────────────────────────────────────────────────

function HistoryDisputeCard({ dispute }: { dispute: Dispute }) {
  return (
    <div
      className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
      data-ocid={`shariah-history-card-${dispute.id}`}
    >
      <div className="relative px-6 pt-5 pb-4 bg-muted/30 border-b border-border">
        <div
          className="absolute top-3 right-4 opacity-15 pointer-events-none select-none text-[36px] text-[#f59e0b]"
          aria-hidden="true"
        >
          ✦
        </div>
        <div className="flex flex-wrap items-start gap-2 mb-2">
          <DisputeStatusBadge status={dispute.status} />
          <Badge
            variant="outline"
            className="border-yellow-300 bg-yellow-50 text-[#f59e0b] text-xs font-semibold"
          >
            {waqfLabel(dispute.waqfId)}
          </Badge>
        </div>
        <h3 className="font-display font-bold text-base text-foreground leading-snug">
          {dispute.title}
        </h3>
        <div className="flex flex-wrap gap-4 mt-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <User className="h-3.5 w-3.5" />
            Raised by: {dispute.raisedBy.toText().slice(0, 12)}…
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Filed: {formatDate(dispute.createdAt)}
          </span>
        </div>
      </div>

      <div className="px-6 py-4 space-y-4">
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
            Dispute Summary
          </p>
          <p className="text-sm text-foreground leading-relaxed line-clamp-3">
            {dispute.description}
          </p>
        </div>

        {dispute.rulingNotes && (
          <div>
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Gavel className="h-3.5 w-3.5" />
              Shariah Board Ruling
            </p>
            <div className="rounded-lg border border-primary/25 bg-primary/5 px-4 py-3 arabesque-border">
              <p className="text-sm text-foreground leading-relaxed">
                {dispute.rulingNotes}
              </p>
            </div>
          </div>
        )}

        {dispute.rulingBy && (
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <ShieldAlert className="h-3 w-3" />
            Ruled by: {dispute.rulingBy.toText().slice(0, 16)}…
          </p>
        )}
      </div>
    </div>
  );
}

// ─── Loading skeletons ────────────────────────────────────────────────────────

function DisputeCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="px-6 pt-5 pb-4 border-b border-border space-y-2">
        <div className="flex gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-28 rounded-full" />
        </div>
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
      <div className="px-6 py-5 space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-24 w-full rounded-lg" />
        <Skeleton className="h-16 w-full rounded-lg" />
        <div className="flex gap-3 pt-1">
          <Skeleton className="h-10 flex-1 rounded-md" />
          <Skeleton className="h-10 flex-1 rounded-md" />
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function ShariahDisputesReviewPage() {
  const { data: escalatedData, isLoading: loadingEscalated } = useListDisputes(
    null,
    null,
    DisputeStatus.Escalated,
  );
  const { data: resolvedData, isLoading: loadingResolved } = useListDisputes(
    null,
    null,
    DisputeStatus.Resolved,
  );
  const { data: closedData, isLoading: loadingClosed } = useListDisputes(
    null,
    null,
    DisputeStatus.Closed,
  );
  const reviewShariah = useReviewDisputeShariah();

  const escalated: Dispute[] =
    escalatedData && escalatedData.length > 0
      ? escalatedData.filter((d) => d.status === DisputeStatus.Escalated)
      : SAMPLE_ESCALATED;

  const history: Dispute[] = [
    ...(resolvedData ?? []),
    ...(closedData ?? []),
  ].filter(
    (d) =>
      d.status === DisputeStatus.Resolved || d.status === DisputeStatus.Closed,
  );
  const historyFinal = history.length > 0 ? history : SAMPLE_HISTORY;

  const loadingHistory = loadingResolved || loadingClosed;

  async function handleRuling(
    disputeId: bigint,
    decision: DisputeDecision,
    notes: string,
  ) {
    try {
      await reviewShariah.mutateAsync({ disputeId, decision, notes });
      const label =
        decision === DisputeDecision.Resolve
          ? "Binding ruling issued — dispute resolved"
          : "Dispute closed without resolution";
      toast.success(label, {
        description:
          decision === DisputeDecision.Resolve
            ? "The ruling has been recorded permanently on the audit trail."
            : "The dispute has been closed. Parties may re-raise with new evidence.",
      });
    } catch {
      toast.error("Failed to issue ruling", {
        description: "An error occurred. Please try again.",
      });
    }
  }

  return (
    <Layout
      title="Dispute Arbitration"
      subtitle="Shariah Board — escalated co-donor dispute queue"
    >
      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        {/* ── Page header ── */}
        <div className="relative rounded-2xl overflow-hidden border border-border bg-card shadow-sm">
          {/* Geometric background motif */}
          <div
            className="absolute inset-0 pointer-events-none select-none opacity-[0.04]"
            aria-hidden="true"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpolygon points='30,4 36,18 51,18 40,27 44,42 30,34 16,42 20,27 9,18 24,18' fill='%23f59e0b'/%3E%3C/svg%3E")`,
              backgroundSize: "60px 60px",
            }}
          />
          <div className="relative px-6 py-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="rounded-xl bg-primary/10 border border-primary/25 p-2.5">
                <Scale className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl text-foreground leading-tight">
                  Dispute Arbitration
                </h2>
                <div className="h-1 w-24 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f59e0b]/30 mt-1" />
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
              As the Shariah Board, you are the{" "}
              <strong className="text-foreground">final arbitrator</strong> for
              unresolved co-donor disputes. Your ruling is binding and will be
              recorded on the{" "}
              <strong className="text-foreground">immutable audit trail</strong>
              . All decisions must be grounded in Shariah principles and the
              evidence presented by the disputing parties.
            </p>
          </div>
        </div>

        {/* ── Tabs ── */}
        <Tabs defaultValue="queue" data-ocid="shariah-disputes-tabs">
          <TabsList className="bg-muted/40 border border-border rounded-xl p-1 gap-1 w-full sm:w-auto">
            <TabsTrigger
              value="queue"
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm flex items-center gap-2"
              data-ocid="tab-escalated-queue"
            >
              <ShieldAlert className="h-4 w-4" />
              Arbitration Queue
              {!loadingEscalated && escalated.length > 0 && (
                <Badge className="ml-1 h-5 px-1.5 bg-destructive text-destructive-foreground text-[10px]">
                  {escalated.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm flex items-center gap-2"
              data-ocid="tab-disputes-history"
            >
              <ScrollText className="h-4 w-4" />
              Ruling History
            </TabsTrigger>
          </TabsList>

          {/* ── Arbitration queue tab ── */}
          <TabsContent value="queue" className="mt-4 space-y-4">
            {loadingEscalated ? (
              <div className="space-y-4">
                <DisputeCardSkeleton />
                <DisputeCardSkeleton />
              </div>
            ) : escalated.length === 0 ? (
              <EmptyState
                icon={Scale}
                title="No escalated disputes awaiting review"
                description="All co-donor disputes are currently being handled at the admin mediation level. Disputes escalated to the Shariah Board will appear here."
                className="py-20"
              />
            ) : (
              <div
                className="space-y-4"
                data-ocid="shariah-disputes-escalated-list"
              >
                {escalated.map((dispute) => (
                  <EscalatedDisputeCard
                    key={dispute.id.toString()}
                    dispute={dispute}
                    isPending={reviewShariah.isPending}
                    onRuling={handleRuling}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          {/* ── History tab ── */}
          <TabsContent value="history" className="mt-4 space-y-4">
            {loadingHistory ? (
              <div className="space-y-4">
                <DisputeCardSkeleton />
              </div>
            ) : historyFinal.length === 0 ? (
              <EmptyState
                icon={ScrollText}
                title="No ruling history yet"
                description="Disputes resolved or closed by the Shariah Board will appear here for reference."
                className="py-20"
              />
            ) : (
              <div
                className="space-y-4"
                data-ocid="shariah-disputes-history-list"
              >
                {historyFinal.map((dispute) => (
                  <HistoryDisputeCard
                    key={dispute.id.toString()}
                    dispute={dispute}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
