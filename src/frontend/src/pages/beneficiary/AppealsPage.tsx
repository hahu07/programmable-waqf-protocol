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
  ChevronLeft,
  ChevronRight,
  FileText,
  Plus,
  Scale,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { AppealStatus } from "../../backend";
import type { Appeal, Claim } from "../../backend";
import { Layout } from "../../components/Layout";
import { AppealDetailModal } from "../../components/beneficiary/AppealDetailModal";
import { AppealRow } from "../../components/beneficiary/AppealRow";
import { SubmitAppealModal } from "../../components/beneficiary/SubmitAppealModal";
import { useListAppeals } from "../../hooks/useAppeals";
import { isEligibleForAppeal, useMyClaimsQuery } from "../../hooks/useClaims";
import {
  generateSampleAppeals,
  generateSampleClaims,
} from "../../lib/sampleData";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function StarOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 4L37 20H54L41 30L46 46L32 37L18 46L23 30L10 20H27Z"
        fill="currentColor"
        opacity="0.12"
        className="text-primary"
      />
      <path
        d="M32 10L36 22H49L39 29.5L43 42L32 35.5L21 42L25 29.5L15 22H28Z"
        fill="currentColor"
        opacity="0.08"
        className="text-accent"
      />
    </svg>
  );
}

type FilterTab = "all" | AppealStatus;

const STATUS_TABS: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: AppealStatus.Submitted, label: "Submitted" },
  { value: AppealStatus.AdminReview, label: "Admin Review" },
  { value: AppealStatus.ShariahReview, label: "Shariah Review" },
  { value: AppealStatus.Resolved, label: "Resolved" },
];

const PAGE_SIZE = 8;

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AppealsPage() {
  const { data: backendAppeals, isLoading: appealsLoading } = useListAppeals();
  const { data: backendClaims, isLoading: claimsLoading } = useMyClaimsQuery();

  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [page, setPage] = useState(1);
  const [selectedAppeal, setSelectedAppeal] = useState<Appeal | null>(null);
  const [appealModalOpen, setAppealModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);

  const isLoading = appealsLoading || claimsLoading;

  const allAppeals: Appeal[] =
    backendAppeals && backendAppeals.length > 0
      ? backendAppeals
      : generateSampleAppeals();

  const allClaims: Claim[] =
    backendClaims && backendClaims.length > 0
      ? backendClaims
      : generateSampleClaims();

  const eligibleClaims = useMemo(
    () => allClaims.filter(isEligibleForAppeal),
    [allClaims],
  );

  const filtered = useMemo(() => {
    const sorted = [...allAppeals].sort((a, b) =>
      Number(b.submissionDate - a.submissionDate),
    );
    return activeTab === "all"
      ? sorted
      : sorted.filter((a) => a.status === activeTab);
  }, [allAppeals, activeTab]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const clampedPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (clampedPage - 1) * PAGE_SIZE,
    clampedPage * PAGE_SIZE,
  );

  // Counts per status for badge hints
  const statusCounts = useMemo(() => {
    const counts: Partial<Record<FilterTab, number>> = {
      all: allAppeals.length,
    };
    for (const a of allAppeals) {
      counts[a.status] = (counts[a.status] ?? 0) + 1;
    }
    return counts;
  }, [allAppeals]);

  function openNewAppeal(claim?: Claim) {
    setSelectedClaim(claim ?? null);
    setAppealModalOpen(true);
  }

  function openDetail(appeal: Appeal) {
    setSelectedAppeal(appeal);
    setDetailModalOpen(true);
  }

  function handleTabChange(tab: FilterTab) {
    setActiveTab(tab);
    setPage(1);
  }

  return (
    <Layout
      title="My Appeals"
      subtitle="Track and manage your claim appeal cases"
      actions={
        eligibleClaims.length > 0 ? (
          <Button
            size="sm"
            onClick={() => openNewAppeal()}
            data-ocid="new-appeal-btn"
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" />
            New Appeal
          </Button>
        ) : undefined
      }
    >
      <div className="p-4 lg:p-6 space-y-6">
        {/* Summary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            {
              label: "Total Appeals",
              value: allAppeals.length,
              color: "text-foreground",
              ocid: "stat-total",
            },
            {
              label: "Pending Review",
              value:
                (statusCounts[AppealStatus.Submitted] ?? 0) +
                (statusCounts[AppealStatus.AdminReview] ?? 0),
              color: "text-accent",
              ocid: "stat-pending",
            },
            {
              label: "Shariah Review",
              value: statusCounts[AppealStatus.ShariahReview] ?? 0,
              color: "text-blue-600",
              ocid: "stat-shariah",
            },
            {
              label: "Resolved",
              value: statusCounts[AppealStatus.Resolved] ?? 0,
              color: "text-primary",
              ocid: "stat-resolved",
            },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <Card className="card-elevated" data-ocid={s.ocid}>
                <CardContent className="p-4">
                  {isLoading ? (
                    <Skeleton className="h-6 w-12 mb-1" />
                  ) : (
                    <p className={`font-display text-2xl font-bold ${s.color}`}>
                      {s.value}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {s.label}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Eligible claims callout */}
        {!isLoading && eligibleClaims.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-accent/30 bg-accent/5 p-4 flex items-start gap-3"
            data-ocid="eligible-claims-callout"
          >
            <AlertCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">
                {eligibleClaims.length} claim
                {eligibleClaims.length !== 1 ? "s" : ""} eligible for appeal
              </p>
              <p className="text-xs text-muted-foreground mt-0.5 mb-3">
                You may appeal rejected claims or claims that were approved but
                not yet released.
              </p>
              <div className="flex flex-wrap gap-2">
                {eligibleClaims.slice(0, 4).map((c) => (
                  <button
                    key={c.id.toString()}
                    type="button"
                    onClick={() => openNewAppeal(c)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-card border border-border hover:border-accent/50 transition-smooth"
                    data-ocid="eligible-claim-chip"
                  >
                    <FileText className="h-3 w-3 text-muted-foreground" />
                    Claim #{c.id.toString()}
                    <Badge className="bg-destructive/10 text-destructive border-destructive/20 text-xs px-1.5 py-0 ml-1">
                      {c.status}
                    </Badge>
                  </button>
                ))}
                {eligibleClaims.length > 4 && (
                  <span className="text-xs text-muted-foreground self-center">
                    +{eligibleClaims.length - 4} more
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Status filter tabs */}
        <div className="flex items-center gap-1 bg-muted/40 rounded-full p-1 w-fit flex-wrap">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => handleTabChange(tab.value)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-smooth flex items-center gap-1.5 ${
                activeTab === tab.value
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid={`filter-tab-${tab.value}`}
            >
              {tab.label}
              {(statusCounts[tab.value] ?? 0) > 0 && (
                <span
                  className={`text-xs rounded-full px-1.5 py-0 font-semibold ${
                    activeTab === tab.value
                      ? "bg-primary-foreground/20 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {statusCounts[tab.value]}
                </span>
              )}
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
            appeal{filtered.length !== 1 ? "s" : ""}
            {activeTab !== "all" ? " (filtered)" : ""}
          </p>
        )}

        {/* Appeals table */}
        <Card className="card-elevated overflow-hidden">
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <Scale className="h-4 w-4 text-primary" />
              Appeal Cases
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 mt-4">
            {isLoading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 text-center"
                data-ocid="empty-appeals"
              >
                <StarOrnament className="w-16 h-16" />
                <p className="text-sm font-medium text-foreground mt-2">
                  {activeTab === "all"
                    ? "No appeals yet"
                    : `No ${STATUS_TABS.find((t) => t.value === activeTab)?.label} appeals`}
                </p>
                <p className="text-xs text-muted-foreground mt-1 max-w-xs">
                  {activeTab === "all"
                    ? "When you submit an appeal for a rejected or delayed claim, it will appear here."
                    : "Try switching to a different status tab."}
                </p>
                {eligibleClaims.length > 0 && activeTab === "all" && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-4"
                    onClick={() => openNewAppeal()}
                    data-ocid="empty-new-appeal-btn"
                  >
                    <Plus className="h-3.5 w-3.5 mr-1.5" />
                    Submit Your First Appeal
                  </Button>
                )}
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/40">
                        <TableHead className="w-[100px]">Claim Ref</TableHead>
                        <TableHead>Grounds</TableHead>
                        <TableHead>Submitted</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Decision</TableHead>
                        <TableHead>Reviewer Notes</TableHead>
                        <TableHead className="w-[80px]" />
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginated.map((appeal) => (
                        <AppealRow
                          key={appeal.id.toString()}
                          appeal={appeal}
                          onOpen={openDetail}
                        />
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {totalPages > 1 && (
                  <div className="flex items-center justify-between px-4 py-3 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      Page {clampedPage} of {totalPages}
                    </p>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={clampedPage <= 1}
                        aria-label="Previous page"
                        data-ocid="pagination-prev"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      {Array.from(
                        { length: Math.min(totalPages, 5) },
                        (_, i) => {
                          const pg = i + 1;
                          return (
                            <button
                              key={pg}
                              type="button"
                              onClick={() => setPage(pg)}
                              className={`w-7 h-7 rounded text-xs font-medium transition-smooth ${
                                clampedPage === pg
                                  ? "bg-primary text-primary-foreground"
                                  : "text-muted-foreground hover:bg-muted"
                              }`}
                              data-ocid={`pagination-page-${pg}`}
                            >
                              {pg}
                            </button>
                          );
                        },
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setPage((p) => Math.min(totalPages, p + 1))
                        }
                        disabled={clampedPage >= totalPages}
                        aria-label="Next page"
                        data-ocid="pagination-next"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Compliance callout */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3">
          <Scale className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              How the appeals process works
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Submit an appeal for any rejected claim or an approved claim that
              has not been released. The Admin reviews first and may accept,
              reject, or escalate to the Shariah Board. A Shariah Board binding
              ruling always returns the claim to the full re-signature queue —
              it never bypasses the approval workflow.
            </p>
          </div>
        </div>
      </div>

      {/* Modals */}
      <SubmitAppealModal
        open={appealModalOpen}
        onClose={() => {
          setAppealModalOpen(false);
          setSelectedClaim(null);
        }}
        claim={selectedClaim}
      />
      <AppealDetailModal
        appeal={selectedAppeal}
        open={detailModalOpen}
        onClose={() => {
          setDetailModalOpen(false);
          setSelectedAppeal(null);
        }}
      />
    </Layout>
  );
}
