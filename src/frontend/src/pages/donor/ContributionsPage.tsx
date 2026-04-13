import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowDownLeft,
  CheckCircle2,
  Clock,
  Coins,
  History,
  LayoutList,
  PlusCircle,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Layout } from "../../components/Layout";
import { ContributionForm } from "../../components/donor/ContributionForm";
import { ContributionTable } from "../../components/donor/ContributionTable";
import {
  useContributions,
  useMyContributions,
  useMyWaqfs,
} from "../../hooks/useWaqfs";
import {
  generateSampleContributions,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import type { Contribution, Waqf } from "../../types";

const CURRENCY_SYMBOLS: Record<string, string> = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€",
};

// ─── Payment status helpers ────────────────────────────────────────────────────
function getStatusLabel(status: unknown): string {
  if (!status) return "Pending";
  const key =
    typeof status === "object"
      ? Object.keys(status as Record<string, unknown>)[0]
      : String(status);
  return key;
}

function PaymentStatusBadge({ status }: { status: unknown }) {
  const label = getStatusLabel(status);
  if (label === "Completed") {
    return (
      <Badge className="gap-1 bg-primary/10 text-primary border border-primary/30 hover:bg-primary/10">
        <CheckCircle2 className="h-3 w-3" />
        Completed
      </Badge>
    );
  }
  if (label === "Failed") {
    return (
      <Badge className="gap-1 bg-destructive/10 text-destructive border border-destructive/30 hover:bg-destructive/10">
        <XCircle className="h-3 w-3" />
        Failed
      </Badge>
    );
  }
  return (
    <Badge className="gap-1 bg-amber-500/10 text-amber-600 border border-amber-500/30 hover:bg-amber-500/10">
      <Clock className="h-3 w-3" />
      Pending
    </Badge>
  );
}

function getPaymentMethodLabel(method: unknown): string {
  if (!method) return "—";
  const key =
    typeof method === "object"
      ? Object.keys(method as Record<string, unknown>)[0]
      : String(method);
  if (key === "Card") return "Debit Card";
  if (key === "BankTransferLocal") return "Bank Transfer (Local)";
  if (key === "BankTransferInternational")
    return "Bank Transfer (International)";
  return key;
}

// ─── Per-waqf contributions card ─────────────────────────────────────────────
function WaqfContributionsRow({
  waqf,
  idx,
  fallbackContributions,
}: {
  waqf: Waqf;
  idx: number;
  fallbackContributions: Contribution[];
}) {
  const { data: liveContribs } = useContributions(waqf.id);
  const contributions: Contribution[] =
    liveContribs && liveContribs.length > 0
      ? liveContribs
      : fallbackContributions.filter((c) => c.waqfId === waqf.id);
  const total = contributions.reduce((sum, c) => sum + Number(c.amount), 0);
  const sym = CURRENCY_SYMBOLS[waqf.currency] ?? waqf.currency;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.1 }}
    >
      <Card className="card-elevated">
        <CardHeader className="pb-2 flex-row items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-heading text-base font-bold truncate">
              {waqf.name}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-sm font-semibold text-primary shrink-0 bg-primary/10 rounded-md px-2.5 py-1">
            <Coins className="h-3.5 w-3.5" />
            {sym}
            {total.toLocaleString()} total
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {contributions.length === 0 ? (
            <p className="text-sm text-muted-foreground italic py-4 text-center">
              No contributions recorded for this waqf.
            </p>
          ) : (
            <ContributionTable contributions={contributions} />
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

// ─── Unified Contribution History Table ──────────────────────────────────────
interface HistoryRow {
  id: bigint;
  waqfName: string;
  date: Date;
  amount: number;
  currency: string;
  paymentMethod: unknown;
  paymentStatus: unknown;
}

function ContributionHistoryView({
  waqfs,
  fallbackContributions,
}: {
  waqfs: Waqf[];
  fallbackContributions: Contribution[];
}) {
  const { data: myContributions } = useMyContributions();

  const rows = useMemo<HistoryRow[]>(() => {
    // Build a waqf name lookup
    const waqfNameMap: Record<string, string> = {};
    for (const w of waqfs) {
      waqfNameMap[w.id.toString()] = w.name;
    }

    const source =
      myContributions && myContributions.length > 0
        ? myContributions
        : fallbackContributions;

    return source
      .map((c) => ({
        id: c.id,
        waqfName: waqfNameMap[c.waqfId.toString()] ?? `Waqf #${c.waqfId}`,
        date: new Date(Number(c.timestamp) / 1_000_000),
        amount: Number(c.amount),
        currency: c.currency as string,
        paymentMethod: c.paymentMethod,
        paymentStatus: c.paymentStatus,
      }))
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [myContributions, fallbackContributions, waqfs]);

  if (rows.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 text-center gap-3"
        data-ocid="contribution-history-empty"
      >
        <History className="h-12 w-12 text-muted-foreground/40" />
        <p className="text-base font-semibold text-foreground">
          No contribution history yet
        </p>
        <p className="text-sm text-muted-foreground max-w-xs">
          Once you make contributions to any waqf, they will appear here with
          their payment status.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      data-ocid="contribution-history-table"
    >
      <Card className="card-elevated overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/40 border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Waqf
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Date
                </th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Amount
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell">
                  Method
                </th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={row.id.toString()}
                  className={`border-b border-border last:border-0 transition-colors hover:bg-muted/20 ${
                    idx % 2 === 0 ? "bg-background" : "bg-muted/10"
                  }`}
                  data-ocid={`history-row-${row.id}`}
                >
                  <td className="px-4 py-3 font-medium text-foreground max-w-[160px]">
                    <span className="truncate block">{row.waqfName}</span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                    {row.date.toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-semibold text-foreground whitespace-nowrap">
                    {CURRENCY_SYMBOLS[row.currency] ?? row.currency}
                    {row.amount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell text-xs">
                    {getPaymentMethodLabel(row.paymentMethod)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <PaymentStatusBadge status={row.paymentStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2.5 bg-muted/20 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {rows.length} contribution{rows.length !== 1 ? "s" : ""} total
          </span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
              Pending Admin review
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-primary" />
              Confirmed
            </span>
          </span>
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Add Contribution Modal ───────────────────────────────────────────────────
interface ContributionFormModalProps {
  open: boolean;
  onClose: () => void;
  waqfs: Waqf[];
}

function ContributionFormModal({
  open,
  onClose,
  waqfs,
}: ContributionFormModalProps) {
  const [selectedWaqfId, setSelectedWaqfId] = useState<string>(
    waqfs[0]?.id.toString() ?? "",
  );
  const selectedWaqf = waqfs.find((w) => w.id.toString() === selectedWaqfId);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md w-full p-0 overflow-hidden">
        <DialogHeader className="bg-card border-b border-border px-6 py-4">
          <DialogTitle className="text-heading text-base font-bold flex items-center gap-2">
            <PlusCircle className="h-5 w-5 text-primary" />
            Add Contribution
          </DialogTitle>
          <div className="mt-2">
            <p className="text-xs text-muted-foreground mb-2">Select waqf:</p>
            <div className="flex gap-2 flex-wrap">
              {waqfs.map((w) => (
                <button
                  key={w.id.toString()}
                  type="button"
                  onClick={() => setSelectedWaqfId(w.id.toString())}
                  className={`text-xs rounded-full px-3 py-1 border transition-smooth ${
                    selectedWaqfId === w.id.toString()
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted text-muted-foreground border-border hover:border-primary/40"
                  }`}
                  data-ocid={`waqf-tab-${w.id}`}
                >
                  {w.name}
                </button>
              ))}
            </div>
          </div>
        </DialogHeader>

        <div className="p-4">
          {selectedWaqf ? (
            <ContributionForm
              waqfId={selectedWaqf.id}
              defaultCurrency={selectedWaqf.currency}
              onSuccess={onClose}
            />
          ) : (
            <p className="text-sm text-muted-foreground text-center py-6">
              No waqfs available. Create a waqf first.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ContributionsPage() {
  const { data: waqfsData, isLoading } = useMyWaqfs();
  const [formOpen, setFormOpen] = useState(false);

  const waqfs =
    waqfsData && waqfsData.length > 0 ? waqfsData : generateSampleWaqfs();
  const sampleContributions = generateSampleContributions();
  const totalWaqfsTracked = waqfs.length;

  return (
    <Layout
      title="Contributions"
      subtitle="Transaction history across all your waqf endowments"
      actions={
        <Button
          size="sm"
          className="gap-1.5"
          onClick={() => setFormOpen(true)}
          data-ocid="add-contribution-btn"
        >
          <PlusCircle className="h-4 w-4" />
          Add Contribution
        </Button>
      }
    >
      <div className="p-6 space-y-6">
        {/* Summary banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 to-accent/5 p-5 flex items-center gap-4"
        >
          <div className="rounded-full bg-primary/10 p-3 text-primary">
            <ArrowDownLeft className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground font-medium">
              Total Contributions (all waqfs)
            </p>
            <p className="text-2xl font-bold font-mono text-foreground mt-0.5">
              {totalWaqfsTracked} waqf{totalWaqfsTracked !== 1 ? "s" : ""}{" "}
              tracked
            </p>
          </div>
          <div className="ml-auto">
            <Button
              variant="outline"
              className="gap-1.5 border-primary/30 text-primary hover:bg-primary/5"
              onClick={() => setFormOpen(true)}
              data-ocid="add-contribution-banner-btn"
            >
              <PlusCircle className="h-4 w-4" />
              Add Contribution
            </Button>
          </div>
        </motion.div>

        {/* Tabs: By Waqf / History */}
        <Tabs defaultValue="by-waqf" data-ocid="contributions-tabs">
          <TabsList className="mb-4">
            <TabsTrigger
              value="by-waqf"
              className="gap-1.5"
              data-ocid="tab-by-waqf"
            >
              <LayoutList className="h-3.5 w-3.5" />
              By Waqf
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="gap-1.5"
              data-ocid="tab-history"
            >
              <History className="h-3.5 w-3.5" />
              Contribution History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="by-waqf">
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-40 rounded-xl" />
                ))}
              </div>
            ) : (
              <div className="space-y-5">
                {waqfs.map((waqf, idx) => (
                  <WaqfContributionsRow
                    key={waqf.id.toString()}
                    waqf={waqf}
                    idx={idx}
                    fallbackContributions={sampleContributions}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="history">
            {isLoading ? (
              <Skeleton className="h-64 rounded-xl" />
            ) : (
              <ContributionHistoryView
                waqfs={waqfs}
                fallbackContributions={sampleContributions}
              />
            )}
          </TabsContent>
        </Tabs>
      </div>

      <ContributionFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        waqfs={waqfs}
      />
    </Layout>
  );
}
