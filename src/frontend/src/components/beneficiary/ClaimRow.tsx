import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import { AlertCircle, CheckCircle2, Clock, Eye, FileText } from "lucide-react";
import { isEligibleForAppeal } from "../../hooks/useClaims";
import type { Claim, Waqf } from "../../types";
import { ClaimStatus } from "../../types";
import { formatCurrency, formatDate } from "../beneficiary/DisbursementRow";

// Status badge config
export const CLAIM_STATUS_CONFIG: Record<
  ClaimStatus,
  { label: string; className: string }
> = {
  [ClaimStatus.Submitted]: {
    label: "Submitted",
    className: "bg-muted text-muted-foreground border-border",
  },
  [ClaimStatus.UnderReview]: {
    label: "Under Review",
    className: "bg-yellow-500/10 text-yellow-700 border-yellow-400/30",
  },
  [ClaimStatus.AdminApproved]: {
    label: "Admin Approved",
    className: "bg-blue-500/10 text-blue-700 border-blue-400/30",
  },
  [ClaimStatus.ShariahReview]: {
    label: "Shariah Review",
    className: "bg-blue-500/10 text-blue-700 border-blue-400/30",
  },
  [ClaimStatus.Approved]: {
    label: "Approved",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  [ClaimStatus.Rejected]: {
    label: "Rejected",
    className: "bg-destructive/10 text-destructive border-destructive/20",
  },
};

interface SignerProgressProps {
  adminSigned: boolean;
  shariahSigned: boolean;
}

export function SignerProgress({
  adminSigned,
  shariahSigned,
}: SignerProgressProps) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span
        title={adminSigned ? "Admin signed" : "Admin: pending"}
        className={`flex items-center gap-0.5 ${adminSigned ? "text-primary" : "text-muted-foreground"}`}
      >
        {adminSigned ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <Clock className="h-3.5 w-3.5" />
        )}
        <span>Admin</span>
      </span>
      <span className="text-muted-foreground/40">→</span>
      <span
        title={shariahSigned ? "Shariah Board signed" : "Shariah: pending"}
        className={`flex items-center gap-0.5 ${shariahSigned ? "text-primary" : "text-muted-foreground"}`}
      >
        {shariahSigned ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <Clock className="h-3.5 w-3.5" />
        )}
        <span>Shariah</span>
      </span>
    </div>
  );
}

interface ClaimRowProps {
  claim: Claim;
  waqf?: Waqf;
  onViewDetail: (claim: Claim) => void;
  onAppeal: (claim: Claim) => void;
}

export function ClaimRow({
  claim,
  waqf,
  onViewDetail,
  onAppeal,
}: ClaimRowProps) {
  const statusCfg =
    CLAIM_STATUS_CONFIG[claim.status] ??
    CLAIM_STATUS_CONFIG[ClaimStatus.Submitted];
  const adminSigned = !!claim.adminSignature;
  const shariahSigned = !!claim.shariahSignature;

  const canAppeal = isEligibleForAppeal(claim);

  return (
    <TableRow
      className="hover:bg-muted/30 transition-colors cursor-pointer"
      onClick={() => onViewDetail(claim)}
      data-ocid="claim-table-row"
    >
      <TableCell className="font-medium text-foreground">
        <span
          className="truncate block max-w-[160px]"
          title={waqf?.name ?? `Waqf #${claim.waqfId.toString()}`}
        >
          {waqf?.name ?? `Waqf #${claim.waqfId.toString()}`}
        </span>
      </TableCell>

      <TableCell className="text-right font-display font-bold whitespace-nowrap">
        {formatCurrency(claim.amount, claim.currency)}
      </TableCell>

      <TableCell className="text-muted-foreground text-sm whitespace-nowrap">
        {formatDate(claim.submissionDate)}
      </TableCell>

      <TableCell>
        <Badge className={`${statusCfg.className} text-xs`}>
          {statusCfg.label}
        </Badge>
      </TableCell>

      <TableCell>
        <SignerProgress
          adminSigned={adminSigned}
          shariahSigned={shariahSigned}
        />
      </TableCell>

      <TableCell onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs text-primary hover:bg-primary/10"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetail(claim);
            }}
            aria-label="View claim details"
            data-ocid="claim-view-btn"
          >
            <Eye className="h-3.5 w-3.5 mr-1" />
            Details
          </Button>
          {canAppeal && (
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs text-destructive hover:bg-destructive/10"
              onClick={(e) => {
                e.stopPropagation();
                onAppeal(claim);
              }}
              aria-label="File appeal"
              data-ocid="claim-appeal-btn"
            >
              <AlertCircle className="h-3.5 w-3.5 mr-1" />
              Appeal
            </Button>
          )}
          {claim.status === ClaimStatus.Approved && claim.disbursementId && (
            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs gap-1">
              <FileText className="h-3 w-3" />
              Disbursed
            </Badge>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
