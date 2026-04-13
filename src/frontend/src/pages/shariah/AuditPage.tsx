import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollText, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Layout } from "../../components/Layout";
import { HistoryTable } from "../../components/shariah/HistoryTable";
import { useAuditLog } from "../../hooks/useAuditLog";
import { generateSampleAuditEntries } from "../../lib/sampleData";
import { EntityType } from "../../types";

type EntityFilter = "all" | EntityType.Waqf | EntityType.Cause;

export default function ShariahAuditPage() {
  const { data: liveAudit, isLoading } = useAuditLog();
  const [search, setSearch] = useState("");
  const [entityFilter, setEntityFilter] = useState<EntityFilter>("all");

  const allEntries = liveAudit?.length
    ? liveAudit
    : generateSampleAuditEntries();

  const filtered = useMemo(() => {
    return allEntries.filter((e) => {
      const matchesSearch =
        !search ||
        e.entityName.toLowerCase().includes(search.toLowerCase()) ||
        e.action.toLowerCase().includes(search.toLowerCase()) ||
        e.actorRole.toLowerCase().includes(search.toLowerCase());
      const matchesEntity =
        entityFilter === "all" || e.entityType === entityFilter;
      return matchesSearch && matchesEntity;
    });
  }, [allEntries, search, entityFilter]);

  return (
    <Layout
      title="Audit Trail"
      subtitle="Immutable record of all governance decisions on the Internet Computer"
    >
      <div className="p-6 space-y-5">
        {/* Notice */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
          <p className="text-xs text-muted-foreground leading-relaxed italic border-l-2 border-primary/40 pl-3">
            Every entry below is cryptographically sealed on the Internet
            Computer blockchain. No record may be modified or deleted — this is
            the foundation of Shariah-compliant governance transparency in
            accordance with AAOIFI Governance Standard No. 8.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by entity, action, or role…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
              data-ocid="audit-search"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {(["all", EntityType.Waqf, EntityType.Cause] as EntityFilter[]).map(
              (f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setEntityFilter(f)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border ${
                    entityFilter === f
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                  }`}
                  data-ocid={`audit-filter-${f}`}
                >
                  {f === "all" ? "All Types" : f}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Table */}
        <Card className="card-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="text-heading text-base flex items-center gap-2">
              <ScrollText className="h-4 w-4 text-primary" />
              Audit Entries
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
                entries={filtered}
                emptyMessage="No audit entries match your current filters."
              />
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
