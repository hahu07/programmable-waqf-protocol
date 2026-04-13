import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BookOpen, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "../../components/EmptyState";
import { Layout } from "../../components/Layout";
import { CausePendingCard } from "../../components/shariah/PendingItemCard";
import { ReviewModal } from "../../components/shariah/ReviewModal";
import { useApproveCause, useRejectCause } from "../../hooks/useCauses";
import { usePendingApprovals } from "../../hooks/useWaqfs";
import { generateSampleCauses } from "../../lib/sampleData";
import type { Cause } from "../../types";
import { CauseStatus } from "../../types";

export default function ShariahPendingPage() {
  const { data: pending } = usePendingApprovals();
  const approveCause = useApproveCause();
  const rejectCause = useRejectCause();

  const [reviewTarget, setReviewTarget] = useState<{
    type: "cause";
    entity: Cause;
  } | null>(null);
  const [search, setSearch] = useState("");

  const pendingCauses = pending?.causes?.length
    ? pending.causes
    : generateSampleCauses().filter(
        (c) => c.status === CauseStatus.UnderReview,
      );

  const filteredCauses = useMemo(
    () =>
      pendingCauses.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase()),
      ),
    [pendingCauses, search],
  );

  async function handleApprove(notes: string) {
    if (!reviewTarget) return;
    try {
      await approveCause.mutateAsync({ id: reviewTarget.entity.id, notes });
      toast.success("Cause approved successfully.");
    } catch {
      toast.error("Approval failed. Please try again.");
    }
    setReviewTarget(null);
  }

  async function handleReject(notes: string) {
    if (!reviewTarget) return;
    try {
      await rejectCause.mutateAsync({ id: reviewTarget.entity.id, notes });
      toast.success("Cause rejected with notes.");
    } catch {
      toast.error("Rejection failed. Please try again.");
    }
    setReviewTarget(null);
  }

  const isPending = approveCause.isPending || rejectCause.isPending;

  return (
    <Layout
      title="Pending Reviews"
      subtitle={`${pendingCauses.length} cause${pendingCauses.length !== 1 ? "s" : ""} awaiting Shariah approval`}
    >
      {reviewTarget && (
        <ReviewModal
          target={reviewTarget}
          onApprove={handleApprove}
          onReject={handleReject}
          onClose={() => setReviewTarget(null)}
          isPending={isPending}
        />
      )}

      <div className="p-6 space-y-5">
        {/* Search Bar */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search causes by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
            data-ocid="pending-search"
          />
        </div>

        {filteredCauses.length === 0 && (
          <EmptyState
            icon={BookOpen}
            title="No causes pending review"
            description={
              search
                ? `No causes matching "${search}"`
                : "All causes have been reviewed."
            }
          />
        )}

        {/* Pending Causes */}
        {filteredCauses.length > 0 && (
          <Card className="card-elevated">
            <CardHeader className="pb-3">
              <CardTitle className="text-heading text-base flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" />
                Causes Under Review
                <Badge
                  variant="outline"
                  className="bg-primary/10 text-primary border-primary/30"
                >
                  {filteredCauses.length}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredCauses.map((c) => (
                  <CausePendingCard
                    key={c.id.toString()}
                    cause={c}
                    onReview={() =>
                      setReviewTarget({ type: "cause", entity: c })
                    }
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}
