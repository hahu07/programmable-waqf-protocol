import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { AlertCircle, ChevronDown, ChevronUp, Plus, Scale } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../../components/Layout";
import { useCreateDispute, useMyDisputesQuery } from "../../hooks/useDisputes";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import { type Dispute, DisputeStatus, WaqfType } from "../../types";

// ─── Status badge config ──────────────────────────────────────────────────────
function getDisputeStatusConfig(status: DisputeStatus): {
  label: string;
  className: string;
} {
  switch (status) {
    case DisputeStatus.Open:
      return {
        label: "Open",
        className: "bg-yellow-50 text-yellow-700 border border-yellow-300",
      };
    case DisputeStatus.UnderReview:
      return {
        label: "Under Review",
        className: "bg-blue-50 text-blue-700 border border-blue-300",
      };
    case DisputeStatus.Mediation:
      return {
        label: "Mediation",
        className: "bg-orange-50 text-orange-700 border border-orange-300",
      };
    case DisputeStatus.Escalated:
      return {
        label: "Escalated",
        className:
          "bg-destructive/10 text-destructive border border-destructive/30",
      };
    case DisputeStatus.Resolved:
      return {
        label: "Resolved",
        className: "bg-primary/10 text-primary border border-primary/30",
      };
    case DisputeStatus.Closed:
      return {
        label: "Closed",
        className: "bg-muted/60 text-muted-foreground border border-border",
      };
  }
}

// ─── Dispute card ─────────────────────────────────────────────────────────────
interface DisputeCardProps {
  dispute: Dispute;
  waqfName: string;
}

function DisputeCard({ dispute, waqfName }: DisputeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const statusConfig = getDisputeStatusConfig(dispute.status);
  const createdDate = new Date(
    Number(dispute.createdAt / BigInt(1_000_000)),
  ).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <Card
      className="card-elevated transition-smooth"
      data-ocid={`dispute-card-${dispute.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-heading text-base font-semibold text-foreground truncate">
              {dispute.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="font-medium text-primary">{waqfName}</span>
              <span>·</span>
              <span>{createdDate}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Badge
              className={cn(
                "text-xs font-semibold tracking-wide rounded-full px-3 py-1",
                statusConfig.className,
              )}
            >
              {statusConfig.label}
            </Badge>
            <button
              type="button"
              aria-label={expanded ? "Collapse" : "Expand"}
              onClick={() => setExpanded((e) => !e)}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
              data-ocid={`dispute-expand-${dispute.id}`}
            >
              {expanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
        {!expanded && (
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {dispute.description}
          </p>
        )}
      </CardHeader>

      {expanded && (
        <CardContent className="pt-0 space-y-4">
          <div className="geometric-divider" />

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Description
            </h4>
            <p className="text-sm text-foreground leading-relaxed">
              {dispute.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
              Evidence
            </h4>
            <p className="text-sm text-foreground leading-relaxed arabesque-border">
              {dispute.evidence}
            </p>
          </div>

          {dispute.mediationNotes && (
            <div className="rounded-lg bg-orange-50 border border-orange-200 p-3">
              <h4 className="text-xs font-semibold text-orange-700 uppercase tracking-wider mb-1">
                Mediation Notes
              </h4>
              <p className="text-sm text-orange-800 leading-relaxed">
                {dispute.mediationNotes}
              </p>
            </div>
          )}

          {dispute.rulingNotes && (
            <div className="rounded-lg bg-primary/5 border border-primary/20 p-3">
              <h4 className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                Shariah Board Ruling
              </h4>
              <p className="text-sm text-foreground leading-relaxed">
                {dispute.rulingNotes}
              </p>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}

// ─── Raise Dispute Modal ──────────────────────────────────────────────────────
interface RaiseDisputeModalProps {
  open: boolean;
  onClose: () => void;
  jointWaqfs: Array<{ id: bigint; name: string }>;
}

function RaiseDisputeModal({
  open,
  onClose,
  jointWaqfs,
}: RaiseDisputeModalProps) {
  const createDispute = useCreateDispute();
  const [waqfId, setWaqfId] = useState<string>("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [evidence, setEvidence] = useState("");

  function handleClose() {
    setWaqfId("");
    setTitle("");
    setDescription("");
    setEvidence("");
    onClose();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!waqfId || !title.trim() || !description.trim() || !evidence.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await createDispute.mutateAsync({
        waqfId: BigInt(waqfId),
        title: title.trim(),
        description: description.trim(),
        evidence: evidence.trim(),
      });
      toast.success(
        "Dispute raised successfully. The admin has been notified.",
      );
      handleClose();
    } catch {
      toast.error("Failed to raise dispute. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-heading text-lg flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            Raise a Dispute
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 mt-2">
          <div className="space-y-1.5">
            <Label htmlFor="dispute-waqf">
              Joint Waqf <span className="text-destructive">*</span>
            </Label>
            <Select value={waqfId} onValueChange={setWaqfId}>
              <SelectTrigger id="dispute-waqf" data-ocid="dispute-waqf-select">
                <SelectValue placeholder="Select a Joint Waqf…" />
              </SelectTrigger>
              <SelectContent>
                {jointWaqfs.map((w) => (
                  <SelectItem key={w.id.toString()} value={w.id.toString()}>
                    {w.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dispute-title">
              Dispute Title <span className="text-destructive">*</span>
            </Label>
            <Input
              id="dispute-title"
              placeholder="e.g. Yield allocation disagreement"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
              data-ocid="dispute-title-input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dispute-description">
              Description <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="dispute-description"
              placeholder="Describe the disagreement in detail — what happened and what resolution you seek."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="resize-none"
              data-ocid="dispute-description-input"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dispute-evidence">
              Supporting Evidence <span className="text-destructive">*</span>
            </Label>
            <Textarea
              id="dispute-evidence"
              placeholder="Cite relevant documents, dates, agreements, or references that support your position."
              value={evidence}
              onChange={(e) => setEvidence(e.target.value)}
              rows={3}
              className="resize-none"
              data-ocid="dispute-evidence-input"
            />
          </div>

          <div className="flex justify-end gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={createDispute.isPending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createDispute.isPending}
              data-ocid="dispute-submit-btn"
            >
              {createDispute.isPending ? "Submitting…" : "Submit Dispute"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Loading skeletons ────────────────────────────────────────────────────────
function DisputeSkeletons() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="card-elevated">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2">
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
              </div>
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <Skeleton className="h-4 w-full mt-2" />
            <Skeleton className="h-4 w-4/5" />
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

// ─── Islamic geometric empty state ────────────────────────────────────────────
function DisputeEmptyState({ onRaise }: { onRaise: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      data-ocid="disputes-empty-state"
    >
      {/* Islamic geometric SVG pattern */}
      <div className="mb-6 relative">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          className="opacity-30"
          aria-hidden="true"
        >
          <polygon
            points="40,4 47,27 72,27 52,42 59,65 40,50 21,65 28,42 8,27 33,27"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-primary"
          />
          <polygon
            points="40,12 45,29 63,29 49,39 54,57 40,47 26,57 31,39 17,29 35,29"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-accent"
          />
          <circle
            cx="40"
            cy="40"
            r="6"
            fill="currentColor"
            className="text-primary"
            fillOpacity="0.15"
          />
        </svg>
        <div className="absolute inset-0 rounded-full bg-primary/8 blur-xl" />
      </div>
      <h3 className="text-heading text-lg font-semibold text-foreground mb-2">
        No disputes raised
      </h3>
      <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-6">
        You have not raised any disputes on your Joint Waqfs. If a disagreement
        arises with a co-donor, you can raise a formal dispute here.
      </p>
      <Button onClick={onRaise} data-ocid="disputes-empty-cta">
        <Plus className="h-4 w-4 mr-2" />
        Raise a Dispute
      </Button>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function DisputesPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const { data: disputes, isLoading: disputesLoading } = useMyDisputesQuery();
  const { data: allWaqfs, isLoading: waqfsLoading } = useMyWaqfs();

  const jointWaqfs = (allWaqfs ?? []).filter(
    (w) => w.waqfType === WaqfType.Joint,
  );
  const isNotCoFounder = !waqfsLoading && jointWaqfs.length === 0;
  const isLoading = disputesLoading || waqfsLoading;

  const jointWaqfOptions = jointWaqfs.map((w) => ({
    id: w.id,
    name: w.name,
  }));

  // Build a quick id→name lookup
  const waqfNameMap: Record<string, string> = {};
  for (const w of allWaqfs ?? []) {
    waqfNameMap[w.id.toString()] = w.name;
  }

  return (
    <Layout
      title="My Disputes"
      subtitle="Joint Waqf co-donor dispute management"
      actions={
        !isNotCoFounder ? (
          <Button
            size="sm"
            onClick={() => setModalOpen(true)}
            data-ocid="raise-dispute-btn"
            disabled={jointWaqfs.length === 0}
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Raise a Dispute
          </Button>
        ) : undefined
      }
    >
      <div className="p-4 lg:p-8 space-y-8 max-w-4xl mx-auto">
        {/* Page header — Amiri serif with gold underline */}
        <div className="space-y-1">
          <h2
            className="font-display text-3xl font-bold text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            My Disputes
          </h2>
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-12 bg-[#f59e0b] rounded-full" />
            <div className="h-0.5 w-4 bg-primary/30 rounded-full" />
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Formally raise and track co-donor disputes on your Joint Waqfs. All
            disputes are reviewed by the Admin and, if unresolved, escalated to
            the Shariah Board for a binding ruling.
          </p>
        </div>

        {/* Not co-founder banner */}
        {isNotCoFounder && (
          <div
            className="flex items-start gap-3 rounded-lg border border-accent/30 bg-accent/8 p-4"
            aria-live="polite"
            data-ocid="not-cofounder-banner"
          >
            <AlertCircle className="h-5 w-5 text-[#f59e0b] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                No Joint Waqf memberships found
              </p>
              <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">
                You are not a co-donor of any Joint Waqf. Disputes can only be
                raised by co-donors. If you believe this is an error, contact
                the Waqf administrator.
              </p>
            </div>
          </div>
        )}

        {/* Disputes list */}
        {isLoading ? (
          <DisputeSkeletons />
        ) : !disputes || disputes.length === 0 ? (
          <div className="rounded-xl border border-border bg-card">
            <DisputeEmptyState onRaise={() => setModalOpen(true)} />
          </div>
        ) : (
          <div className="space-y-4" data-ocid="disputes-list">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {disputes.length} dispute{disputes.length !== 1 ? "s" : ""}{" "}
                found
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setModalOpen(true)}
                disabled={isNotCoFounder}
                data-ocid="raise-dispute-btn-secondary"
              >
                <Plus className="h-4 w-4 mr-1.5" />
                Raise a Dispute
              </Button>
            </div>
            {disputes.map((dispute) => (
              <DisputeCard
                key={dispute.id.toString()}
                dispute={dispute}
                waqfName={
                  waqfNameMap[dispute.waqfId.toString()] ?? "Joint Waqf"
                }
              />
            ))}
          </div>
        )}
      </div>

      <RaiseDisputeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        jointWaqfs={jointWaqfOptions}
      />
    </Layout>
  );
}
