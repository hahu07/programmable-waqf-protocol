import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import { CheckCircle2, Clock } from "lucide-react";
import type { Disbursement } from "../../types";
import { Currency, DisbursementStatus } from "../../types";

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€",
};

export function formatCurrency(amount: bigint, currency: Currency): string {
  const num = Number(amount);
  return `${CURRENCY_SYMBOLS[currency] ?? ""}${num.toLocaleString()}`;
}

export function formatDate(ts: bigint): string {
  return new Date(Number(ts / BigInt(1_000_000))).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

interface DisbursementRowProps {
  disbursement: Disbursement;
  waqfName?: string;
}

export function DisbursementRow({
  disbursement: d,
  waqfName,
}: DisbursementRowProps) {
  const displayName = waqfName ?? `Waqf #${d.waqfId.toString()}`;

  return (
    <TableRow
      className="hover:bg-muted/30 transition-colors"
      data-ocid="disbursement-table-row"
    >
      <TableCell className="font-medium text-foreground">
        <span className="truncate block max-w-[180px]" title={displayName}>
          {displayName}
        </span>
      </TableCell>
      <TableCell className="text-muted-foreground text-sm whitespace-nowrap">
        {formatDate(d.disbursedAt)}
      </TableCell>
      <TableCell className="text-right font-display font-bold whitespace-nowrap">
        {formatCurrency(d.amount, d.currency)}
      </TableCell>
      <TableCell>
        <Badge variant="outline" className="text-xs border-border font-mono">
          {d.currency}
        </Badge>
      </TableCell>
      <TableCell>
        {d.status === DisbursementStatus.Completed ? (
          <Badge className="bg-primary/10 text-primary border-primary/20 gap-1 text-xs">
            <CheckCircle2 className="h-3 w-3" />
            Completed
          </Badge>
        ) : (
          <Badge className="bg-accent/10 text-accent-foreground border-accent/20 gap-1 text-xs">
            <Clock className="h-3 w-3" />
            Pending
          </Badge>
        )}
      </TableCell>
      <TableCell
        className="text-muted-foreground text-xs max-w-[220px] truncate"
        title={d.notes ?? ""}
      >
        {d.notes ?? "—"}
      </TableCell>
    </TableRow>
  );
}
