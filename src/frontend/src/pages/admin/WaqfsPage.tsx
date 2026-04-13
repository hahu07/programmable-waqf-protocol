import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Building2, GitBranch } from "lucide-react";
import { useState } from "react";
import { EmptyState } from "../../components/EmptyState";
import { Layout } from "../../components/Layout";
import { StatusBadge } from "../../components/StatusBadge";
import { AdminSuccessionModal } from "../../components/admin/AdminSuccessionModal";
import { ApprovalReviewModal } from "../../components/admin/ApprovalReviewModal";
import { useAllWaqfs } from "../../hooks/useWaqfs";
import { generateSampleWaqfs } from "../../lib/sampleData";
import { Currency, type Waqf, WaqfType } from "../../types";

type ReviewSubject = { type: "waqf"; entity: Waqf } | null;

const CURRENCY_SYMBOLS: Record<Currency, string> = {
  [Currency.NGN]: "₦",
  [Currency.USD]: "$",
  [Currency.GBP]: "£",
  [Currency.EUR]: "€",
};

function formatCorpus(amount: bigint, currency: Currency): string {
  const sym = CURRENCY_SYMBOLS[currency];
  const n = Number(amount);
  if (n >= 1_000_000_000) return `${sym}${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `${sym}${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${sym}${(n / 1_000).toFixed(0)}K`;
  return `${sym}${n.toLocaleString()}`;
}

export default function AdminWaqfsPage() {
  const { data: liveWaqfs } = useAllWaqfs();
  const waqfs = liveWaqfs?.length ? liveWaqfs : generateSampleWaqfs();

  const [reviewSubject, setReviewSubject] = useState<ReviewSubject>(null);
  const [successionWaqf, setSuccessionWaqf] = useState<Waqf | null>(null);

  return (
    <Layout title="All Waqfs" subtitle="Platform-wide endowment registry">
      <div className="p-6">
        <Card className="card-elevated overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="text-heading text-base flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" />
              Waqf Registry ({waqfs.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {waqfs.length === 0 ? (
              <EmptyState
                icon={Building2}
                title="No waqfs on platform yet"
                className="py-12"
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm min-w-[820px] border-separate border-spacing-0">
                  <thead>
                    <tr className="bg-muted/40">
                      {[
                        "Waqf Name",
                        "Donor Principal",
                        "Corpus",
                        "Status",
                        "Created",
                        "Beneficiaries",
                        "Succession",
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-xs font-semibold text-foreground border-b border-border uppercase tracking-wide whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {waqfs.map((w: Waqf, idx) => (
                      <tr
                        key={w.id.toString()}
                        className={cn(
                          "cursor-pointer transition-colors hover:bg-primary/5",
                          idx % 2 === 0 ? "bg-background" : "bg-muted/10",
                        )}
                        onClick={() =>
                          setReviewSubject({ type: "waqf", entity: w })
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ")
                            setReviewSubject({ type: "waqf", entity: w });
                        }}
                        data-ocid="waqf-row"
                      >
                        <td className="px-4 py-3 border-b border-border/50">
                          <div>
                            <p className="font-semibold text-foreground text-xs line-clamp-1 max-w-[200px]">
                              {w.name}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {w.currency} · Perpetual
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap">
                          <span className="font-mono text-xs text-muted-foreground">
                            {w.donorPrincipal.toText().slice(0, 12)}…
                          </span>
                        </td>
                        <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap">
                          <span className="font-mono font-semibold text-foreground text-sm">
                            {formatCorpus(w.corpusAmount, w.currency)}
                          </span>
                        </td>
                        <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap">
                          <StatusBadge status={w.status} />
                        </td>
                        <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap">
                          <span className="text-xs text-muted-foreground">
                            {new Date(
                              Number(w.createdAt) / 1_000_000,
                            ).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                        </td>
                        <td className="px-4 py-3 border-b border-border/50 whitespace-nowrap text-center">
                          <span className="text-sm font-semibold text-foreground">
                            {(w.beneficiaries?.length ?? 0) +
                              (w.beneficiaryEntries?.length ?? 0)}
                          </span>
                        </td>
                        <td
                          className="px-4 py-3 border-b border-border/50 whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                          onKeyDown={(e) => e.stopPropagation()}
                        >
                          {w.waqfType === WaqfType.Family ? (
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-7 text-xs gap-1.5 border-primary/30 text-primary hover:bg-primary/5"
                              onClick={() => setSuccessionWaqf(w)}
                              data-ocid="admin-succession-btn"
                            >
                              <GitBranch className="h-3 w-3" />
                              View / Manage
                            </Button>
                          ) : (
                            <span className="text-xs text-muted-foreground">
                              —
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <ApprovalReviewModal
        subject={reviewSubject}
        open={!!reviewSubject}
        onClose={() => setReviewSubject(null)}
      />

      <AdminSuccessionModal
        waqf={successionWaqf}
        open={!!successionWaqf}
        onClose={() => setSuccessionWaqf(null)}
      />
    </Layout>
  );
}
