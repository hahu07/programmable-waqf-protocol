import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowDownLeft } from "lucide-react";
import type { Contribution } from "../../types";

interface ContributionTableProps {
  contributions: Contribution[];
  isLoading?: boolean;
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€",
};

function formatAmount(amount: bigint, currency: string): string {
  const sym = CURRENCY_SYMBOLS[currency] ?? currency;
  return `${sym}${Number(amount).toLocaleString()}`;
}

function formatDate(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function ContributionTable({
  contributions,
  isLoading,
}: ContributionTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-10 w-full rounded-md" />
        ))}
      </div>
    );
  }

  if (contributions.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/20 py-10 text-center"
        data-ocid="contributions-empty"
      >
        <ArrowDownLeft className="h-8 w-8 text-muted-foreground/50 mb-2" />
        <p className="text-sm font-medium text-muted-foreground">
          No contributions yet
        </p>
        <p className="text-xs text-muted-foreground/70 mt-1">
          Add a contribution below to start building the corpus
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Date
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground text-right">
              Amount
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Currency
            </TableHead>
            <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Transaction ID
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {contributions.map((c) => (
            <TableRow
              key={c.id.toString()}
              className="hover:bg-muted/20 transition-smooth"
              data-ocid="contribution-row"
            >
              <TableCell className="text-sm text-foreground">
                {formatDate(c.timestamp)}
              </TableCell>
              <TableCell className="text-right font-semibold text-primary">
                {formatAmount(c.amount, c.currency)}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {c.currency}
              </TableCell>
              <TableCell>
                <span className="font-mono text-xs bg-muted/50 rounded px-2 py-0.5 text-foreground">
                  {c.transactionId}
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
