import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  Banknote,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Globe,
  History,
  Loader2,
  RefreshCw,
  User,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../../components/Layout";
import {
  useApprovePayment,
  useDonorContributionHistory,
  usePendingBankTransfers,
  useRejectPayment,
} from "../../hooks/usePayments";
import type { ContributionWithDonor } from "../../types";
import { Currency, PaymentMethod, PaymentStatus } from "../../types";

const PAGE_SIZE = 10;

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€",
};

const REJECT_REASONS = [
  "Insufficient proof",
  "Amount mismatch",
  "Invalid document",
  "Duplicate submission",
  "Expired transfer",
  "Other",
] as const;

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatAmount(amount: bigint, currency: Currency): string {
  const sym = CURRENCY_SYMBOLS[currency] ?? "";
  const n = Number(amount);
  if (n >= 1_000_000) return `${sym}${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${sym}${(n / 1_000).toFixed(0)}K`;
  return `${sym}${n.toLocaleString()}`;
}

function methodLabel(method: PaymentMethod): string {
  if (method === PaymentMethod.Card) return "Card";
  if (method === PaymentMethod.BankTransferLocal) return "Local Bank Transfer";
  if (method === PaymentMethod.BankTransferInternational)
    return "International Bank Transfer";
  return String(method);
}

// ─── Proof-of-payment viewer ───────────────────────────────────────────────
function ProofViewer({ url }: { url: string | undefined }) {
  if (!url) {
    return (
      <span className="text-xs text-muted-foreground italic">
        No proof uploaded
      </span>
    );
  }
  const isImage =
    url.startsWith("data:image/") || /\.(jpe?g|png|gif|webp)(\?|$)/i.test(url);
  if (isImage) {
    return (
      <img
        src={url}
        alt="Proof of payment"
        className="mt-2 max-h-[200px] w-auto rounded-md border border-border object-contain"
      />
    );
  }
  return (
    <a
      href={url}
      download="proof-of-payment"
      className="mt-1 inline-flex items-center gap-1.5 text-xs text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
      target="_blank"
      rel="noreferrer"
      data-ocid="download-proof-link"
    >
      <Download className="h-3.5 w-3.5" />
      Download proof
    </a>
  );
}

// ─── Reject modal ──────────────────────────────────────────────────────────
interface RejectModalProps {
  contribution: ContributionWithDonor | null;
  open: boolean;
  onClose: () => void;
}

function RejectModal({ contribution, open, onClose }: RejectModalProps) {
  const rejectPayment = useRejectPayment();
  const [selectedReason, setSelectedReason] = useState<string>("");
  const [additionalNote, setAdditionalNote] = useState("");

  function handleClose() {
    setSelectedReason("");
    setAdditionalNote("");
    onClose();
  }

  async function handleConfirm() {
    if (!contribution || !selectedReason) return;
    const combinedReason = additionalNote.trim()
      ? `${selectedReason}: ${additionalNote.trim()}`
      : selectedReason;
    try {
      await rejectPayment.mutateAsync({
        contributionId: contribution.id,
        reason: combinedReason,
      });
      toast.success("Transfer rejected", {
        description: `Contribution #${contribution.transactionId} has been rejected.`,
      });
      handleClose();
    } catch {
      toast.error("Rejection failed", { description: "Please try again." });
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        className="max-w-md w-full"
        data-ocid="reject-transfer-modal"
      >
        <DialogHeader>
          <DialogTitle className="text-heading flex items-center gap-2">
            <XCircle className="h-5 w-5 text-destructive flex-shrink-0" />
            Reject Transfer
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-5 mt-1">
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Select reason <span className="text-destructive">*</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {REJECT_REASONS.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setSelectedReason(reason)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    selectedReason === reason
                      ? "bg-destructive/10 border-destructive/60 text-destructive"
                      : "bg-muted/40 border-border text-muted-foreground hover:border-destructive/40 hover:text-destructive",
                  )}
                  data-ocid={`reject-reason-chip-${reason.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="reject-note">
              Additional details{" "}
              <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="reject-note"
              placeholder="Add additional details (optional)"
              rows={2}
              value={additionalNote}
              onChange={(e) => setAdditionalNote(e.target.value)}
              data-ocid="reject-note-input"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              disabled={rejectPayment.isPending}
              data-ocid="reject-modal-cancel-btn"
            >
              Cancel
            </Button>
            <Button
              variant="outline"
              className="flex-1 border-destructive/40 text-destructive hover:bg-destructive/10"
              onClick={handleConfirm}
              disabled={!selectedReason || rejectPayment.isPending}
              data-ocid="reject-modal-confirm-btn"
            >
              {rejectPayment.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <XCircle className="mr-1.5 h-4 w-4" />
                  Confirm Reject
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Donor history drawer ──────────────────────────────────────────────────
interface DonorHistoryDrawerProps {
  donorPrincipal: string | null;
  donorName: string;
  open: boolean;
  onClose: () => void;
}

function statusBadgeClass(status: PaymentStatus): string {
  if (status === PaymentStatus.Completed)
    return "bg-primary/10 text-primary border-primary/30";
  if (status === PaymentStatus.Pending)
    return "bg-accent/15 text-amber-700 border-accent/40";
  return "bg-destructive/10 text-destructive border-destructive/30";
}

function statusIcon(status: PaymentStatus) {
  if (status === PaymentStatus.Completed)
    return <CheckCircle2 className="h-3 w-3" />;
  if (status === PaymentStatus.Pending) return <Clock className="h-3 w-3" />;
  return <XCircle className="h-3 w-3" />;
}

function DonorHistoryDrawer({
  donorPrincipal,
  donorName,
  open,
  onClose,
}: DonorHistoryDrawerProps) {
  const { data, isLoading } = useDonorContributionHistory(
    open ? donorPrincipal : null,
  );

  const contributions = data ?? [];
  const displayName = donorName.trim() || "Unknown Donor";

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-xl flex flex-col p-0 overflow-hidden"
        data-ocid="donor-history-drawer"
      >
        {/* Header */}
        <SheetHeader className="px-6 py-5 border-b border-border bg-card flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-2.5 flex-shrink-0">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <SheetTitle className="font-display text-lg font-bold text-foreground leading-tight truncate">
                {displayName}'s Contributions
              </SheetTitle>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                Full contribution history across all waqfs
              </p>
            </div>
          </div>
        </SheetHeader>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {/* Loading state */}
          {isLoading && (
            <div className="space-y-3" data-ocid="donor-history-loading">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-4 space-y-2"
                >
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-56" />
                  <Skeleton className="h-3 w-24" />
                </div>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!isLoading && contributions.length === 0 && (
            <div
              className="flex flex-col items-center justify-center py-16 gap-4"
              data-ocid="donor-history-empty"
            >
              <div className="rounded-full bg-muted/50 p-4">
                <History className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="text-center space-y-1">
                <p className="font-display text-base font-semibold text-foreground">
                  No contributions found
                </p>
                <p className="text-sm text-muted-foreground max-w-xs">
                  {displayName} has no recorded contributions across any waqf.
                </p>
              </div>
            </div>
          )}

          {/* Contribution list */}
          {!isLoading && contributions.length > 0 && (
            <>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider pb-1">
                {contributions.length} contribution
                {contributions.length !== 1 ? "s" : ""} — newest first
              </p>
              {contributions.map((c, idx) => (
                <div
                  key={`${c.id.toString()}-${idx}`}
                  className="rounded-xl border border-border bg-card p-4 space-y-2.5 hover:border-primary/30 transition-colors"
                  data-ocid="donor-history-row"
                >
                  {/* Top row: waqf name + status badge */}
                  <div className="flex items-start justify-between gap-2 min-w-0">
                    <p
                      className="text-sm font-semibold text-foreground truncate min-w-0 font-display"
                      title={c.waqfName}
                    >
                      {c.waqfName}
                    </p>
                    <Badge
                      variant="outline"
                      className={cn(
                        "flex-shrink-0 flex items-center gap-1 text-xs font-medium",
                        statusBadgeClass(c.paymentStatus),
                      )}
                    >
                      {statusIcon(c.paymentStatus)}
                      {c.paymentStatus}
                    </Badge>
                  </div>

                  {/* Meta row */}
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                    <span>
                      <span className="text-muted-foreground/70">Amount: </span>
                      <span className="font-bold text-foreground">
                        {formatAmount(c.amount, c.currency)}
                      </span>
                    </span>
                    <span>
                      <span className="text-muted-foreground/70">Date: </span>
                      <span className="text-foreground">
                        {formatDate(c.timestamp)}
                      </span>
                    </span>
                    <span>
                      <span className="text-muted-foreground/70">Method: </span>
                      <span className="text-foreground">
                        {methodLabel(c.paymentMethod)}
                      </span>
                    </span>
                  </div>

                  {/* Transaction ref */}
                  <p className="text-xs text-muted-foreground font-mono">
                    Ref:{" "}
                    <span className="text-foreground">
                      {c.transactionId.slice(0, 16)}…
                    </span>
                  </p>
                </div>
              ))}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border bg-muted/30 flex-shrink-0">
          <p className="text-xs text-muted-foreground text-center">
            Showing all contributions across all waqfs for this donor
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// ─── Transfer card ─────────────────────────────────────────────────────────
interface TransferCardProps {
  contribution: ContributionWithDonor;
  onApprove: (c: ContributionWithDonor) => void;
  onReject: (c: ContributionWithDonor) => void;
  onViewDonorHistory: (c: ContributionWithDonor) => void;
  approvingId: bigint | null;
}

function TransferCard({
  contribution,
  onApprove,
  onReject,
  onViewDonorHistory,
  approvingId,
}: TransferCardProps) {
  const isApprovingThis = approvingId === contribution.id;
  const isLocal =
    contribution.paymentMethod === PaymentMethod.BankTransferLocal;
  const rawPrincipal = contribution.donorPrincipal?.toString() ?? "";
  const donorDisplayName =
    contribution.donorName?.trim() ||
    (rawPrincipal ? `${rawPrincipal.slice(0, 12)}…` : "") ||
    "Unknown Donor";

  return (
    <Card className="card-elevated" data-ocid="pending-transfer-card">
      <CardContent className="pt-5 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          {/* Left: icon + method badge */}
          <div className="flex-shrink-0">
            <div className="rounded-xl bg-primary/10 p-3">
              {isLocal ? (
                <Banknote className="h-5 w-5 text-primary" />
              ) : (
                <Globe className="h-5 w-5 text-primary" />
              )}
            </div>
          </div>

          {/* Center: details */}
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="text-xs border-primary/30 text-primary bg-primary/5"
              >
                {methodLabel(contribution.paymentMethod)}
              </Badge>
              <span className="text-xs text-muted-foreground">
                Waqf #{contribution.waqfId.toString()}
              </span>
            </div>

            {/* Donor name — clickable to open history */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Donor:</span>
              <button
                type="button"
                onClick={() => onViewDonorHistory(contribution)}
                className="text-sm font-semibold text-primary underline underline-offset-2 hover:text-primary/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                data-ocid="donor-name-link"
                aria-label={`View contribution history for ${donorDisplayName}`}
              >
                {donorDisplayName}
              </button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
              <div>
                <span className="text-muted-foreground text-xs">Amount: </span>
                <span className="font-bold text-foreground">
                  {formatAmount(contribution.amount, contribution.currency)}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground text-xs">
                  Submitted:{" "}
                </span>
                <span className="text-foreground text-xs">
                  {formatDate(contribution.timestamp)}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground text-xs">Ref: </span>
                <span className="font-mono text-xs text-foreground">
                  {contribution.transactionId.slice(0, 12)}…
                </span>
              </div>
            </div>

            {contribution.notes && (
              <p className="text-xs text-muted-foreground italic truncate">
                Note: {contribution.notes}
              </p>
            )}

            {/* Proof of payment */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                Proof of payment
              </p>
              <ProofViewer url={contribution.proofOfPaymentUrl} />
            </div>
          </div>

          {/* Right: actions */}
          <div className="flex sm:flex-col gap-2 flex-shrink-0">
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => onApprove(contribution)}
              disabled={!!approvingId}
              data-ocid="approve-transfer-btn"
            >
              {isApprovingThis ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <>
                  <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                  Approve
                </>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-destructive/40 text-destructive hover:bg-destructive/10"
              onClick={() => onReject(contribution)}
              disabled={!!approvingId}
              data-ocid="reject-transfer-btn"
            >
              <XCircle className="mr-1.5 h-3.5 w-3.5" />
              Reject
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Pagination ────────────────────────────────────────────────────────────
interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div
      className="flex items-center justify-center gap-1 pt-2"
      data-ocid="pagination-controls"
    >
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        data-ocid="pagination-prev"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      {pages.map((p) => (
        <Button
          key={p}
          variant={p === currentPage ? "default" : "ghost"}
          size="sm"
          className={cn(
            "h-8 w-8 p-0 text-xs",
            p === currentPage && "bg-primary text-primary-foreground",
          )}
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? "page" : undefined}
          data-ocid={`pagination-page-${p}`}
        >
          {p}
        </Button>
      ))}
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        data-ocid="pagination-next"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────
export default function AdminPaymentsPage() {
  const { data, isLoading, isError, refetch } = usePendingBankTransfers();
  const approvePayment = useApprovePayment();

  const [page, setPage] = useState(1);
  const [approvingId, setApprovingId] = useState<bigint | null>(null);
  const [rejectTarget, setRejectTarget] =
    useState<ContributionWithDonor | null>(null);
  const [historyDonor, setHistoryDonor] = useState<{
    principal: string;
    name: string;
  } | null>(null);

  const pending = data ?? [];
  const totalPages = Math.max(1, Math.ceil(pending.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = pending.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  async function handleApprove(c: ContributionWithDonor) {
    setApprovingId(c.id);
    try {
      await approvePayment.mutateAsync(c.id);
      toast.success("Transfer approved", {
        description: `Contribution #${c.transactionId} is now marked as completed.`,
      });
    } catch {
      toast.error("Approval failed", { description: "Please try again." });
    } finally {
      setApprovingId(null);
    }
  }

  function handleViewDonorHistory(c: ContributionWithDonor) {
    setHistoryDonor({
      principal: c.donorPrincipal.toText(),
      name: c.donorName?.trim() || "Unknown Donor",
    });
  }

  return (
    <Layout
      title="Payment Approvals"
      subtitle="Review and approve pending bank transfer payments"
    >
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-primary/10 p-2.5">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-heading text-xl font-bold text-foreground">
                Pending Bank Transfers
              </h1>
              {!isLoading && !isError && (
                <p className="text-xs text-muted-foreground mt-0.5">
                  {pending.length === 0
                    ? "No pending transfers"
                    : `${pending.length} transfer${pending.length !== 1 ? "s" : ""} awaiting review`}
                </p>
              )}
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isLoading}
            data-ocid="refresh-payments-btn"
          >
            <RefreshCw
              className={cn("h-3.5 w-3.5 mr-1.5", isLoading && "animate-spin")}
            />
            Refresh
          </Button>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div className="space-y-4" data-ocid="payments-loading">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="card-elevated">
                <CardContent className="pt-5 pb-4">
                  <div className="flex gap-4">
                    <Skeleton className="h-11 w-11 rounded-xl" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-48" />
                      <Skeleton className="h-3 w-72" />
                      <Skeleton className="h-3 w-32" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-8 w-24" />
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Error state */}
        {isError && !isLoading && (
          <Card
            className="card-elevated border-destructive/20"
            data-ocid="payments-error"
          >
            <CardContent className="pt-8 pb-8 flex flex-col items-center gap-3">
              <div className="rounded-full bg-destructive/10 p-3">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <p className="text-sm font-semibold text-foreground">
                Failed to load pending transfers
              </p>
              <p className="text-xs text-muted-foreground text-center max-w-xs">
                There was an error fetching pending bank transfers. Please try
                again.
              </p>
              <Button size="sm" variant="outline" onClick={() => refetch()}>
                <RefreshCw className="mr-1.5 h-3.5 w-3.5" />
                Retry
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Empty state */}
        {!isLoading && !isError && pending.length === 0 && (
          <Card className="card-elevated" data-ocid="payments-empty">
            <CardContent className="pt-12 pb-12 flex flex-col items-center gap-4">
              <div className="rounded-full bg-primary/10 p-4">
                <CheckCircle2 className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center space-y-1">
                <p className="font-display text-lg font-semibold text-foreground">
                  All clear!
                </p>
                <p className="text-sm text-muted-foreground max-w-sm">
                  There are no pending bank transfer payments to review right
                  now. When donors submit bank transfers, they will appear here
                  for your approval.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Transfer list */}
        {!isLoading && !isError && pending.length > 0 && (
          <>
            <div className="space-y-4" data-ocid="pending-transfers-list">
              {pageItems.map((c) => (
                <TransferCard
                  key={c.id.toString()}
                  contribution={c}
                  onApprove={handleApprove}
                  onReject={setRejectTarget}
                  onViewDonorHistory={handleViewDonorHistory}
                  approvingId={approvingId}
                />
              ))}
            </div>

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={(p) => setPage(p)}
            />
          </>
        )}

        {/* Stats footer */}
        {!isLoading && !isError && pending.length > 0 && (
          <Card className="card-elevated bg-muted/30">
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-heading text-xs text-muted-foreground uppercase tracking-widest">
                Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="pb-4">
              <div className="flex flex-wrap gap-6">
                {(
                  [
                    Currency.NGN,
                    Currency.USD,
                    Currency.GBP,
                    Currency.EUR,
                  ] as Currency[]
                ).map((cur) => {
                  const items = pending.filter((c) => c.currency === cur);
                  if (items.length === 0) return null;
                  const total = items.reduce(
                    (sum, c) => sum + Number(c.amount),
                    0,
                  );
                  return (
                    <div key={cur}>
                      <p className="text-xs text-muted-foreground">{cur}</p>
                      <p className="text-sm font-bold text-foreground">
                        {formatAmount(BigInt(total), cur)}
                        <span className="text-xs font-normal text-muted-foreground ml-1">
                          ({items.length} transfer
                          {items.length !== 1 ? "s" : ""})
                        </span>
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <RejectModal
        contribution={rejectTarget}
        open={!!rejectTarget}
        onClose={() => setRejectTarget(null)}
      />

      <DonorHistoryDrawer
        donorPrincipal={historyDonor?.principal ?? null}
        donorName={historyDonor?.name ?? ""}
        open={!!historyDonor}
        onClose={() => setHistoryDonor(null)}
      />
    </Layout>
  );
}
