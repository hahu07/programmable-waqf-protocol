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
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CoinsIcon,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Layout } from "../../components/Layout";
import {
  DisbursementRow,
  formatCurrency,
} from "../../components/beneficiary/DisbursementRow";
import { useMyDisbursements } from "../../hooks/useBeneficiary";
import { useMyWaqfs } from "../../hooks/useWaqfs";
import {
  generateSampleDisbursements,
  generateSampleWaqfs,
} from "../../lib/sampleData";
import { Currency, type Disbursement, DisbursementStatus } from "../../types";

// Islamic star ornament for empty state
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
      <path
        d="M32 10L36 22H49L39 29.5L43 42L32 35.5L21 42L25 29.5L15 22H28Z"
        fill="currentColor"
        opacity="0.08"
        className="text-accent"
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

type FilterStatus = "all" | "pending" | "completed";
type FilterCurrency = "all" | Currency;

const STATUS_FILTERS: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "completed", label: "Completed" },
  { value: "pending", label: "Pending" },
];

const CURRENCY_FILTERS: { value: FilterCurrency; label: string }[] = [
  { value: "all", label: "All Currencies" },
  { value: Currency.NGN, label: "NGN (₦)" },
  { value: Currency.USD, label: "USD ($)" },
  { value: Currency.GBP, label: "GBP (£)" },
  { value: Currency.EUR, label: "EUR (€)" },
];

const PAGE_SIZE = 8;

export default function BeneficiaryDisbursementsPage() {
  const { data: backendDisbursements, isLoading: disbLoading } =
    useMyDisbursements();
  const { data: backendWaqfs, isLoading: waqfLoading } = useMyWaqfs();

  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [currencyFilter, setCurrencyFilter] = useState<FilterCurrency>("all");
  const [page, setPage] = useState(1);

  const isLoading = disbLoading || waqfLoading;

  const allDisbursements: Disbursement[] =
    backendDisbursements && backendDisbursements.length > 0
      ? backendDisbursements
      : generateSampleDisbursements();

  const allWaqfs =
    backendWaqfs && backendWaqfs.length > 0
      ? backendWaqfs
      : generateSampleWaqfs();

  const waqfNameMap = useMemo(
    () => new Map(allWaqfs.map((w) => [w.id.toString(), w.name])),
    [allWaqfs],
  );

  // Sort descending by date, then filter
  const sorted = useMemo(
    () =>
      [...allDisbursements].sort((a, b) =>
        Number(b.disbursedAt - a.disbursedAt),
      ),
    [allDisbursements],
  );

  const filtered = useMemo(() => {
    return sorted.filter((d) => {
      const statusOk =
        statusFilter === "all" ||
        (statusFilter === "completed" &&
          d.status === DisbursementStatus.Completed) ||
        (statusFilter === "pending" && d.status === DisbursementStatus.Pending);
      const currencyOk =
        currencyFilter === "all" || d.currency === currencyFilter;
      return statusOk && currencyOk;
    });
  }, [sorted, statusFilter, currencyFilter]);

  // Reset page when filters change
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const clampedPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (clampedPage - 1) * PAGE_SIZE,
    clampedPage * PAGE_SIZE,
  );

  const totalCompleted = allDisbursements
    .filter((d) => d.status === DisbursementStatus.Completed)
    .reduce((sum, d) => sum + Number(d.amount), 0);
  const totalPending = allDisbursements
    .filter((d) => d.status === DisbursementStatus.Pending)
    .reduce((sum, d) => sum + Number(d.amount), 0);
  const completedCount = allDisbursements.filter(
    (d) => d.status === DisbursementStatus.Completed,
  ).length;

  const handleStatusFilter = (v: FilterStatus) => {
    setStatusFilter(v);
    setPage(1);
  };
  const handleCurrencyFilter = (v: FilterCurrency) => {
    setCurrencyFilter(v);
    setPage(1);
  };

  return (
    <Layout
      title="Disbursements"
      subtitle="All yield payments allocated to you from active Waqfs"
    >
      <div className="p-4 lg:p-6 space-y-6">
        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              label: "Total Received",
              value: `₦${totalCompleted.toLocaleString()}`,
              icon: <Wallet className="h-5 w-5" />,
              ocid: "stat-total-received",
            },
            {
              label: "Disbursements Completed",
              value: completedCount,
              icon: <CheckCircle2 className="h-5 w-5" />,
              ocid: "stat-count",
            },
            {
              label: "Pending Amount",
              value:
                totalPending > 0 ? `₦${totalPending.toLocaleString()}` : "—",
              icon: <Clock className="h-5 w-5" />,
              ocid: "stat-pending",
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
                  <div className="rounded-lg bg-primary/10 p-2.5 text-primary shrink-0">
                    {s.icon}
                  </div>
                  <div className="min-w-0">
                    {isLoading ? (
                      <Skeleton className="h-6 w-24 mb-1" />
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

        {/* Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          {/* Status filter */}
          <div className="flex items-center gap-1.5 bg-muted/40 rounded-full p-1">
            {STATUS_FILTERS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleStatusFilter(opt.value)}
                className={`px-3.5 py-1 rounded-full text-xs font-medium transition-smooth ${
                  statusFilter === opt.value
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`filter-status-${opt.value}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Currency filter */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {CURRENCY_FILTERS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleCurrencyFilter(opt.value)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-smooth border ${
                  currencyFilter === opt.value
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
                data-ocid={`filter-currency-${opt.value}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        {!isLoading && (
          <p className="text-xs text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            disbursement{filtered.length !== 1 ? "s" : ""}
            {statusFilter !== "all" || currencyFilter !== "all"
              ? " (filtered)"
              : ""}
          </p>
        )}

        {/* Disbursements table */}
        <Card className="card-elevated overflow-hidden">
          <CardHeader className="pb-0">
            <CardTitle className="text-base font-display flex items-center gap-2">
              <CoinsIcon className="h-4 w-4 text-primary" />
              Disbursement History
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 mt-4">
            {isLoading ? (
              <div className="p-4 space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-16 text-center"
                data-ocid="empty-disbursements"
              >
                <StarOrnament />
                <p className="text-sm font-medium text-foreground mt-2">
                  No disbursements found
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {statusFilter !== "all" || currencyFilter !== "all"
                    ? "Try adjusting the filters above."
                    : "Your yield allocations will appear here once distributed."}
                </p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/40">
                        <TableHead>Waqf</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead>Currency</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Notes</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginated.map((d) => (
                        <DisbursementRow
                          key={d.id.toString()}
                          disbursement={d}
                          waqfName={waqfNameMap.get(d.waqfId.toString())}
                        />
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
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
                        data-ocid="pagination-prev"
                        aria-label="Previous page"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>
                      {Array.from(
                        { length: Math.min(totalPages, 5) },
                        (_, i) => {
                          const pageNum = i + 1;
                          return (
                            <button
                              key={pageNum}
                              type="button"
                              onClick={() => setPage(pageNum)}
                              className={`w-7 h-7 rounded text-xs font-medium transition-smooth ${
                                clampedPage === pageNum
                                  ? "bg-primary text-primary-foreground"
                                  : "text-muted-foreground hover:bg-muted"
                              }`}
                              data-ocid={`pagination-page-${pageNum}`}
                            >
                              {pageNum}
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
                        data-ocid="pagination-next"
                        aria-label="Next page"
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

        {/* Completed disbursements summary by currency */}
        {!isLoading && completedCount > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="card-elevated">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-display flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Received by Currency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[Currency.NGN, Currency.USD, Currency.GBP, Currency.EUR].map(
                    (cur) => {
                      const total = allDisbursements
                        .filter(
                          (d) =>
                            d.status === DisbursementStatus.Completed &&
                            d.currency === cur,
                        )
                        .reduce((sum, d) => sum + Number(d.amount), 0);
                      if (total === 0) return null;
                      return (
                        <div
                          key={cur}
                          className="yield-summary"
                          data-ocid={`currency-total-${cur}`}
                        >
                          <Badge
                            variant="outline"
                            className="text-xs font-mono mb-1"
                          >
                            {cur}
                          </Badge>
                          <p className="font-display font-bold text-foreground text-sm">
                            {formatCurrency(BigInt(total), cur)}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            received
                          </p>
                        </div>
                      );
                    },
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Yield info callout */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex gap-3">
          <TrendingUp className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              How yield disbursements work
            </p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
              Yield from Shariah-compliant investments is accrued in each Waqf's
              portfolio. The Admin manually triggers disbursements to named
              beneficiaries according to the Waqf deed's allocation percentages.
              The original corpus is never distributed — only the yield.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
