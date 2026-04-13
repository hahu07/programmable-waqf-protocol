import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Layout } from "../../components/Layout";
import { AppealModal } from "../../components/beneficiary/AppealModal";
import { ClaimDetailModal } from "../../components/beneficiary/ClaimDetailModal";
import { ClaimRow } from "../../components/beneficiary/ClaimRow";
import { SubmitClaimModal } from "../../components/beneficiary/SubmitClaimModal";
import { useMyAppealsQuery, useMyClaimsQuery } from "../../hooks/useClaims";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import {
  generateSampleClaims,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import { type Appeal, type Claim, ClaimStatus } from "../../types";

// Status filter config
const STATUS_FILTERS: { value: ClaimStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: ClaimStatus.Submitted, label: "Submitted" },
  { value: ClaimStatus.UnderReview, label: "Under Review" },
  { value: ClaimStatus.AdminApproved, label: "Admin Approved" },
  { value: ClaimStatus.ShariahReview, label: "Shariah Review" },
  { value: ClaimStatus.Approved, label: "Approved" },
  { value: ClaimStatus.Rejected, label: "Rejected" },
];

function StarOrnament() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="w-16 h-16"
      aria-hidden="true"
    >
      <path
        d="M32 4L37 20H54L41 30L46 46L32 37L18 46L23 30L10 20H27Z"
        fill="currentColor"
        opacity="0.12"
        className="text-primary"
      />
      <circle
        cx="32"
        cy="32"
        r="4"
        fill="currentColor"
        opacity="0.1"
        className="text-primary"
      />
    </svg>
  );
}

export default function ClaimsPage() {
  const { data: backendClaims, isLoading: claimsLoading } = useMyClaimsQuery();
  const { data: backendWaqfs, isLoading: waqfsLoading } = useMyWaqfs();
  const { data: backendAppeals } = useMyAppealsQuery();

  const [statusFilter, setStatusFilter] = useState<ClaimStatus | "all">("all");
  const [submitOpen, setSubmitOpen] = useState(false);
  const [detailClaim, setDetailClaim] = useState<Claim | null>(null);
  const [appealClaim, setAppealClaim] = useState<Claim | null>(null);

  const isLoading = claimsLoading || waqfsLoading;

  const allClaims: Claim[] =
    backendClaims && backendClaims.length > 0
      ? backendClaims
      : generateSampleClaims();

  const allWaqfs =
    backendWaqfs && backendWaqfs.length > 0
      ? backendWaqfs
      : generateSampleWaqfs();

  const waqfMap = useMemo(
    () => new Map(allWaqfs.map((w) => [w.id.toString(), w])),
    [allWaqfs],
  );

  // Build appeal map keyed by claimId
  const appealMap = useMemo(() => {
    const m = new Map<string, Appeal>();
    if (backendAppeals) {
      for (const a of backendAppeals) {
        m.set(a.claimId.toString(), a);
      }
    }
    return m;
  }, [backendAppeals]);

  const sorted = useMemo(
    () =>
      [...allClaims].sort((a, b) =>
        Number(b.submissionDate - a.submissionDate),
      ),
    [allClaims],
  );

  const filtered = useMemo(() => {
    if (statusFilter === "all") return sorted;
    return sorted.filter((c) => c.status === statusFilter);
  }, [sorted, statusFilter]);

  // Stats
  const approvedCount = allClaims.filter(
    (c) => c.status === ClaimStatus.Approved,
  ).length;
  const pendingCount = allClaims.filter(
    (c) =>
      c.status === ClaimStatus.Submitted ||
      c.status === ClaimStatus.UnderReview ||
      c.status === ClaimStatus.AdminApproved ||
      c.status === ClaimStatus.ShariahReview,
  ).length;
  const rejectedCount = allClaims.filter(
    (c) => c.status === ClaimStatus.Rejected,
  ).length;

  const detailWaqf = detailClaim
    ? waqfMap.get(detailClaim.waqfId.toString())
    : undefined;
  const detailAppeal = detailClaim
    ? (appealMap.get(detailClaim.id.toString()) ?? null)
    : null;

  return (
    <Layout
      title="My Claims"
      subtitle="Track your disbursement claims and their multi-signature approval status"
      actions={
        <Button
          size="sm"
          className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
          onClick={() => setSubmitOpen(true)}
          data-ocid="new-claim-btn"
        >
          <Plus className="h-4 w-4" />
          New Claim
        </Button>
      }
    >
      <div className="p-4 lg:p-6 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              label: "Approved Claims",
              value: approvedCount,
              icon: <CheckCircle2 className="h-5 w-5" />,
              color: "text-primary",
              bg: "bg-primary/10",
              ocid: "stat-approved",
            },
            {
              label: "Pending Review",
              value: pendingCount,
              icon: <Clock className="h-5 w-5" />,
              color: "text-yellow-600",
              bg: "bg-yellow-500/10",
              ocid: "stat-pending",
            },
            {
              label: "Rejected",
              value: rejectedCount,
              icon: <AlertCircle className="h-5 w-5" />,
              color: "text-destructive",
              bg: "bg-destructive/10",
              ocid: "stat-rejected",
            },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Card className="card-elevated" data-ocid={s.ocid}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div
                    className={`rounded-lg ${s.bg} p-2.5 ${s.color} shrink-0`}
                  >
                    {s.icon}
                  </div>
                  <div className="min-w-0">
                    {isLoading ? (
                      <Skeleton className="h-6 w-12 mb-1" />
                    ) : (
                      <p className="font-display text-xl font-bold text-foreground">
                        {s.value}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Status filter pills */}
        <div className="flex flex-wrap gap-2 items-center">
          {STATUS_FILTERS.map((opt) => (
            <button
              key={String(opt.value)}
              type="button"
              onClick={() => setStatusFilter(opt.value)}
              className={`px-3.5 py-1 rounded-full text-xs font-medium transition-smooth border ${
                statusFilter === opt.value
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
              data-ocid={`filter-status-${String(opt.value)}`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Results count */}
        {!isLoading && (
          <p className="text-xs text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            claim{filtered.length !== 1 ? "s" : ""}
            {statusFilter !== "all" ? " (filtered)" : ""}
          </p>
        )}

        {/* Claims table */}
        <Card className="card-elevated overflow-hidden">
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Claim History
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 mt-4">
            {isLoading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 text-center"
                data-ocid="empty-claims"
              >
                <StarOrnament />
                <p className="text-sm font-medium text-foreground mt-2">
                  No claims found
                </p>
                <p className="text-xs text-muted-foreground mt-1 mb-4">
                  {statusFilter !== "all"
                    ? "Try selecting a different status filter."
                    : "Submit your first claim to receive disbursements from your allocated waqfs."}
                </p>
                {statusFilter === "all" && (
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
                    onClick={() => setSubmitOpen(true)}
                    data-ocid="empty-new-claim-btn"
                  >
                    <Plus className="h-4 w-4" />
                    Submit First Claim
                  </Button>
                )}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/40">
                      <TableHead>Waqf</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Signatures</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((claim) => (
                      <ClaimRow
                        key={claim.id.toString()}
                        claim={claim}
                        waqf={waqfMap.get(claim.waqfId.toString())}
                        onViewDetail={setDetailClaim}
                        onAppeal={setAppealClaim}
                      />
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Approval process info callout */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              Multi-signature approval process
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              All claims follow a sequential 2-signature process:{" "}
              <strong>Admin reviews first</strong>, and upon approval forwards
              to the <strong>Shariah Board</strong> for final review. Both
              signatures are required before disbursement is released. If
              rejected, you may file an appeal.
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 text-xs">
          {[
            {
              label: "Submitted",
              className: "bg-muted text-muted-foreground border-border",
            },
            {
              label: "Under Review",
              className:
                "bg-yellow-500/10 text-yellow-700 border-yellow-400/30",
            },
            {
              label: "Admin Approved / Shariah Review",
              className: "bg-blue-500/10 text-blue-700 border-blue-400/30",
            },
            {
              label: "Approved",
              className: "bg-primary/10 text-primary border-primary/20",
            },
            {
              label: "Rejected",
              className:
                "bg-destructive/10 text-destructive border-destructive/20",
            },
          ].map((item) => (
            <Badge key={item.label} className={`${item.className} font-normal`}>
              {item.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Modals */}
      <SubmitClaimModal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
      />
      <ClaimDetailModal
        claim={detailClaim}
        waqf={detailWaqf}
        relatedAppeal={detailAppeal}
        open={detailClaim !== null}
        onClose={() => setDetailClaim(null)}
        onAppeal={(c) => {
          setDetailClaim(null);
          setAppealClaim(c);
        }}
      />
      <AppealModal
        claim={appealClaim}
        open={appealClaim !== null}
        onClose={() => setAppealClaim(null)}
      />
    </Layout>
  );
}
