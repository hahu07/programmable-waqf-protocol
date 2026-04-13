import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Layout } from "../../components/Layout";
import { HistoryTable } from "../../components/shariah/HistoryTable";
import { useAuditLog } from "../../hooks/useAuditLog";
import { generateSampleAuditEntries } from "../../lib/sampleData";
import { ActionType, EntityType } from "../../types";

type OutcomeFilter = "all" | "approved" | "rejected";
type EntityFilter = "all" | EntityType.Waqf | EntityType.Cause;

const PAGE_SIZE = 10;

export default function ShariahHistoryPage() {
  const { data: liveAudit, isLoading } = useAuditLog();
  const [search, setSearch] = useState("");
  const [outcomeFilter, setOutcomeFilter] = useState<OutcomeFilter>("all");
  const [entityFilter, setEntityFilter] = useState<EntityFilter>("all");
  const [page, setPage] = useState(1);

  const allEntries = liveAudit?.length
    ? liveAudit
    : generateSampleAuditEntries();

  // Only show reviewed items (approved/rejected)
  const reviewedEntries = allEntries.filter(
    (e) => e.action === ActionType.Approved || e.action === ActionType.Rejected,
  );

  const filtered = useMemo(() => {
    return reviewedEntries.filter((e) => {
      const matchesSearch =
        !search ||
        e.entityName.toLowerCase().includes(search.toLowerCase()) ||
        e.notes.toLowerCase().includes(search.toLowerCase());
      const matchesOutcome =
        outcomeFilter === "all" ||
        (outcomeFilter === "approved" && e.action === ActionType.Approved) ||
        (outcomeFilter === "rejected" && e.action === ActionType.Rejected);
      const matchesEntity =
        entityFilter === "all" || e.entityType === entityFilter;
      return matchesSearch && matchesOutcome && matchesEntity;
    });
  }, [reviewedEntries, search, outcomeFilter, entityFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginatedEntries = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const approvedCount = reviewedEntries.filter(
    (e) => e.action === ActionType.Approved,
  ).length;
  const rejectedCount = reviewedEntries.filter(
    (e) => e.action === ActionType.Rejected,
  ).length;

  function handleFilterChange(type: "outcome" | "entity", value: string) {
    setPage(1);
    if (type === "outcome") setOutcomeFilter(value as OutcomeFilter);
    else setEntityFilter(value as EntityFilter);
  }

  return (
    <Layout
      title="Approval History"
      subtitle="Complete record of all Shariah Board review decisions"
    >
      <div className="p-6 space-y-5">
        {/* Summary Badges */}
        <div className="flex flex-wrap gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-4 py-2">
            <ClipboardCheck className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold text-primary">
              {approvedCount} Approved
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-2">
            <ClipboardCheck className="h-4 w-4 text-destructive" />
            <span className="text-xs font-semibold text-destructive">
              {rejectedCount} Rejected
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-4 py-2">
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs font-semibold text-muted-foreground">
              {reviewedEntries.length} Total Reviews
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by entity name or notes…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9"
              data-ocid="history-search"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {(["all", "approved", "rejected"] as OutcomeFilter[]).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => handleFilterChange("outcome", f)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border capitalize ${
                  outcomeFilter === f
                    ? f === "approved"
                      ? "bg-primary text-primary-foreground border-primary"
                      : f === "rejected"
                        ? "bg-destructive text-destructive-foreground border-destructive"
                        : "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                }`}
                data-ocid={`history-outcome-filter-${f}`}
              >
                {f === "all" ? "All Outcomes" : f}
              </button>
            ))}
            <span className="text-muted-foreground text-xs self-center px-1">
              |
            </span>
            {(["all", EntityType.Waqf, EntityType.Cause] as EntityFilter[]).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => handleFilterChange("entity", f)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border ${
                    entityFilter === f
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                  }`}
                  data-ocid={`history-entity-filter-${f}`}
                >
                  {f === "all" ? "All Types" : f}
                </button>
              ),
            )}
          </div>
        </div>

        {/* History Table */}
        <Card className="card-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="text-heading text-base flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4 text-primary" />
              Decision History
              <Badge
                variant="outline"
                className="bg-primary/10 text-primary border-primary/30"
              >
                {filtered.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 pb-2">
            {isLoading ? (
              <div className="space-y-2 p-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="h-12 rounded-lg bg-muted animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <HistoryTable
                entries={paginatedEntries}
                emptyMessage="No reviewed items match your current filters."
              />
            )}
          </CardContent>
        </Card>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              Showing {(page - 1) * PAGE_SIZE + 1}–
              {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                data-ocid="history-prev-btn"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-xs text-muted-foreground px-2">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                data-ocid="history-next-btn"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
